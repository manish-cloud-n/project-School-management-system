"""Calendar writes and related schedule changes share a transaction."""

from .core import *
from .engine import generate, publish, Conflict, PERIODS
from .daily import Day, absent, missed_periods, exam_check


def move_exam(e, dates):
    original = e.date
    candidates = sorted(dates, key=lambda x: (abs((x - original).days), x))
    following = monday(original) + timedelta(days=7)
    candidates.extend(following + timedelta(days=i) for i in range(6))
    for d in candidates:
        if d < timezone.localdate() <= original or e.invigilator_id in absent(d):
            continue
        half = Register.objects.filter(
            staff=e.invigilator, date=d, status="Half-day"
        ).first()
        for p in dict.fromkeys([e.period, *PERIODS]):
            if half and p in missed_periods(half.status, half.absent_session):
                continue
            busy = Exam.objects.filter(date=d, period=p)
            if (
                busy.filter(room=e.room).exists()
                or busy.filter(invigilator=e.invigilator).exists()
            ):
                continue
            if d >= following:
                try:
                    exam_check(dict(date=d, period=p, invigilator=e.invigilator), e.pk)
                except ValidationError:
                    continue
            e.date, e.period = d, p
            e.save()
            return f"{e.title} moved from {original} to {d} P{p} with {e.invigilator.name}."
    raise Conflict(
        f"Reschedule {e.title} on {original} first. No remaining exam slot for its invigilator."
    )


def refresh(week):
    dates = [week + timedelta(days=i) for i in range(6)]
    closed = set(
        Event.objects.filter(date__in=dates, holiday=True).values_list(
            "date", flat=True
        )
    )
    opened = set(dates) - closed
    changes = [move_exam(e, opened) for e in list(Exam.objects.filter(date__in=closed))]
    old = Version.objects.filter(monday=week, live=True).first()
    if not old:
        return changes + [
            f"Week of {week} has no published timetable. Generate it in Timetable studio when ready."
        ]
    duties = list(
        Cover.objects.filter(lesson__version=old)
        .select_related("lesson", "staff")
        .order_by("pk")
    )
    new = generate(week, old)
    publish(new, ",".join(str(x.pk) for x in duties))
    for duty in duties:
        day = Day(duty.date)
        replacement = next(
            (
                x
                for x in day.missing
                if x.period == duty.period
                and x.room_id == duty.lesson.room_id
                and x.staff_id == duty.lesson.staff_id
            ),
            None,
        )
        if replacement and duty.staff in day.free(duty.period):
            Cover.objects.create(
                lesson=replacement, date=duty.date, staff=duty.staff, period=duty.period
            )
        else:
            changes.append(
                f"Released {duty.staff.name} from cover on {duty.date} P{duty.period}. Check Substitutions."
            )
    changes.append(
        f"Published week of {week} with {8*len(opened)} lessons per class. Review changed duties and regenerate any older drafts."
    )
    return changes


@transaction.atomic
def save_event(r, event, delete=False):
    before = set(Event.objects.filter(holiday=True).values_list("date", flat=True))
    ident = str(event)
    if delete:
        event.delete()
    else:
        event.save()
    after = set(Event.objects.filter(holiday=True).values_list("date", flat=True))
    notes = []
    for week in sorted({monday(d) for d in before ^ after if d.weekday() != 6}):
        notes.extend(refresh(week))
    log(r, ("Deleted " if delete else "Saved ") + ident)
    for note in notes:
        log(r, note)
        messages.info(r, note)
    messages.success(r, "School calendar updated.")
