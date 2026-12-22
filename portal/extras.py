import sqlite3, tempfile
from django.db import connection
from django.core.management import call_command
from django.urls import path
from .daily import Day, visible, percent
from .core import *
from .timetable import live
from .engine import DAYS, WEEK
from collections import Counter
from .registers import daily_registers


@allow(*ALL, PARENT)
def dashboard(r):
    if r.role == PARENT:
        return redirect("/family/")
    d = timezone.localdate()
    day = Day(d)
    who = r.role
    pending = visible(r).filter(status="Pending").count()
    stats = []
    agenda = []
    todo = []
    notices = Notice.objects.all()[:3]
    current = timezone.localtime().time()
    slots = {x.period: x for x in Slot.objects.exclude(period=None)}
    if who == ADMIN:
        rolls = Roll.objects.exclude(
            date__in=Event.objects.filter(holiday=True).values("date")
        ).filter(date=d)
        attendance = percent(rolls.filter(present=True).count(), rolls.count())
        away = set() if day.closed else day.off | set(day.partial)
        stats = [
            ("Absent staff", len(away), "/attendance/staff/"),
            ("Uncovered periods", sum(not x.cover for x in day.missing), "/cover/"),
            ("Pending leave", pending, "/leave/"),
            (
                "Student attendance",
                f"{attendance}%" if attendance is not None else "—",
                "/attendance/students/?all=1",
            ),
        ]
        todo = [
            (
                t.name + (" · Morning" if 1 in day.partial[t.pk] else " · Afternoon")
                if t.pk in day.partial
                else t.name
            )
            for t in day.staff.values()
            if t.pk in away
        ]
    elif who == TEACHER:
        t = r.user.staff
        for x in day.lessons:
            cover = day.covers.get(x.pk)
            if x.staff_id == t.pk or cover and cover.staff_id == t.pk:
                agenda.append(
                    (
                        x.period,
                        str(x.room),
                        x.subject,
                        (
                            "Substitute"
                            if x.staff_id != t.pk
                            else "Away" if day.away(t.pk, x.period) else "Teaching"
                        ),
                    )
                )
        for e in Exam.objects.filter(date=d, invigilator=t):
            agenda.append((e.period, str(e.room), e.subject, "Invigilation"))
        agenda.sort(key=lambda row: row[0])
        nxt = next(
            (
                slots[p]
                for p, *_, task in agenda
                if p in slots and slots[p].start > current and task != "Away"
            ),
            None,
        )
        stats = [
            (
                "Today's lessons",
                sum(a[3] == "Teaching" for a in agenda),
                "/table/?mode=teacher&teacher=" + str(t.pk),
            ),
            ("Next period", nxt.start.strftime("%H:%M") if nxt else "—", "/cover/"),
            (
                "Cover duties",
                len([a for a in agenda if a[3] == "Substitute"]),
                "/cover/",
            ),
            ("Pending leave", pending, "/leave/"),
        ]
    else:
        s = r.user.student
        for x in day.lessons:
            if x.room_id == s.room_id:
                teacher = (
                    day.covers[x.pk].staff.name
                    if x.pk in day.covers
                    else (
                        "Cover pending"
                        if day.away(x.staff_id, x.period)
                        else x.staff.name
                    )
                )
                agenda.append((x.period, str(x.room), x.subject, teacher))
        roll = Roll.objects.exclude(
            date__in=Event.objects.filter(holiday=True).values("date")
        ).filter(student=s, date__year=d.year, date__month=d.month)
        pct = percent(roll.filter(present=True).count(), roll.count())
        todo = [
            f"{a.subject} · {a.task} · Due {a.due}"
            for a in Homework.objects.filter(room=s.room, due__gte=d)
        ]
        stats = [
            ("Class", s.room, "/table/"),
            (
                "Monthly attendance",
                f"{pct}%" if pct is not None else "—",
                "/attendance/students/",
            ),
            ("Homework", len(todo), "/data/homework/"),
            ("Report card", "View →", f"/card/{s.pk}/"),
        ]
    summary = []
    if who == ADMIN:
        count = Student.objects.filter(passed=False).count()
        for session in ("AM", "PM"):
            marked = (
                Roll.objects.exclude(
                    date__in=Event.objects.filter(holiday=True).values("date")
                )
                .filter(date=d, session=session)
                .count()
            )
            summary.append((session, marked, count, percent(marked, count) or 0))
    agenda = [(p, room, sub, task, slots.get(p)) for p, room, sub, task in agenda]
    return page(
        r,
        "My day",
        "dashboard",
        stats=stats,
        summary=summary,
        registers=(
            daily_registers(d, r.user.staff if who == TEACHER else None)
            if who in TEAM and not day.closed
            else []
        ),
        needs_email=not r.user.email or r.user.email.lower().endswith("@example.org"),
        current_class=(
            Room.objects.filter(tutor=r.user.staff).first() if who == TEACHER else None
        ),
        waiting=visible(r).filter(status="Pending")[:4] if who == ADMIN else [],
        events=Event.objects.filter(date__gte=d)[:3],
        agenda=agenda,
        day=day,
        todo=todo,
        notices=notices,
    )


@allow(*TEAM)
def workload(r):
    d = monday(parse(r.GET.get("week")))
    v = live(d)
    counts = Counter()
    covers = Counter()
    if v:
        counts.update(v.lesson_set.values_list("staff_id", "day"))
        counts.update(
            (e.invigilator_id, e.date.weekday())
            for e in Exam.objects.filter(date__range=(d, d + timedelta(days=5)))
        )
        covers.update(
            (x.staff_id, x.date.weekday())
            for x in Cover.objects.filter(lesson__version=v)
        )
    rows = []
    for t in Staff.objects.all():
        daily = [counts[t.pk, i] + covers[t.pk, i] for i in DAYS]
        rows.append((t, daily, sum(daily), sum(covers[t.pk, i] for i in DAYS)))
    from statistics import mean

    average = mean(row[2] for row in rows) if rows else 0
    for t, daily, total, extra in rows:
        t.fill = round(total * 100 / max(1, t.weekly))
        t.delta = round(total - average, 1)
        t.band = (
            "Over limit"
            if total > t.weekly or max(daily, default=0) > t.daily
            else (
                "Near limit"
                if t.fill >= 90
                else "Below average" if total < average * 0.75 else "Within limits"
            )
        )
    rows.sort(key=lambda row: -row[0].fill)
    return page(
        r,
        "Teacher workload",
        "workload",
        rows=rows,
        week=d,
        v=v,
        days=WEEK,
        average=round(average, 1),
        high=sum(t.band in ("Over limit", "Near limit") for t, *_ in rows),
        low=sum(t.band == "Below average" for t, *_ in rows),
    )


@allow(*ALL)
def card(r, pk):
    if r.role == PUPIL and pk != r.user.student.pk:
        return HttpResponseForbidden()
    student = get_object_or_404(Student, pk=pk)
    marks = (
        Mark.objects.filter(student=student)
        .select_related("subject")
        .order_by("exam", "subject")
    )
    exams = list(marks.order_by("exam").values_list("exam", flat=True).distinct())
    if r.GET.get("exam"):
        marks = marks.filter(exam=r.GET["exam"])
    score = sum(x.score for x in marks)
    maximum = sum(x.maximum for x in marks)
    return page(
        r,
        "Report card",
        "card",
        s=student,
        marks=marks,
        exams=exams,
        score=score,
        maximum=maximum,
        pct=percent(score, maximum),
    )


@allow(ADMIN)
@require_POST
def backup(r):
    log(r, "Requested database backup")
    out = tempfile.TemporaryFile()
    if connection.vendor == "sqlite":
        import os

        with tempfile.TemporaryDirectory() as directory:
            name = os.path.join(directory, "backup.sqlite3")
            target = sqlite3.connect(name)
            try:
                connection.connection.backup(target)
            finally:
                target.close()
            with open(name, "rb") as source:
                import shutil

                shutil.copyfileobj(source, out)
        ext = "sqlite3"
    else:
        from io import TextIOWrapper

        stream = TextIOWrapper(out, encoding="utf-8")
        call_command(
            "dumpdata",
            exclude=["sessions", "contenttypes", "auth.permission"],
            natural_foreign=True,
            stdout=stream,
        )
        stream.flush()
        stream.detach()
        ext = "json"
    out.seek(0)
    res = FileResponse(
        out, as_attachment=True, filename=f"school-{timezone.localdate()}.{ext}"
    )
    res["Cache-Control"] = "private, no-store"
    return res


urls = [
    path("desk/", dashboard),
    path("workload/", workload),
    path("card/<int:pk>/", card),
    path("backup/", backup),
]
