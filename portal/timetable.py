from django.urls import path
from .core import *
from .records import choices
from .engine import Plan, Conflict, generate, publish, modify, WEEK, DAYS, PERIODS


def live(day):
    return Version.objects.filter(monday=monday(day), live=True).first()


def latest():
    return Version.objects.filter(live=True).order_by("-published").first()


@allow(*TEAM)
def planner(r):
    data = r.POST if r.method == "POST" else r.GET
    week = parse(data.get("week"), monday(timezone.localdate()))
    source = (
        get_object_or_404(Version, pk=data["source"]) if data.get("source") else None
    )
    plan = Plan(week, source)
    errors = plan.errors
    if r.method == "POST" and not errors and not data.get("preflight"):
        try:
            v = generate(week, source)
            log(r, f"Generated {v}")
            return redirect(f"/table/{v.pk}/")
        except Conflict as e:
            errors = str(e).splitlines()
    return page(
        r,
        "Timetable studio",
        "planner",
        week=week,
        errors=errors,
        plan=plan,
        total=8 * len(plan.days),
        versions=Version.objects.all(),
        source=source,
    )


@allow(*TEAM)
@require_POST
def action(r, pk):
    v = get_object_or_404(Version, pk=pk)
    op = r.POST.get("op")
    try:
        if op == "publish":
            confirmed = r.POST.get("reset_covers", "")
            publish(v, confirmed)
            if confirmed:
                log(r, f"Replaced week {v.monday} and reset cover duties {confirmed}")
        elif op == "copy":
            with transaction.atomic():
                draft = Version.objects.create(monday=v.monday)
                rows = list(v.lesson_set.all())
                for x in rows:
                    x.pk = None
                    x.version = draft
                Lesson.objects.bulk_create(rows)
                log(r, f"Copied {v} to {draft}")
                return redirect(f"/table/{draft.pk}/")
        elif op in ("check", "swap", "lock"):
            a = int(r.POST["a"])
            b = None if op == "lock" else int(r.POST["b"])
            modify(pk, a, b, op == "check")
            if op == "check":
                return JsonResponse(
                    {"message": "No clashes. You can swap these periods.", "ok": True}
                )
        else:
            raise Http404
        log(r, f"{op} · version {pk} · {r.POST.get('a','')} {r.POST.get('b','')}")
        messages.success(r, "Timetable updated.")
    except (ValueError, KeyError) as e:
        if op == "check":
            return JsonResponse({"message": str(e), "ok": False})
        messages.error(r, str(e))
    return redirect(f"/table/{pk}/?room={r.POST.get('room','')}")


def table(r, pk=None):
    who = role(r.user)
    versions = Version.objects.all()
    if who not in TEAM:
        versions = versions.filter(live=True)
    v = get_object_or_404(versions, pk=pk) if pk else latest()
    if not v:
        return page(r, "No timetable published yet")
    mode = r.GET.get("mode", "class")
    if mode not in ("class", "teacher", "master"):
        raise Http404
    scheduled = set(v.lesson_set.values_list("day", flat=True).distinct())
    rooms = (
        list(choices().filter(pk__in=v.lesson_set.values("room_id")))
        if scheduled
        else list(choices())
    )
    staff = (
        list(Staff.objects.filter(pk__in=v.lesson_set.values("staff_id")))
        if who not in TEAM and scheduled
        else list(Staff.objects.all())
    )
    if not rooms or not staff:
        return page(r, "This timetable has no lessons")
    room = next((x for x in rooms if str(x.pk) == r.GET.get("room")), rooms[0])
    teacher = next((x for x in staff if str(x.pk) == r.GET.get("teacher")), staff[0])
    if who in (PUPIL, PARENT):
        if mode != "class":
            return HttpResponseForbidden()
        mode = "class"
        room = r.user.student.room if who == PUPIL else r.user.guardian.child.room
    if mode == "master" and who not in TEAM:
        return HttpResponseForbidden()
    qs = v.lesson_set.select_related(
        "room__standard", "room__section", "subject", "staff"
    )
    if mode == "teacher":
        qs = qs.filter(staff=teacher)
    elif mode == "class":
        qs = qs.filter(room=room)
    lessons = list(qs.order_by("day", "period"))
    byslot = {
        (x.room_id if mode != "teacher" else 0, x.day, x.period): x for x in lessons
    }
    periods = list(Slot.objects.all())
    blocks = []
    for group in (rooms if mode == "master" else [room]):
        grid = []
        for d in DAYS:
            row = [
                byslot.get((group.pk if mode != "teacher" else 0, d, slot.period)) if slot.period else slot
                for slot in periods
            ]
            grid.append((WEEK[d], row if d in scheduled else []))
        blocks.append((teacher.name if mode == "teacher" else f"Class {group}", grid))
    if r.GET.get("export"):
        from .exports import export

        return export(r.GET["export"], v, blocks, periods, mode)
    prior_covers = []
    if who in TEAM and not v.live:
        prior_covers = list(
            Cover.objects.filter(
                lesson__version__live=True, lesson__version__monday=v.monday
            )
            .select_related("staff", "lesson__room__standard", "lesson__room__section")
            .order_by("pk")
        )
    return page(
        r,
        "Weekly timetable",
        "table",
        prior_covers=prior_covers,
        cover_ids=",".join(str(x.pk) for x in prior_covers),
        formats=["pdf", "xlsx", "docx"],
        live_weeks=Version.objects.filter(live=True).order_by("-monday"),
        v=v,
        mode=mode,
        blocks=blocks,
        rooms=rooms,
        room=room,
        teachers=staff,
        teacher=teacher,
        periods=periods,
        slots=Slot.objects.all(),
        lessons=lessons,
        team=who in TEAM,
        editable=who in TEAM and not v.published and mode == "class",
    )


urls = [
    path("studio/", planner),
    path("table/", table),
    path("table/<int:pk>/", table),
    path("table/<int:pk>/action/", action),
]


def home(r):
    v = latest()
    rooms = list(choices())
    g = r.GET.get("standard", "")
    sec = r.GET.get("section", "")
    q = r.GET.get("q", "").strip()
    results = []
    if len(g) > 9 or len(sec) > 9:
        raise Http404
    if v and "lookup" in r.GET:
        ids = v.lesson_set.all()
        if g.isdecimal():
            ids = ids.filter(room__standard_id=g)
        if sec.isdecimal():
            ids = ids.filter(room__section_id=sec)
        results = Staff.objects.filter(pk__in=ids.values("staff_id"), name__icontains=q)
    if v and r.GET.get("view") and g.isdecimal() and sec.isdecimal():
        room = next(
            (c for c in rooms if c.standard_id == int(g) and c.section_id == int(sec)),
            None,
        )
        if room:
            return redirect(f"/table/{v.pk}/?room={room.pk}")
        messages.error(r, "No class found for this selection.")
    stats = {
        "standards": Standard.objects.count(),
        "rooms": len(rooms),
        "staff": Staff.objects.count(),
        "students": Student.objects.count(),
        "subjects": Subject.objects.count(),
        "lessons": v.lesson_set.count() if v else 0,
        "periods": Slot.objects.exclude(period=None).count(),
        "notices": Notice.objects.count(),
    }
    slots = list(Slot.objects.all())
    period_slots = [s for s in slots if s.period]
    subjects = list(Subject.objects.all())
    subject_color = {sub.pk: (idx % 7) + 1 for idx, sub in enumerate(subjects)}
    preview_room = None
    preview_days = []
    if v:
        preview_room = (
            next((c for c in rooms if c.standard.number == 10 and c.section.name == "A"), None)
            or (rooms[0] if rooms else None)
        )
        if preview_room:
            preview_lessons = list(
                v.lesson_set.filter(room=preview_room)
                .select_related("subject", "staff")
                .order_by("day", "period")
            )
            by_day_period = {(x.day, x.period): x for x in preview_lessons}
            active_days = sorted({x.day for x in preview_lessons})
            for d in active_days:
                cells = []
                for slot in period_slots:
                    lesson = by_day_period.get((d, slot.period))
                    cells.append(
                        {
                            "period": slot.period,
                            "time": f"{slot.start:%H:%M}",
                            "subject": lesson.subject.name if lesson else "—",
                            "teacher": lesson.staff.name if lesson else "",
                            "color": subject_color.get(lesson.subject_id, 1) if lesson else 0,
                        }
                    )
                preview_days.append({"day": WEEK[d], "short": WEEK[d][:3], "cells": cells})
    return page(
        r,
        "School home",
        "home",
        v=v,
        standards=Standard.objects.all(),
        sections=Section.objects.all(),
        g=g,
        sec=sec,
        q=q,
        results=results,
        notices=Notice.objects.all()[:12],
        events=Event.objects.filter(date__gte=timezone.localdate())[:6],
        stats=stats,
        slots=slots,
        period_slots=period_slots,
        subjects=subjects,
        preview_room=preview_room,
        preview_days=preview_days,
        has_lookup="lookup" in r.GET,
        has_view=bool(r.GET.get("view")),
        rooms_count=len(rooms),
    )
