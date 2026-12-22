from collections import Counter, defaultdict
from django.urls import path
from django.db.models import Q
from .core import *
from .records import choices, makeform
from .timetable import live
from .engine import PERIODS


def approved(d):
    return Leave.objects.filter(status="Approved", start__lte=d, end__gte=d)


def absent(d):
    return set(
        approved(d).exclude(staff=None).values_list("staff_id", flat=True)
    ) | set(
        Register.objects.filter(date=d, status__in=["Absent", "Leave"]).values_list(
            "staff_id", flat=True
        )
    )


def missed_periods(status, half=""):
    if status in ("Absent", "Leave"):
        return set(PERIODS)
    if status == "Half-day":
        return set(range(1, 6)) if half == "AM" else set(range(6, 9))
    return set()


def balance(t, year):
    school = School.objects.first()
    result = {
        "Casual": school.casual_days if school else 12,
        "Sick": school.sick_days if school else 10,
    }
    for x in Leave.objects.filter(staff=t, status="Approved", start__year=year):
        result[x.kind] -= (x.end - x.start).days + 1
    return result


def visible(r):
    q = Leave.objects.select_related("staff", "student__room").order_by("-pk")
    if r.role == PUPIL:
        return q.filter(student=r.user.student)
    if r.role == TEACHER:
        return q.filter(Q(staff=r.user.staff) | Q(student__room__tutor=r.user.staff))
    return q


@allow(*ALL)
@transaction.atomic
def leave(r):
    teacher = r.user.staff if r.role == TEACHER else None
    student = r.user.student if r.role == PUPIL else None
    form = None
    if r.role != ADMIN:
        form = makeform(Leave)(r.POST or None)
        for key in list(form.fields):
            if key not in ("start", "end", "kind", "reason"):
                form.fields.pop(key)
    if r.method == "POST":
        School.objects.select_for_update().first()
        if r.POST.get("decision"):
            if r.role == PUPIL:
                return HttpResponseForbidden()
            x = get_object_or_404(
                Leave.objects.select_for_update(), pk=r.POST.get("id"), status="Pending"
            )
            if r.role != ADMIN and (
                not x.student_id or x.student.room.tutor_id != teacher.pk
            ):
                return HttpResponseForbidden()
            decision = r.POST["decision"]
            if decision not in ("Approved", "Rejected"):
                raise Http404
            if decision == "Approved" and x.staff_id:
                t = Staff.objects.select_for_update().get(pk=x.staff_id)
                if balance(t, x.start.year)[x.kind] < (x.end - x.start).days + 1:
                    messages.error(r, "Insufficient leave balance.")
                    return redirect("/leave/")
                if Exam.objects.filter(
                    invigilator=t, date__range=(x.start, x.end)
                ).exists():
                    messages.error(
                        r, "Reassign the invigilation duty before approving leave."
                    )
                    return redirect("/leave/")
                Cover.objects.filter(staff=t, date__range=(x.start, x.end)).delete()
                Register.objects.filter(staff=t, date__range=(x.start, x.end)).update(
                    status="Leave", absent_session=""
                )
            x.status = decision
            x.reviewer = r.user.username
            x.remarks = r.POST.get("remarks", "")
            x.save()
            log(r, f"{decision} leave #{x.pk} · {x}")
            return redirect("/leave/")
        if not form:
            return HttpResponseForbidden()
        if form.is_valid():
            from .study import attachment

            document = r.FILES.get("document")
            try:
                attachment(document)
            except ValidationError as e:
                messages.error(r, e.messages[0])
                return redirect("/leave/")
            x = form.save(commit=False)
            x.staff = teacher
            x.student = student
            if teacher:
                Staff.objects.select_for_update().get(pk=teacher.pk)
            else:
                Student.objects.select_for_update().get(pk=student.pk)
            if x.end < x.start or x.end.year != x.start.year:
                form.add_error(
                    None, "Select an ordered date range within one calendar year."
                )
            elif (
                Leave.objects.filter(
                    staff=teacher, student=student, start__lte=x.end, end__gte=x.start
                )
                .exclude(status="Rejected")
                .exists()
            ):
                form.add_error(None, "These dates overlap an existing request.")
            elif (
                teacher
                and balance(teacher, x.start.year)[x.kind] < (x.end - x.start).days + 1
            ):
                form.add_error(None, "This exceeds the remaining balance.")
            else:
                x.save()
                if document:
                    Evidence.objects.create(leave=x, file=document)
                log(r, f"Requested leave #{x.pk} · {x}")
                return redirect("/leave/")
    history = list(visible(r))
    for x in history:
        x.can_review = x.status == "Pending" and (
            r.role == ADMIN or r.role == TEACHER and x.student_id
        )
    return page(
        r,
        "Leave requests",
        "leave",
        history=history,
        form=form,
        balance=balance(teacher, timezone.localdate().year) if teacher else None,
    )


def percent(p, n):
    return round(100 * p / n, 1) if n else None


def roll_report(rows):
    counts = defaultdict(lambda: [0, 0])
    for x in rows:
        pair = counts[x.student]
        pair[0] += x.present
        pair[1] += 1
    return [(s, p, n, percent(p, n)) for s, (p, n) in counts.items()]


@allow(*ALL)
@transaction.atomic
def attendance(r, k):
    staff = k == "staff"
    if k not in ("staff", "students"):
        raise Http404
    if staff and r.role != ADMIN:
        return HttpResponseForbidden()
    can_write = r.role == (ADMIN if staff else TEACHER)
    if r.method == "POST" and not can_write:
        return HttpResponseForbidden()
    data = r.POST if r.method == "POST" else r.GET
    if r.method == "POST":
        School.objects.select_for_update().first()
        if not staff and (
            data.get("session") not in ("AM", "PM") or not data.get("room")
        ):
            return HttpResponse("Choose class and session.", status=400)
        try:
            date.fromisoformat(data.get("date", ""))
        except ValueError:
            return HttpResponse("Choose a valid date.", status=400)
    d = parse(data.get("date"))
    session = "PM" if data.get("session") == "PM" else "AM"
    month = parse((data.get("month") or "") + "-01", d)
    rooms = choices()
    room = None
    records = []
    statuses = [v for v, _ in Register._meta.get_field("status").choices]
    if staff:
        roster = list(Staff.objects.all())
        stored = {x.staff_id: x for x in Register.objects.filter(date=d)}
        previous = {i: x.status for i, x in stored.items()}
        onleave = set(approved(d).values_list("staff_id", flat=True))
        for t in roster:
            t.half = stored[t.pk].absent_session if t.pk in stored else ""
            records.append((t, "Leave" if t.pk in onleave else previous.get(t.pk, "")))
    else:
        if r.role == PUPIL:
            room = r.user.student.room
        elif data.get("room"):
            room = get_object_or_404(rooms, pk=data["room"])
        else:
            room = rooms.first()
        roster = list(Student.objects.filter(room=room, passed=False))
        previous = {
            x.student_id: x.present
            for x in Roll.objects.filter(room=room, date=d, session=session)
        }
        onleave = set(approved(d).values_list("student_id", flat=True))
        for s in roster:
            records.append(
                (
                    s,
                    (
                        "Present"
                        if previous.get(s.pk)
                        else "Absent" if s.pk in previous or s.pk in onleave else ""
                    ),
                )
            )
    if r.method == "POST":
        vals = {x.pk: data.get(str(x.pk)) for x in roster}
        halves = {
            i: data.get(f"half_{i}", "PM") if status == "Half-day" else ""
            for i, status in vals.items()
        }
        if any(h not in ("", "AM", "PM") for h in halves.values()):
            return HttpResponse("Choose AM or PM.", status=400)
        if d.weekday() == 6 or Event.objects.filter(date=d, holiday=True).exists():
            messages.error(r, "Attendance is closed on Sundays and holidays.")
        elif not roster or any(
            v not in (statuses if staff else ["Present", "Absent"])
            for v in vals.values()
        ):
            messages.error(r, "Select a status for everyone.")
        elif any(vals[i] not in ("Leave", "Absent") for i in set(vals) & onleave):
            messages.error(r, "A person on approved leave cannot be marked present.")
        elif staff and any(
            e.period in missed_periods(vals[e.invigilator_id], halves[e.invigilator_id])
            for e in Exam.objects.filter(date=d)
        ):
            messages.error(
                r,
                "An absent teacher has an exam duty. Reassign the exam invigilator before saving.",
            )
        else:
            remove = set()
            if staff:
                for cover in Cover.objects.filter(date=d).select_related("lesson"):
                    t = cover.staff_id
                    owner = cover.lesson.staff_id
                    if cover.period in missed_periods(
                        vals[t], halves[t]
                    ) or cover.period not in missed_periods(vals[owner], halves[owner]):
                        remove.add(cover.pk)
                Cover.objects.filter(pk__in=remove).delete()
            for i, v in vals.items():
                if staff:
                    Register.objects.update_or_create(
                        staff_id=i,
                        date=d,
                        defaults={"status": v, "absent_session": halves[i]},
                    )
                else:
                    roll, _ = Roll.objects.update_or_create(
                        student_id=i,
                        date=d,
                        session=session,
                        defaults={"present": v == "Present", "room": room},
                    )
                    if not roll.present and previous.get(i) is not False:
                        from .family import queue_absence

                        queue_absence(roll)
            log(
                r,
                f"Attendance · {k} · {room or 'School'} · {d} {session if not staff else ''} · {len(roster)} entries",
            )
            messages.success(r, "Attendance saved.")
            return redirect(
                f"/attendance/{k}/?date={d}&room={room.pk if room else ''}&session={session}"
            )
    detail = []
    if staff:
        history = Register.objects.exclude(
            date__in=Event.objects.filter(holiday=True).values("date")
        ).filter(date__month=month.month, date__year=month.year)
        totals = Counter(history.values_list("staff_id", "status"))
        report = [(t, [totals[t.pk, s] for s in statuses]) for t in roster]
    else:
        history = (
            Roll.objects.exclude(
                date__in=Event.objects.filter(holiday=True).values("date")
            )
            .filter(date__month=month.month, date__year=month.year)
            .select_related("student")
            .order_by("date", "session")
        )
        if r.role == PUPIL:
            history = history.filter(student=r.user.student)
            detail = history
        elif not data.get("all"):
            history = history.filter(room=room)
        report = roll_report(history)
        if data.get("low"):
            report = [row for row in report if row[3] < 75]
    return page(
        r,
        ("Staff" if staff else "Student") + " attendance",
        "attendance",
        staff=staff,
        records=records if can_write else [],
        review=records if not staff and r.role == ADMIN and data.get("session") else [],
        can_write=can_write,
        closed=d.weekday() == 6 or Event.objects.filter(holiday=True, date=d).exists(),
        room=room,
        rooms=rooms,
        d=d,
        month=month,
        session=session,
        report=report,
        statuses=statuses,
        detail=detail,
        onleave=onleave,
    )


class Day:
    def __init__(self, d):
        self.date = d
        self.version = live(d)
        self.staff = Staff.objects.in_bulk()
        self.off = absent(d)
        self.partial = {
            x.staff_id: missed_periods(x.status, x.absent_session)
            for x in Register.objects.filter(date=d, status="Half-day")
        }
        self.lessons = []
        self.missing = []
        self.busy = set()
        self.daily = Counter()
        self.weekly = Counter()
        self.covers = {}
        self.closed = (
            d.weekday() == 6 or Event.objects.filter(date=d, holiday=True).exists()
        )
        if self.closed:
            return
        first = monday(d)
        self.exams = list(
            Exam.objects.filter(date__range=(first, first + timedelta(days=5)))
        )
        self.weekly.update(e.invigilator_id for e in self.exams)
        self.busy.update(
            (e.invigilator_id, e.period) for e in self.exams if e.date == d
        )
        if not self.version:
            self.daily.update(t for t, p in self.busy)
            return
        v = self.version
        self.lessons = list(
            v.lesson_set.filter(day=d.weekday())
            .select_related("room__section", "room__standard", "staff", "subject")
            .order_by("period")
        )
        self.weekly.update(v.lesson_set.values_list("staff_id", flat=True))
        self.covers = {
            x.lesson_id: x
            for x in Cover.objects.filter(lesson__version=v, date=d).select_related(
                "staff"
            )
            if not self.away(x.staff_id, x.period)
        }
        self.weekly.update(
            Cover.objects.filter(lesson__version=v).values_list("staff_id", flat=True)
        )
        for x in self.lessons:
            if self.away(x.staff_id, x.period):
                self.missing.append(x)
                x.cover = self.covers.get(x.pk)
            self.busy.add((x.staff_id, x.period))
        self.busy.update((x.staff_id, x.period) for x in self.covers.values())
        self.daily.update(t for t, p in self.busy)

    def away(self, tid, p):
        return tid in self.off or p in self.partial.get(tid, ())

    def free(self, p, subject=None):
        if self.closed or not self.version:
            return []
        return sorted(
            (
                t
                for t in self.staff.values()
                if not self.away(t.pk, p)
                and (t.pk, p) not in self.busy
                and self.daily[t.pk] < t.daily
                and self.weekly[t.pk] < t.weekly
            ),
            key=lambda t: (
                not t.teaches(subject) if subject else False,
                self.weekly[t.pk] / max(t.weekly, 1)
                + self.daily[t.pk] / max(t.daily, 1),
                self.daily[t.pk],
                self.weekly[t.pk],
                t.name,
            ),
        )


@allow(*TEAM)
@transaction.atomic
def substitutes(r):
    data = r.POST if r.method == "POST" else r.GET
    d = parse(data.get("date"))
    p = (
        int(data.get("period", "1"))
        if data.get("period", "1") in list("12345678")
        else 1
    )
    if r.method == "POST":
        School.objects.select_for_update().first()
    day = Day(d)
    if r.method == "POST":
        x = next((x for x in day.missing if str(x.pk) == data.get("lesson")), None)
        if not x:
            raise Http404
        if data.get("remove"):
            Cover.objects.filter(date=d, lesson=x).delete()
            log(r, f"Removed cover {d} · {x.room} P{x.period}")
        else:
            teacher = next(
                (
                    t
                    for t in day.free(x.period, x.subject_id)
                    if str(t.pk) == data.get("teacher")
                ),
                None,
            )
            if not teacher or x.cover:
                messages.error(
                    r,
                    "Teacher unavailable or period already covered. Refresh the list.",
                )
            else:
                Cover.objects.create(date=d, period=x.period, staff=teacher, lesson=x)
                log(r, f"Cover {d} · {x.room} P{x.period} · {teacher}")
        return redirect(f"/cover/?date={d}&period={p}")
    for x in day.missing:
        x.supervision = bool(x.cover and not x.cover.staff.teaches(x.subject_id))
        x.options = [
            (t, t.teaches(x.subject_id), day.daily[t.pk], day.weekly[t.pk])
            for t in day.free(x.period, x.subject_id)
        ]
    recommend_covers(day)
    return page(
        r,
        "Daily substitutions",
        "cover",
        day=day,
        p=p,
        periods=PERIODS,
        free=[(t, day.daily[t.pk], day.weekly[t.pk]) for t in day.free(p)],
    )


def exam_check(data, pk):
    d = data["date"]
    t = data["invigilator"]
    p = data["period"]
    day = Day(d)
    if day.closed or day.away(t.pk, p):
        raise ValidationError("Choose a teaching day and an available invigilator.")
    if any(x.staff_id == t.pk and x.period == p for x in day.lessons) or any(
        x.period == p and x.staff_id == t.pk for x in day.covers.values()
    ):
        raise ValidationError("Invigilator already has another duty in this period.")
    previous = next(
        (e for e in day.exams if e.pk == pk and e.invigilator_id == t.pk), None
    )
    daily = day.daily[t.pk] - int(bool(previous and previous.date == d))
    weekly = day.weekly[t.pk] - int(bool(previous))
    if daily >= t.daily or weekly >= t.weekly:
        raise ValidationError(
            "This invigilation would exceed the teacher’s daily or weekly limit."
        )


urls = [
    path("leave/", leave),
    path("attendance/<str:k>/", attendance),
    path("cover/", substitutes),
]


def recommend_covers(day):
    """Optimise all unfilled slots together, leaving confirmation to the school."""
    from ortools.sat.python import cp_model

    model = cp_model.CpModel()
    pairs = []
    by_slot = defaultdict(list)
    by_teacher = defaultdict(list)
    terms = []
    for lesson in day.missing:
        if lesson.cover:
            continue
        candidates = []
        for t in day.free(lesson.period, lesson.subject_id):
            choice = model.new_bool_var(f"{lesson.pk}_{t.pk}")
            pairs.append((lesson, t, choice))
            candidates.append(choice)
            by_slot[t.pk, lesson.period].append(choice)
            by_teacher[t.pk].append(choice)
            load = round(
                100 * day.weekly[t.pk] / max(t.weekly, 1)
                + 100 * day.daily[t.pk] / max(t.daily, 1)
            )
            terms.append(
                choice * (100000 + 1000 * int(t.teaches(lesson.subject_id)) - load)
            )
        if candidates:
            model.add_at_most_one(candidates)
    if not pairs:
        return
    for values in by_slot.values():
        model.add_at_most_one(values)
    for pk, values in by_teacher.items():
        teacher = day.staff[pk]
        remaining = min(
            teacher.daily - day.daily[pk], teacher.weekly - day.weekly[pk], len(values)
        )
        count = model.new_int_var(0, remaining, f"count_{pk}")
        model.add(count == sum(values))
        square = model.new_int_var(0, remaining**2, f"square_{pk}")
        model.add_multiplication_equality(square, [count, count])
        terms.append(-15 * square)
    model.maximize(sum(terms))
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = 2
    solver.parameters.num_search_workers = 1
    if solver.solve(model) in (cp_model.FEASIBLE, cp_model.OPTIMAL):
        for lesson, t, choice in pairs:
            if solver.value(choice):
                lesson.suggested = t
                lesson.options.sort(key=lambda option: option[0].pk != t.pk)
