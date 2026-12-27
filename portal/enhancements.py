import sqlite3
from datetime import timedelta
from pathlib import Path
from django.conf import settings
from django.db import connection, transaction
from django.db.models import Avg, Count, Q, Sum
from django.http import FileResponse, Http404
from django.shortcuts import get_object_or_404, redirect
from django.urls import path
from django.utils import timezone
from .core import *
from .daily import Day
from .models import CoverRequest, LoginActivity
from .timetable import latest


def security_alerts(minutes=10, threshold=5):
    """Detect repeated failed login attempts from LoginActivity stored in SQLite."""
    cutoff = timezone.now() - timedelta(minutes=minutes)
    recent = LoginActivity.objects.filter(event="Failed", login_at__gte=cutoff)
    by_user = list(
        recent.values("username")
        .annotate(hits=Count("pk"))
        .filter(hits__gte=threshold)
        .order_by("-hits")
    )
    by_ip = list(
        recent.exclude(ip_address="")
        .values("ip_address")
        .annotate(hits=Count("pk"))
        .filter(hits__gte=threshold)
        .order_by("-hits")
    )
    return {"by_user": by_user, "by_ip": by_ip, "window": minutes, "threshold": threshold}


@allow(*TEAM)
def analytics(r):
    today = timezone.localdate()
    v = latest()
    total_students = Student.objects.filter(passed=False).count()
    total_staff = Staff.objects.count()
    total_rooms = Room.objects.count()

    # Attendance AM/PM summary (overall recorded & today)
    am_total = Roll.objects.filter(date=today, session="AM").count()
    pm_total = Roll.objects.filter(date=today, session="PM").count()
    all_rolls = Roll.objects.count()
    all_present = Roll.objects.filter(present=True).count()
    att_pct = round(all_present * 100 / all_rolls, 1) if all_rolls else 0

    # Leave breakdown
    leave_counts = {
        "Pending": Leave.objects.filter(status="Pending").count(),
        "Approved": Leave.objects.filter(status="Approved").count(),
        "Rejected": Leave.objects.filter(status="Rejected").count(),
    }
    leave_max = max(leave_counts.values() or [1]) or 1

    # Teacher workload (top 8 from live timetable version)
    workload_bars = []
    if v:
        rows = (
            v.lesson_set.values("staff_id", "staff__name", "staff__code", "staff__weekly")
            .annotate(used=Count("pk"))
            .order_by("-used")[:8]
        )
        for row in rows:
            cap = row["staff__weekly"] or 36
            workload_bars.append(
                {
                    "label": f"{row['staff__name']} ({row['staff__code']})",
                    "used": row["used"],
                    "cap": cap,
                    "pct": min(100, round(row["used"] * 100 / cap)),
                }
            )

    # Quiz averages by subject
    quiz_bars = []
    for row in (
        Attempt.objects.values("quiz__subject__name")
        .annotate(avg_score=Avg("score"), avg_max=Avg("maximum"), n=Count("pk"))
        .order_by("-n")[:7]
    ):
        pct = round((row["avg_score"] or 0) * 100 / (row["avg_max"] or 1)) if row["avg_max"] else 0
        quiz_bars.append(
            {
                "subject": row["quiz__subject__name"],
                "attempts": row["n"],
                "pct": min(100, pct),
            }
        )

    # Principal-only sections: Fees + 7-day LoginActivity trend + Security alerts
    fee_data = None
    login_trend = []
    alerts = None
    if r.role == ADMIN:
        charged = Charge.objects.aggregate(t=Sum("amount"))["t"] or 0
        paid = Payment.objects.aggregate(t=Sum("amount"))["t"] or 0
        balance = charged - paid
        fee_pct = min(100, round(float(paid) * 100 / float(charged))) if charged else 0
        fee_data = {"charged": charged, "paid": paid, "balance": balance, "pct": fee_pct}

        raw_days = []
        for offset in range(6, -1, -1):
            d = today - timedelta(days=offset)
            logins = LoginActivity.objects.filter(event="Login", login_at__date=d).count()
            fails = LoginActivity.objects.filter(event="Failed", login_at__date=d).count()
            raw_days.append({"day": d.strftime("%a %d"), "logins": logins, "fails": fails})
        peak = max([x["logins"] + x["fails"] for x in raw_days] + [1])
        for x in raw_days:
            x["login_pct"] = round(x["logins"] * 100 / peak)
            x["fail_pct"] = round(x["fails"] * 100 / peak)
        login_trend = raw_days
        alerts = security_alerts()

    return page(
        r,
        "Campus analytics",
        "analytics",
        total_students=total_students,
        total_staff=total_staff,
        total_rooms=total_rooms,
        am_total=am_total,
        pm_total=pm_total,
        am_pct=min(100, round(am_total * 100 / total_students)) if total_students else 0,
        pm_pct=min(100, round(pm_total * 100 / total_students)) if total_students else 0,
        att_pct=att_pct,
        leave_counts=leave_counts,
        leave_max=leave_max,
        workload_bars=workload_bars,
        quiz_bars=quiz_bars,
        fee_data=fee_data,
        login_trend=login_trend,
        alerts=alerts,
        cover_pending=CoverRequest.objects.filter(status="Pending").count(),
        v=v,
    )


@allow(*TEAM)
def cover_requests(r):
    today = timezone.localdate()
    v = latest()

    if r.method == "POST":
        op = r.POST.get("op")
        if op in ("accept", "decline") and r.POST.get("req_id", "").isdigit():
            with transaction.atomic():
                req = get_object_or_404(CoverRequest.objects.select_for_update(), pk=int(r.POST["req_id"]))
                if r.role == TEACHER and req.substitute_id != r.user.staff.pk:
                    return HttpResponseForbidden("You can only respond to your own cover requests.")
                if req.status != "Pending":
                    messages.info(r, f"This request was already {req.status.lower()}.")
                    return redirect("/cover-requests/")
                if op == "decline":
                    req.status = "Declined"
                    req.responded_at = timezone.now()
                    req.save(update_fields=["status", "responded_at"])
                    log(r, f"Declined cover request {req}")
                    messages.info(r, "Cover request declined.")
                else:
                    # Atomic clash check before creating real Cover row in SQLite
                    if Cover.objects.filter(date=req.date, period=req.period, staff=req.substitute).exists():
                        messages.error(r, "You already have a cover duty in that period.")
                        return redirect("/cover-requests/")
                    Cover.objects.update_or_create(
                        date=req.date,
                        lesson=req.lesson,
                        defaults={"period": req.period, "staff": req.substitute},
                    )
                    req.status = "Accepted"
                    req.responded_at = timezone.now()
                    req.save(update_fields=["status", "responded_at"])
                    log(r, f"Accepted cover request {req} and saved Cover duty")
                    messages.success(r, f"Accepted! Substitution for {req.lesson.room} P{req.period} saved in SQLite.")
            return redirect("/cover-requests/")

        if op == "create":
            req_date = parse(r.POST.get("date"), today)
            lesson_id = r.POST.get("lesson", "")
            sub_id = r.POST.get("substitute", "")
            note = r.POST.get("note", "").strip()[:240]
            if not (lesson_id.isdigit() and sub_id.isdigit()):
                messages.error(r, "Choose both a lesson and a substitute teacher.")
                return redirect("/cover-requests/")
            lesson = get_object_or_404(Lesson, pk=int(lesson_id))
            substitute = get_object_or_404(Staff, pk=int(sub_id))
            if Cover.objects.filter(date=req_date, period=lesson.period, staff=substitute).exists():
                messages.error(r, f"{substitute.name} already has cover duty during P{lesson.period} on {req_date}.")
                return redirect("/cover-requests/")
            if lesson.version.lesson_set.filter(staff=substitute, day=req_date.weekday(), period=lesson.period).exists():
                messages.error(r, f"{substitute.name} is already teaching a regular class during P{lesson.period}.")
                return redirect("/cover-requests/")
            cr = CoverRequest.objects.create(
                lesson=lesson,
                date=req_date,
                period=lesson.period,
                substitute=substitute,
                requested_by=r.user,
                note=note,
                status="Pending",
            )
            log(r, f"Sent cover request {cr}")
            messages.success(r, f"Cover request sent to {substitute.name} for {req_date} P{lesson.period}.")
            return redirect("/cover-requests/")

    qs = CoverRequest.objects.select_related(
        "lesson__room__standard", "lesson__room__section", "lesson__subject", "lesson__staff", "substitute", "requested_by"
    )
    if r.role == TEACHER:
        inbox = list(qs.filter(substitute=r.user.staff)[:40])
        all_reqs = list(qs.filter(Q(substitute=r.user.staff) | Q(requested_by=r.user))[:40])
    else:
        inbox = list(qs.filter(status="Pending")[:40])
        all_reqs = list(qs[:60])

    sample_lessons = []
    if v:
        sample_lessons = list(
            v.lesson_set.select_related("room__standard", "room__section", "subject", "staff")
            .order_by("day", "period", "room")[:120]
        )
    teachers = list(Staff.objects.select_related("first", "second").order_by("name"))
    return page(
        r,
        "Substitute cover requests",
        "cover_requests",
        inbox=inbox,
        requests_list=all_reqs,
        lessons=sample_lessons,
        teachers=teachers,
        today=today,
        v=v,
    )


@allow(ADMIN)
def morning_brief(r):
    today = timezone.localdate()
    day = Day(today)
    total_students = Student.objects.filter(passed=False).count()
    am_marked = Roll.objects.filter(date=today, session="AM").count()
    pm_marked = Roll.objects.filter(date=today, session="PM").count()
    am_absent = Roll.objects.filter(date=today, session="AM", present=False).count()
    staff_absent = list(Register.objects.filter(date=today, status="Absent").select_related("staff"))
    pending_leaves = list(Leave.objects.filter(status="Pending").select_related("staff", "student").order_by("start")[:12])
    pending_covers = list(CoverRequest.objects.filter(status="Pending").select_related("lesson__room", "lesson__subject", "substitute")[:12])
    open_tickets = list(Ticket.objects.exclude(state__in=("Resolved", "Declined")).order_by("-changed")[:8])
    events = list(Event.objects.filter(date__gte=today).order_by("date")[:6])
    exams = list(Exam.objects.filter(date__gte=today).select_related("room", "subject").order_by("date", "period")[:6])
    charged = Charge.objects.aggregate(t=Sum("amount"))["t"] or 0
    paid = Payment.objects.aggregate(t=Sum("amount"))["t"] or 0
    alerts = security_alerts()
    recent_logins = LoginActivity.objects.filter(event="Login", login_at__date=today).count()

    return page(
        r,
        "Principal morning brief",
        "morning_brief",
        day=day,
        total_students=total_students,
        am_marked=am_marked,
        pm_marked=pm_marked,
        am_absent=am_absent,
        staff_absent=staff_absent,
        pending_leaves=pending_leaves,
        pending_covers=pending_covers,
        open_tickets=open_tickets,
        events=events,
        exams=exams,
        charged=charged,
        paid=paid,
        balance=charged - paid,
        alerts=alerts,
        recent_logins=recent_logins,
        generated_at=timezone.localtime(timezone.now()),
    )


def _backup_dir():
    folder = Path(settings.BASE_DIR) / "private_backups"
    folder.mkdir(parents=True, exist_ok=True)
    return folder


@allow(ADMIN)
def db_backup(r):
    folder = _backup_dir()
    db_name = str(settings.DATABASES["default"]["NAME"])
    is_sqlite = "sqlite" in settings.DATABASES["default"]["ENGINE"]

    if r.method == "POST" and r.POST.get("action") == "create":
        if not is_sqlite:
            messages.error(r, "Online backup button supports SQLite databases only.")
            return redirect("/db-backup/")
        stamp = timezone.localtime(timezone.now()).strftime("%Y%m%d_%H%M%S")
        target = folder / f"daybook_backup_{stamp}.sqlite3"
        try:
            connection.ensure_connection()
            dest = sqlite3.connect(str(target))
            try:
                connection.connection.backup(dest)
            finally:
                dest.close()
            log(r, f"Created WAL-safe SQLite backup {target.name}")
            messages.success(r, f"Backup created safely: {target.name}")
        except Exception as exc:
            messages.error(r, f"Backup failed: {exc}")
        return redirect("/db-backup/")

    download_name = r.GET.get("download", "").strip()
    if download_name:
        safe = Path(download_name).name
        if not safe.endswith(".sqlite3") or safe != download_name:
            raise Http404
        path = folder / safe
        if not path.is_file():
            raise Http404
        return FileResponse(path.open("rb"), as_attachment=True, filename=safe)

    backups = []
    for p in sorted(folder.glob("*.sqlite3"), key=lambda x: x.stat().st_mtime, reverse=True):
        st = p.stat()
        backups.append(
            {
                "name": p.name,
                "size_kb": round(st.st_size / 1024, 1),
                "modified": timezone.localtime(timezone.datetime.fromtimestamp(st.st_mtime, tz=timezone.get_current_timezone())),
            }
        )

    db_size_kb = round(Path(db_name).stat().st_size / 1024, 1) if is_sqlite and Path(db_name).is_file() else 0
    return page(
        r,
        "SQLite backups",
        "db_backup",
        backups=backups,
        db_size_kb=db_size_kb,
        is_sqlite=is_sqlite,
        backup_dir=str(folder),
    )


urls = [
    path("analytics/", analytics),
    path("cover-requests/", cover_requests),
    path("morning-brief/", morning_brief),
    path("db-backup/", db_backup),
]
