import json
import re
from datetime import timedelta
from django.conf import settings
from django.db.models import Sum, Count, Q
from django.http import JsonResponse
from django.urls import path
from django.utils import timezone
from .core import *
from .daily import Day
from .engine import WEEK
from .timetable import latest

HALF = ("AM", "PM")

DAY_MAP = {
    "monday": 0, "mon": 0,
    "tuesday": 1, "tue": 1, "tues": 1,
    "wednesday": 2, "wed": 2,
    "thursday": 3, "thu": 3, "thur": 3, "thurs": 3,
    "friday": 4, "fri": 4,
    "saturday": 5, "sat": 5,
    "sunday": 6, "sun": 6,
}

SUGGESTIONS = {
    ADMIN: [
        "School overview",
        "Morning brief",
        "Campus analytics",
        "Staff login activity",
        "Pending cover requests",
        "Pending leave requests",
        "Today's attendance",
        "Fee summary",
        "Teacher workload",
        "Open feedback tickets",
        "Upcoming exams & events",
        "Free teachers today",
    ],
    TEACHER: [
        "My classes today",
        "My free periods today",
        "My cover duties",
        "My leave balance",
        "My assigned classes",
        "My homework",
        "My quizzes",
        "Upcoming notices & events",
    ],
    PUPIL: [
        "My timetable today",
        "My homework",
        "My quizzes",
        "My attendance",
        "My marks",
        "Upcoming exams & events",
    ],
    "": [
        "Bell schedule",
        "Class 10A timetable",
        "Latest notices",
        "Upcoming events",
        "How to sign in",
        "Forgot password",
    ],
}

ROLE_TITLES = {
    ADMIN: ("Principal Assistant", "Principal mode · Live campus queries"),
    TEACHER: ("Teacher Assistant", "Staff mode · Schedule & classroom queries"),
    PUPIL: ("Student Assistant", "Student mode · Classes & study queries"),
    "": ("Daybook Guide", "Public mode · Timetables & notices"),
}


def _has(text, *words):
    pattern = r"\b(?:" + "|".join(re.escape(w) for w in words) + r")\b"
    return bool(re.search(pattern, text))


def _room_lookup(text, v):
    m = re.search(r"\b(1[0-2]|[1-9])\s*([a-eA-E])\b", text)
    if not m or not v:
        return None
    std_num = int(m.group(1))
    sec_name = m.group(2).upper()
    return Room.objects.filter(standard__number=std_num, section__name__iexact=sec_name).first()


def _teacher_lookup(text):
    clean = re.sub(r"\b(who|is|show|find|teacher|staff|schedule|timetable|classes|load|periods|for|about|of|me|the|a|tell)\b", " ", text, flags=re.I)
    clean = clean.strip()
    if not clean:
        return None
    code_match = re.search(r"\b(t\d{3})\b", text, flags=re.I)
    if code_match:
        t = Staff.objects.filter(code__iexact=code_match.group(1)).first()
        if t:
            return t
    if len(clean) >= 3:
        for token in sorted(re.findall(r"[a-zA-Z]{3,}", clean), key=len, reverse=True):
            t = Staff.objects.filter(name__icontains=token).first()
            if t:
                return t
    return None


def _day_from_text(text, today):
    if "tomorrow" in text:
        return today + timedelta(days=1)
    if "yesterday" in text:
        return today - timedelta(days=1)
    for name, idx in DAY_MAP.items():
        if re.search(rf"\b{name}\b", text):
            base = monday(today)
            return base + timedelta(days=idx)
    return today


def _format_bell_schedule():
    slots = list(Slot.objects.all())
    items = [
        {
            "label": s.title,
            "value": f"{s.start:%H:%M} – {s.end:%H:%M}",
        }
        for s in slots
    ]
    return {
        "reply": f"Here is the daily bell schedule ({sum(1 for s in slots if s.period)} teaching periods, {len(slots)} total slots):",
        "items": items,
        "actions": [{"label": "Open timetable", "url": "/table/"}],
    }


def _format_room_timetable(room, target_date, v):
    day_idx = target_date.weekday()
    if day_idx > 5:
        return {
            "reply": f"{target_date:%A} is a weekend — no regular classes scheduled for Class {room}.",
            "items": [],
            "actions": [{"label": f"View Class {room} week", "url": f"/table/{v.pk}/?room={room.pk}"}],
        }
    lessons = list(
        v.lesson_set.filter(room=room, day=day_idx)
        .select_related("subject", "staff")
        .order_by("period")
    )
    slots = {s.period: s for s in Slot.objects.exclude(period=None)}
    if not lessons:
        return {
            "reply": f"No lessons scheduled for Class {room} on {target_date:%A, %d %b}.",
            "items": [],
            "actions": [{"label": f"Open Class {room}", "url": f"/table/{v.pk}/?room={room.pk}"}],
        }
    return {
        "reply": f"Class {room} timetable for {target_date:%A, %d %b} (Week of {v.monday:%d %b %Y}):",
        "items": [
            {
                "label": f"P{x.period} ({slots[x.period].start:%H:%M}–{slots[x.period].end:%H:%M})" if x.period in slots else f"P{x.period}",
                "value": f"{x.subject.name} · {x.staff.name}",
            }
            for x in lessons
        ],
        "actions": [{"label": f"Full Class {room} timetable", "url": f"/table/{v.pk}/?room={room.pk}"}],
    }


def _notices_and_events(today):
    notices = list(Notice.objects.all()[:5])
    events = list(Event.objects.filter(date__gte=today)[:5])
    items = []
    for n in notices:
        items.append({"label": f"{'Announcement' if n.announcement else 'Notice'} ({n.posted:%d %b})", "value": n.title})
    for e in events:
        items.append({"label": f"Event ({e.date:%d %b}){' · Holiday' if e.holiday else ''}", "value": e.title})
    return {
        "reply": "Latest school notices and upcoming calendar events:",
        "items": items or [{"label": "Status", "value": "No notices or upcoming events listed."}],
        "actions": [
            {"label": "Notice board", "url": "/data/notices/"},
            {"label": "Calendar", "url": "/data/calendar/"},
        ],
    }


def _answer_principal(text, today, v):
    # Pending leave
    if any(k in text for k in ("leave", "absent request", "approval", "pending request")):
        waiting = list(Leave.objects.filter(status="Pending").select_related("staff", "student").order_by("start")[:10])
        total = Leave.objects.filter(status="Pending").count()
        if not waiting:
            return {
                "reply": "All clear! There are no pending leave requests awaiting your approval.",
                "items": [{"label": "Approved leaves", "value": str(Leave.objects.filter(status="Approved").count())}],
                "actions": [{"label": "Open Leave Desk", "url": "/leave/"}],
            }
        return {
            "reply": f"There are {total} pending leave request{'s' if total != 1 else ''} awaiting review:",
            "items": [
                {
                    "label": x.staff.name if x.staff_id else (x.student.name if x.student_id else "Request"),
                    "value": f"{x.kind} · {x.start:%d %b}–{x.end:%d %b}",
                }
                for x in waiting
            ],
            "actions": [{"label": "Review & approve leave", "url": "/leave/"}],
        }

    # Attendance / unfinished registers
    if any(k in text for k in ("attendance", "register", "absent", "present")):
        total_students = Student.objects.filter(passed=False).count()
        items = []
        for s in HALF:
            marked = Roll.objects.filter(date=today, session=s).count()
            absent = Roll.objects.filter(date=today, session=s, present=False).count()
            items.append({"label": f"Student {s} register", "value": f"{marked}/{total_students} marked · {absent} absent"})
        staff_total = Staff.objects.count()
        staff_marked = Register.objects.filter(date=today).count()
        staff_absent = Register.objects.filter(date=today, status="Absent").count()
        items.append({"label": "Staff attendance", "value": f"{staff_marked}/{staff_total} marked · {staff_absent} absent"})
        return {
            "reply": f"Today's attendance snapshot ({today:%A, %d %b %Y}):",
            "items": items,
            "actions": [
                {"label": "Student attendance", "url": "/attendance/students/"},
                {"label": "Staff attendance", "url": "/attendance/staff/"},
            ],
        }

    # Fees summary
    if _has(text, "fee", "fees", "payment", "payments", "revenue", "pending balance", "due", "receipt", "receipts", "collection", "tuition"):
        charged = Charge.objects.aggregate(total=Sum("amount"))["total"] or 0
        paid = Payment.objects.aggregate(total=Sum("amount"))["total"] or 0
        balance = charged - paid
        return {
            "reply": "Here is the current school fee ledger summary:",
            "items": [
                {"label": "Total charged", "value": f"₹{charged:,.2f}"},
                {"label": "Total collected", "value": f"₹{paid:,.2f}"},
                {"label": "Outstanding balance", "value": f"₹{balance:,.2f}"},
                {"label": "Payment entries", "value": str(Payment.objects.count())},
            ],
            "actions": [{"label": "Open Fee Ledger", "url": "/fees/"}],
        }

    # Feedback / complaints / tickets
    if _has(text, "ticket", "tickets", "complaint", "complaints", "feedback", "suggestion", "suggestions", "issue", "issues"):
        open_qs = Ticket.objects.exclude(state__in=("Resolved", "Declined"))
        count = open_qs.count()
        items = [
            {"label": f"{t.category} · {t.priority}", "value": f"{t.state} — {t.body[:55]}"}
            for t in open_qs.order_by("-changed")[:6]
        ]
        return {
            "reply": f"There are {count} open feedback/complaint ticket{'s' if count != 1 else ''}:",
            "items": items or [{"label": "Status", "value": "No open tickets right now."}],
            "actions": [{"label": "Open Feedback Tracker", "url": "/feedback/"}],
        }

    # Pending cover requests (must come before generic "cover")
    if "cover request" in text or "cover requests" in text:
        reqs = list(CoverRequest.objects.filter(status="Pending").select_related("lesson__room", "substitute")[:6])
        return {
            "reply": f"There are {CoverRequest.objects.filter(status='Pending').count()} pending substitute cover request(s):",
            "items": [{"label": f"{x.date:%d %b} P{x.period} · {x.lesson.room}", "value": f"→ {x.substitute.name}"} for x in reqs]
            or [{"label": "Status", "value": "No pending cover requests."}],
            "actions": [{"label": "Manage cover requests", "url": "/cover-requests/"}],
        }

    # Substitutions / cover / free teachers
    if any(k in text for k in ("free teacher", "cover", "substitut", "vacant")):
        target = _day_from_text(text, today)
        day = Day(target)
        covers = list(
            Cover.objects.filter(date=target)
            .select_related("staff", "lesson__room", "lesson__subject")
            .order_by("period")[:6]
        )
        if "free" in text and day.version:
            busy_ids = {l.staff_id for l in day.lessons}
            free_staff = list(Staff.objects.exclude(pk__in=busy_ids)[:10])
            items = [{"label": f"{s.code} · {s.name}", "value": f"{s.first.name}"} for s in free_staff]
            if not items:
                # Show teachers with lowest lesson count today
                counts = {}
                for l in day.lessons:
                    counts[l.staff_id] = counts.get(l.staff_id, 0) + 1
                light = sorted(Staff.objects.all()[:120], key=lambda s: counts.get(s.pk, 0))[:6]
                items = [{"label": f"{s.code} · {s.name}", "value": f"{counts.get(s.pk, 0)} periods on {target:%a}"} for s in light]
            return {
                "reply": f"Teachers with the most availability on {target:%A, %d %b}:",
                "items": items,
                "actions": [{"label": "Assign Substitution", "url": "/cover/"}],
            }
        return {
            "reply": f"Substitution cover summary for {target:%A, %d %b}:",
            "items": [
                {"label": f"P{c.lesson.period} · {c.lesson.room}", "value": f"{c.lesson.subject.name} → {c.staff.name}"}
                for c in covers
            ] or [{"label": "Cover duties", "value": "No substitutions recorded for this day."}],
            "actions": [{"label": "Manage Substitutions", "url": "/cover/"}],
        }

    # Workload
    if _has(text, "workload", "load", "busiest", "hours", "period count"):
        top = list(
            Staff.objects.annotate(assigned=Count("assignment"))
            .order_by("-assigned")[:6]
        )
        return {
            "reply": "Top teaching loads (assigned class-subject slots across the school):",
            "items": [
                {"label": f"{s.code} · {s.name}", "value": f"{s.first.name} · limit {s.daily}/day, {s.weekly}/wk"}
                for s in top
            ],
            "actions": [{"label": "Open Workload Report", "url": "/workload/"}],
        }

    # File uploads / library / Supabase DB
    if _has(text, "upload", "uploads", "library", "document", "documents", "file", "files", "supabase", "database", "postgres", "postgresql"):
        return {
            "reply": "Open the File Uploads Hub for documents, worksheets & evidence, or Supabase / DB Hub to manage database connectivity:",
            "items": [
                {"label": "Shared file uploads", "value": str(FileUpload.objects.count())},
                {"label": "Database engine", "value": "Supabase PostgreSQL" if "postgresql" in str(settings.DATABASES["default"]["ENGINE"]) else "SQLite (WAL Mode)"},
            ],
            "actions": [
                {"label": "File uploads", "url": "/uploads/"},
                {"label": "Supabase / DB Hub", "url": "/database/"},
            ],
        }

    # Morning brief / analytics / backup / security alerts
    if _has(text, "brief", "analytics", "chart", "charts", "backup", "backups", "security", "alert", "alerts"):
        from .enhancements import security_alerts
        al = security_alerts()
        alert_hits = len(al["by_user"]) + len(al["by_ip"])
        return {
            "reply": "Quick links & live status for Analytics, Morning Brief, Security Alerts, and SQLite Backups:",
            "items": [
                {"label": "Pending cover requests", "value": str(CoverRequest.objects.filter(status="Pending").count())},
                {"label": "Security alerts (10m)", "value": f"{alert_hits} flagged" if alert_hits else "All clear"},
                {"label": "Login records (SQLite)", "value": str(LoginActivity.objects.count())},
            ],
            "actions": [
                {"label": "Analytics", "url": "/analytics/"},
                {"label": "Morning brief", "url": "/morning-brief/"},
                {"label": "SQLite backups", "url": "/db-backup/"},
            ],
        }

    # Pending cover requests
    if "cover request" in text or "cover requests" in text:
        reqs = list(CoverRequest.objects.filter(status="Pending").select_related("lesson__room", "substitute")[:6])
        return {
            "reply": f"There are {CoverRequest.objects.filter(status='Pending').count()} pending substitute cover request(s):",
            "items": [{"label": f"{x.date:%d %b} P{x.period} · {x.lesson.room}", "value": f"→ {x.substitute.name}"} for x in reqs]
            or [{"label": "Status", "value": "No pending cover requests."}],
            "actions": [{"label": "Manage cover requests", "url": "/cover-requests/"}],
        }

    # Login & logout activity monitor
    if _has(text, "activity", "online", "logged", "logout", "sessions", "sign in history", "login history") or ("login" in text and _has(text, "history", "activity", "who", "today", "logout", "online")):
        from django.contrib.sessions.models import Session
        active_keys = set(Session.objects.filter(expire_date__gte=timezone.now()).values_list("session_key", flat=True))
        recent = list(LoginActivity.objects.filter(event="Login").order_by("-login_at")[:6])
        online_n = LoginActivity.objects.filter(event="Login", logout_at__isnull=True, session_key__in=active_keys).count()
        items = [{"label": "Currently online", "value": f"{online_n} active session(s)"}]
        for row in recent:
            st = "Online" if (not row.logout_at and row.session_key in active_keys) else (f"Out {timezone.localtime(row.logout_at):%H:%M}" if row.logout_at else "Expired")
            items.append({
                "label": f"{row.username} ({row.role})",
                "value": f"In {timezone.localtime(row.login_at):%d %b %H:%M} · {st}",
            })
        return {
            "reply": f"Recent staff & user login/logout activity stored in SQLite ({LoginActivity.objects.count()} total records):",
            "items": items,
            "actions": [{"label": "Open Login Activity", "url": "/staff-activity/"}],
        }

    # Teacher login / password management
    if any(k in text for k in ("login", "password", "username", "credential", "account", "teacher login")):
        active = Staff.objects.filter(user__is_active=True).count()
        total = Staff.objects.count()
        return {
            "reply": f"{active} of {total} teachers have separate active usernames & passwords. Parent login is disabled.",
            "items": [
                {"label": "Principal login", "value": "username: principal"},
                {"label": "Teacher logins", "value": "username: T001–T120 (T091 also uses 'teacher')"},
                {"label": "Manage passwords", "value": "Reset or customize per teacher"},
            ],
            "actions": [
                {"label": "Open Teacher Logins", "url": "/staff-logins/"},
                {"label": "Staff Directory", "url": "/data/staff/"},
            ],
        }

    # Room lookup (e.g. 10A)
    room = _room_lookup(text, v)
    if room and v:
        return _format_room_timetable(room, _day_from_text(text, today), v)

    # Bell schedule
    if _has(text, "bell", "timing", "timings", "break", "lunch", "slot", "slots", "school hours"):
        return _format_bell_schedule()

    # Exams / notices / events / holidays
    if any(k in text for k in ("exam", "notice", "event", "holiday", "calendar", "news")):
        exams = list(Exam.objects.filter(date__gte=today).order_by("date")[:4])
        res = _notices_and_events(today)
        for ex in exams:
            res["items"].insert(0, {"label": f"Exam ({ex.date:%d %b})", "value": f"{ex.title} · {ex.room}"})
        res["actions"].append({"label": "Declare Holiday", "url": "/data/calendar/new/?holiday=1"})
        return res

    # Teacher lookup by name or code (e.g. "T001" or "Naren schedule")
    teacher = _teacher_lookup(text)
    if teacher and v:
        target = _day_from_text(text, today)
        lessons = list(
            v.lesson_set.filter(staff=teacher, day=target.weekday())
            .select_related("room", "subject")
            .order_by("period")
        ) if target.weekday() <= 5 else []
        items = [
            {"label": "Subjects", "value": f"{teacher.first}{', ' + str(teacher.second) if teacher.second else ''}"},
            {"label": "Login username", "value": teacher.user.username if teacher.user else "Not set"},
        ]
        for l in lessons:
            items.append({"label": f"P{l.period} ({target:%a})", "value": f"{l.room} · {l.subject.name}"})
        return {
            "reply": f"{teacher.name} ({teacher.code}) — schedule for {target:%A, %d %b}:",
            "items": items,
            "actions": [
                {"label": f"Open {teacher.name}'s timetable", "url": f"/table/{v.pk}/?mode=teacher&teacher={teacher.pk}"},
                {"label": "Edit login", "url": f"/access/staff/{teacher.pk}/"},
            ],
        }

    # Default Principal school overview
    return {
        "reply": f"Here is your live Principal overview for {today:%A, %d %b %Y}:",
        "items": [
            {"label": "Classes / Rooms", "value": str(Room.objects.count())},
            {"label": "Faculty (Staff)", "value": str(Staff.objects.count())},
            {"label": "Active Students", "value": str(Student.objects.filter(passed=False).count())},
            {"label": "Pending Leave", "value": str(Leave.objects.filter(status="Pending").count())},
            {"label": "Open Tickets", "value": str(Ticket.objects.exclude(state__in=("Resolved", "Declined")).count())},
            {"label": "Published Timetable", "value": f"Week of {v.monday:%d %b %Y}" if v else "None published"},
        ],
        "actions": [
            {"label": "School Overview", "url": "/overview/"},
            {"label": "Timetable Studio", "url": "/studio/"},
            {"label": "Teacher Logins", "url": "/staff-logins/"},
        ],
    }


def _answer_staff(user, text, today, v):
    t = user.staff
    slots = {s.period: s for s in Slot.objects.exclude(period=None)}
    tutor_room = Room.objects.filter(tutor=t).first()

    # Pending cover requests assigned to this teacher
    if "cover request" in text or "cover requests" in text:
        reqs = list(CoverRequest.objects.filter(substitute=t, status="Pending").select_related("lesson__room", "lesson__subject")[:6])
        return {
            "reply": f"Pending cover requests waiting for your response ({t.name}):",
            "items": [{"label": f"{x.date:%d %b} P{x.period}", "value": f"{x.lesson.room} · {x.lesson.subject.name}"} for x in reqs]
            or [{"label": "Status", "value": "No pending cover requests for you."}],
            "actions": [{"label": "Accept / Decline requests", "url": "/cover-requests/"}],
        }

    # My cover / substitution duties
    if any(k in text for k in ("cover", "substitut", "duty", "duties")):
        target = _day_from_text(text, today)
        day = Day(target)
        covers = list(
            Cover.objects.filter(staff=t, date__gte=today)
            .select_related("lesson__room", "lesson__subject")
            .order_by("date", "period")[:10]
        )
        return {
            "reply": f"Your upcoming substitution / cover duties ({t.name}):",
            "items": [
                {"label": f"{c.date:%a %d %b} P{c.period}", "value": f"{c.lesson.room} · {c.lesson.subject.name}"}
                for c in covers
            ] or [{"label": "Cover status", "value": "No cover duties assigned right now."}],
            "actions": [{"label": "Open Substitutions", "url": "/cover/"}],
        }

    # My leave balance / requests
    if any(k in text for k in ("leave", "balance", "sick", "casual", "holiday request")):
        school = School.objects.first()
        approved = Leave.objects.filter(staff=t, status="Approved")
        used_sick = sum((x.end - x.start).days + 1 for x in approved if "Sick" in x.kind)
        used_casual = sum((x.end - x.start).days + 1 for x in approved if "Casual" in x.kind)
        pending = Leave.objects.filter(staff=t, status="Pending").count()
        items = [
            {"label": "Casual leave left", "value": f"{max(0, (school.casual_days if school else 12) - used_casual)} days"},
            {"label": "Sick leave left", "value": f"{max(0, (school.sick_days if school else 10) - used_sick)} days"},
            {"label": "Pending requests", "value": str(pending)},
        ]
        return {
            "reply": f"Leave balance and requests for {t.name} ({t.code}):",
            "items": items,
            "actions": [{"label": "Apply or view leave", "url": "/leave/"}],
        }

    # My free periods
    if "free" in text:
        target = _day_from_text(text, today)
        if target.weekday() > 5 or not v:
            return {
                "reply": f"No regular timetable applies for {target:%A}.",
                "items": [],
                "actions": [{"label": "Teaching calendar", "url": "/teaching/"}],
            }
        busy = set(v.lesson_set.filter(staff=t, day=target.weekday()).values_list("period", flat=True))
        free = [slots[p] for p in sorted(slots) if p not in busy]
        return {
            "reply": f"Your free periods on {target:%A, %d %b}:",
            "items": [
                {"label": f"Period {s.period}", "value": f"{s.start:%H:%M} – {s.end:%H:%M}"}
                for s in free
            ] or [{"label": "All periods busy", "value": "No free periods on this day."}],
            "actions": [{"label": "Open teaching calendar", "url": "/teaching/"}],
        }

    # My assigned classes / subjects / workload (only when not asking for a specific day's timetable)
    if _has(text, "assigned", "assignment", "assignments", "subject", "subjects", "workload", "tutor", "load") or (
        ("my class" in text or "my classes" in text) and not _has(text, "today", "tomorrow", "yesterday", *DAY_MAP.keys())
    ):
        assigns = list(Assignment.objects.filter(staff=t).select_related("room", "subject").order_by("room"))
        weekly_lessons = v.lesson_set.filter(staff=t).count() if v else 0
        items = [
            {"label": "Subjects", "value": f"{t.first}{', ' + str(t.second) if t.second else ''}"},
            {"label": "Class teacher of", "value": str(tutor_room) if tutor_room else "None assigned"},
            {"label": "Weekly lessons", "value": f"{weekly_lessons} (limit {t.weekly}/wk, {t.daily}/day)"},
        ]
        for a in assigns[:6]:
            items.append({"label": f"Class {a.room}", "value": a.subject.name})
        return {
            "reply": f"Teaching assignments & workload for {t.name}:",
            "items": items,
            "actions": [
                {"label": "Teaching calendar", "url": "/teaching/"},
                {"label": "Workload view", "url": "/workload/"},
            ],
        }

    # My homework
    if any(k in text for k in ("homework", "assignment", "handin", "submission")):
        hw = list(
            Homework.objects.filter(
                Q(room__tutor=t) | Q(room__assignment__staff=t, room__assignment__subject=m.F("subject"))
            )
            .distinct()
            .select_related("room", "subject")
            .order_by("-due")[:6]
        )
        return {
            "reply": f"Homework linked to your classes ({t.name}):",
            "items": [
                {"label": f"{h.room} · {h.subject.name}", "value": f"{h.task[:45]} (due {h.due:%d %b})"}
                for h in hw
            ] or [{"label": "Homework", "value": "No homework items found for your classes."}],
            "actions": [
                {"label": "Homework files", "url": "/work/"},
                {"label": "Manage homework", "url": "/data/homework/"},
            ],
        }

    # My quizzes
    if any(k in text for k in ("quiz", "quizzes", "mcq", "test", "question")):
        qs = list(Quiz.objects.filter(owner=user).select_related("room", "subject")[:6])
        return {
            "reply": f"Quizzes created by you ({t.name}):",
            "items": [
                {"label": f"{q.room} · {q.subject.name}", "value": q.title}
                for q in qs
            ] or [{"label": "Quizzes", "value": "You haven't created any quizzes yet."}],
            "actions": [
                {"label": "My quizzes", "url": "/quizzes/"},
                {"label": "Create quiz", "url": "/quizzes/new/"},
            ],
        }

    # Notices / events / exams
    if any(k in text for k in ("notice", "event", "holiday", "exam", "calendar", "news")):
        return _notices_and_events(today)

    # Room lookup (e.g. "10A")
    room = _room_lookup(text, v)
    if room and v:
        return _format_room_timetable(room, _day_from_text(text, today), v)

    # Bell schedule
    if _has(text, "bell", "timing", "timings", "break", "lunch", "slot", "slots", "school hours"):
        return _format_bell_schedule()

    # Password / account help
    if any(k in text for k in ("password", "email", "otp", "account", "login", "recovery")):
        return {
            "reply": f"Your staff account username is '{user.username}'. You can update your recovery email via OTP or change your password under My account.",
            "items": [
                {"label": "Username", "value": user.username},
                {"label": "Staff ID", "value": t.code},
            ],
            "actions": [
                {"label": "My account", "url": "/account/"},
                {"label": "Change password", "url": "/accounts/password_change/"},
            ],
        }

    # Default: My timetable for requested day (today by default)
    target = _day_from_text(text, today)
    if target.weekday() > 5 or not v:
        return {
            "reply": f"Hi {t.name}! No classes are scheduled for {target:%A, %d %b}. Ask about your free periods, cover duties, leave balance, or homework.",
            "items": [
                {"label": "Staff ID", "value": t.code},
                {"label": "Class teacher of", "value": str(tutor_room) if tutor_room else "—"},
            ],
            "actions": [{"label": "Teaching calendar", "url": "/teaching/"}],
        }
    lessons = list(
        v.lesson_set.filter(staff=t, day=target.weekday())
        .select_related("room", "subject")
        .order_by("period")
    )
    return {
        "reply": f"Hi {t.name}! Here are your classes for {target:%A, %d %b}:",
        "items": [
            {
                "label": f"P{x.period} ({slots[x.period].start:%H:%M}–{slots[x.period].end:%H:%M})" if x.period in slots else f"P{x.period}",
                "value": f"Class {x.room} · {x.subject.name}",
            }
            for x in lessons
        ] or [{"label": "Schedule", "value": "No classes scheduled on this day."}],
        "actions": [
            {"label": "Mark attendance", "url": f"/attendance/students/?room={tutor_room.pk}" if tutor_room else "/attendance/students/"},
            {"label": "Full timetable", "url": f"/table/{v.pk}/?mode=teacher&teacher={t.pk}"},
        ],
    }


def _answer_student(user, text, today, v):
    s = user.student
    slots = {sl.period: sl for sl in Slot.objects.exclude(period=None)}
    if any(k in text for k in ("homework", "assignment", "due")):
        hw = list(Homework.objects.filter(room=s.room).select_related("subject").order_by("-due")[:6])
        return {
            "reply": f"Homework for Class {s.room}:",
            "items": [{"label": h.subject.name, "value": f"{h.task[:45]} (due {h.due:%d %b})"} for h in hw]
            or [{"label": "Status", "value": "No homework posted yet."}],
            "actions": [{"label": "Homework files", "url": "/work/"}],
        }
    if any(k in text for k in ("quiz", "test", "mcq")):
        qs = list(Quiz.objects.filter(room=s.room, closed=False).select_related("subject")[:6])
        return {
            "reply": f"Available quizzes for Class {s.room}:",
            "items": [{"label": q.subject.name, "value": q.title} for q in qs]
            or [{"label": "Status", "value": "No active quizzes right now."}],
            "actions": [{"label": "Open Quizzes", "url": "/quizzes/"}],
        }
    if any(k in text for k in ("attendance", "absent", "present")):
        total = Roll.objects.filter(student=s).count()
        present = Roll.objects.filter(student=s, present=True).count()
        pct = f"{(present / total * 100):.1f}%" if total else "No records yet"
        return {
            "reply": f"Attendance summary for {s.name} ({s.room}):",
            "items": [
                {"label": "Sessions marked", "value": str(total)},
                {"label": "Present", "value": str(present)},
                {"label": "Attendance %", "value": pct},
            ],
            "actions": [{"label": "My attendance", "url": "/attendance/students/"}],
        }
    if any(k in text for k in ("mark", "score", "grade", "report", "progress")):
        marks = list(Mark.objects.filter(student=s).select_related("subject").order_by("exam", "subject")[:6])
        return {
            "reply": f"Recent marks for {s.name}:",
            "items": [{"label": m.subject.name, "value": f"{m.score}/{m.maximum} · {m.exam}"} for m in marks]
            or [{"label": "Marks", "value": "No marks recorded yet."}],
            "actions": [{"label": "Student progress", "url": "/progress/"}],
        }
    if any(k in text for k in ("notice", "event", "exam", "holiday", "calendar")):
        return _notices_and_events(today)
    if _has(text, "bell", "timing", "timings", "break", "lunch", "slot", "slots", "school hours"):
        return _format_bell_schedule()

    target = _day_from_text(text, today)
    if not v or target.weekday() > 5:
        return {
            "reply": f"No classes scheduled for Class {s.room} on {target:%A, %d %b}.",
            "items": [],
            "actions": [{"label": "View timetable", "url": "/table/"}],
        }
    return _format_room_timetable(s.room, target, v)


def _answer_guest(text, today, v):
    room = _room_lookup(text, v)
    if room and v:
        return _format_room_timetable(room, _day_from_text(text, today), v)
    if _has(text, "bell", "timing", "timings", "break", "lunch", "slot", "slots", "school hours"):
        return _format_bell_schedule()
    if any(k in text for k in ("forgot", "reset", "otp", "password")):
        return {
            "reply": "To reset a forgotten password, open Forgot password and enter your verified registered email address. You'll receive a 6-digit OTP code to choose a new password.",
            "items": [],
            "actions": [{"label": "Forgot password", "url": "/accounts/password_reset/"}],
        }
    if any(k in text for k in ("login", "sign in", "teacher", "principal", "student", "account", "parent")):
        return {
            "reply": "Daybook supports separate sign-in accounts for Principal, Teachers/Staff, and eligible Students (Standards 10–12). Parent login is disabled.",
            "items": [
                {"label": "Principal", "value": "Use principal username & password"},
                {"label": "Teacher / Staff", "value": "Use your individual Staff ID username (e.g. T001) & password"},
                {"label": "Student", "value": "Use your admission username & password"},
            ],
            "actions": [{"label": "Go to Sign in", "url": "/accounts/login/"}],
        }
    room = _room_lookup(text, v)
    if room and v:
        return _format_room_timetable(room, _day_from_text(text, today), v)
    if any(k in text for k in ("notice", "event", "holiday", "calendar", "news")):
        return _notices_and_events(today)
    return {
        "reply": "I'm your Daybook Campus Guide! Sign in to unlock personalized Principal, Teacher, or Student queries. Publicly, I can help with bell timings, live class timetables (try 'Class 10A'), notices, and upcoming events.",
        "items": [
            {"label": "Published week", "value": f"Week of {v.monday:%d %b %Y}" if v else "None yet"},
            {"label": "Active classes", "value": str(Room.objects.count())},
        ],
        "actions": [
            {"label": "Sign in", "url": "/accounts/login/"},
            {"label": "Browse timetable", "url": "/table/"},
        ],
    }


def assistant_api(r):
    who = role(r.user)
    title, subtitle = ROLE_TITLES.get(who, ROLE_TITLES[""])
    if r.method == "GET":
        name = r.user.staff.name if who == TEACHER else (r.user.student.name if who == PUPIL else r.user.username if r.user.is_authenticated else "there")
        greeting = (
            f"Hi {name}! Ask me anything about your campus, leave approvals, attendance, fees, or staff schedules."
            if who == ADMIN
            else f"Hi {name}! Ask me about your classes today, free periods, cover duties, leave balance, or homework."
            if who == TEACHER
            else f"Hi {name}! Ask me about your timetable, homework, quizzes, attendance, or marks."
            if who == PUPIL
            else "Hi! I can help you explore bell timings, published class timetables, notices, and login help."
        )
        return JsonResponse(
            {
                "role": who or "Guest",
                "title": title,
                "subtitle": subtitle,
                "greeting": greeting,
                "suggestions": SUGGESTIONS.get(who, SUGGESTIONS[""]),
            }
        )
    if r.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)
    try:
        payload = json.loads(r.body.decode("utf-8"))
        message = str(payload.get("message", "")).strip()[:280]
    except (ValueError, TypeError, AttributeError):
        return JsonResponse({"error": "Invalid JSON"}, status=400)
    if not message:
        return JsonResponse({"error": "Please enter a question."}, status=400)

    text = message.lower()
    today = timezone.localdate()
    v = latest()
    if who == ADMIN:
        data = _answer_principal(text, today, v)
    elif who == TEACHER:
        data = _answer_staff(r.user, text, today, v)
    elif who == PUPIL:
        data = _answer_student(r.user, text, today, v)
    else:
        data = _answer_guest(text, today, v)

    data["role"] = who or "Guest"
    data["title"] = title
    data["suggestions"] = SUGGESTIONS.get(who, SUGGESTIONS[""])
    return JsonResponse(data)


urls = [path("api/assistant/", assistant_api)]
