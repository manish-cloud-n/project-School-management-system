from collections import Counter, defaultdict
from datetime import datetime
from io import BytesIO
from pathlib import Path
from django import forms
from django.db.models import Q
from django.urls import path
from django.views.decorators.cache import never_cache
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from .core import *
from .community import EVERYONE
from .daily import visible, Day
from .family import child, rolls


def attachment(f):
    if not f:
        return
    ext = Path(f.name).suffix.lower()
    if f.size > 5 * 1024**2 or ext not in (".pdf", ".jpg", ".jpeg", ".png"):
        raise ValidationError("Choose a PDF, JPEG or PNG up to 5 MB.")
    head = f.read(8)
    f.seek(0)
    if not head.startswith(
        {
            ".pdf": b"%PDF-",
            ".jpg": b"\xff\xd8\xff",
            ".jpeg": b"\xff\xd8\xff",
            ".png": b"\x89PNG\r\n\x1a\n",
        }[ext]
    ):
        raise ValidationError("File content does not match the extension.")


def tasks(r):
    h = Homework.objects.select_related("subject", "room__standard", "room__section")
    if r.role in (PARENT, PUPIL):
        return h.filter(room=child(r).room)
    if r.role == TEACHER:
        return h.filter(
            Q(room__tutor=r.user.staff)
            | Q(
                room__assignment__staff=r.user.staff,
                room__assignment__subject=m.F("subject"),
            )
        ).distinct()
    return h


@allow(*EVERYONE)
def work(r):
    h = tasks(r)
    if r.method == "POST":
        if r.role == PARENT:
            return HttpResponseForbidden()
        if not r.POST.get("task", "").isdigit():
            raise Http404
        task = get_object_or_404(h, pk=r.POST["task"])
        if "feedback" in r.POST and r.role in TEAM:
            submission = get_object_or_404(
                Handin, homework=task, pk=r.POST.get("submission")
            )
            submission.feedback = r.POST["feedback"].strip()[:250]
            submission.save(update_fields=["feedback"])
        else:
            f = r.FILES.get("file")
            if not f:
                return HttpResponse("Select a file.", status=400)
            try:
                attachment(f)
            except ValidationError as e:
                messages.error(r, e.messages[0])
                return redirect(r.path)
            if r.role == PUPIL:
                if task.due < timezone.localdate():
                    return HttpResponseForbidden("Deadline passed.")
                Handin.objects.update_or_create(
                    homework=task,
                    student=r.user.student,
                    defaults={"file": f, "feedback": ""},
                )
            else:
                Resource.objects.update_or_create(homework=task, defaults={"file": f})
        messages.success(r, "Saved.")
        return redirect(r.path)
    h = list(h.select_related("resource").prefetch_related("handin_set__student"))
    for task in h:
        task.files = [
            x
            for x in task.handin_set.all()
            if r.role in TEAM or x.student_id == child(r).pk
        ]
    return page(r, "Homework files", "work", tasks=h)


@allow(*EVERYONE)
@never_cache
def download(r, kind, pk):
    if kind == "evidence":
        if r.role == PARENT:
            return HttpResponseForbidden()
        obj = get_object_or_404(Evidence, pk=pk, leave__in=visible(r))
    elif kind == "resource":
        obj = get_object_or_404(Resource, pk=pk, homework__in=tasks(r))
    elif kind == "submission":
        obj = get_object_or_404(Handin, pk=pk, homework__in=tasks(r))
        if r.role not in TEAM and obj.student != child(r):
            return HttpResponseForbidden()
    else:
        raise Http404
    try:
        return FileResponse(
            obj.file.open("rb"),
            as_attachment=True,
            content_type="application/octet-stream",
        )
    except FileNotFoundError:
        raise Http404


class PlanForm(forms.ModelForm):
    class Meta:
        model = Topic
        fields = ["room", "subject", "date", "title"]
        widgets = {"date": forms.DateInput(attrs={"type": "date"})}


@allow(*TEAM)
def plans(r):
    form = None
    entries = Topic.objects.select_related(
        "room__standard", "room__section", "teacher", "subject"
    ).order_by("date")
    if r.role == TEACHER:
        t = r.user.staff
        entries = entries.filter(teacher=t)
        if "toggle" in r.POST:
            x = get_object_or_404(entries, pk=r.POST["toggle"])
            x.done = not x.done
            x.save()
            return redirect(r.path)
        form = PlanForm(r.POST or None, initial={"date": timezone.localdate()})
        assigned = Assignment.objects.filter(staff=t)
        form.fields["room"].queryset = Room.objects.filter(
            pk__in=assigned.values("room")
        ).select_related("standard", "section")
        form.fields["subject"].queryset = Subject.objects.filter(
            pk__in=assigned.values("subject")
        )
        if form.is_valid():
            x = form.save(commit=False)
            if assigned.filter(room=x.room, subject=x.subject).exists():
                x.teacher = t
                x.save()
                return redirect(r.path)
            form.add_error("subject", "Choose an assigned subject for this class.")
    data = defaultdict(list)
    for x in entries:
        data[(x.teacher, x.room, x.subject)].append(x)
    summary = [(*key, items, sum(x.done for x in items)) for key, items in data.items()]
    return page(
        r,
        "Lesson plans",
        "plans",
        form=form,
        summary=summary,
        assignments=(
            assigned.select_related("room__standard", "room__section", "subject")
            if form is not None
            else []
        ),
    )


@allow(*EVERYONE)
def identity(r):
    s = child(r) if r.role in (PARENT, PUPIL) else None
    t = r.user.staff if r.role == TEACHER else None
    if r.role == ADMIN:
        if r.GET.get("student", "").isdigit():
            s = get_object_or_404(Student, pk=r.GET["student"], passed=False)
        if r.GET.get("staff", "").isdigit():
            t = get_object_or_404(Staff, pk=r.GET["staff"])
    person = s or t
    return page(
        r,
        "ID cards and hall tickets",
        "identity",
        s=s,
        t=t,
        person=person,
        exams=(
            Exam.objects.filter(
                room=s.room, date__gte=timezone.localdate()
            ).select_related("subject")
            if s
            else []
        ),
        staff=Staff.objects.all() if r.role == ADMIN else [],
        pupils=Student.objects.filter(passed=False) if r.role == ADMIN else [],
    )


@allow(*EVERYONE)
def progress(r):
    students = Student.objects.filter(passed=False)
    if r.role in TEAM:
        key = r.GET.get("student", "")
        s = get_object_or_404(students, pk=key) if key.isdigit() else students.first()
    else:
        s = child(r)
    marks = []
    monthly = defaultdict(list)
    if s:
        for x in Mark.objects.filter(student=s, maximum__gt=0).select_related(
            "subject"
        ):
            marks.append((f"{x.exam} · {x.subject}", round(100 * x.score / x.maximum)))
        for x in Attempt.objects.filter(student=s, maximum__gt=0).select_related(
            "quiz"
        ):
            marks.append((x.quiz.title, round(100 * x.score / x.maximum)))
        for x in rolls().filter(student=s).order_by("date"):
            monthly[x.date.strftime("%Y-%m")].append(x.present)
    trend = [(k, round(100 * sum(v) / len(v))) for k, v in monthly.items()][-12:]
    return page(
        r,
        "Student progress",
        "progress",
        s=s,
        students=students if r.role in TEAM else [],
        marks=marks,
        trend=trend,
        weak=[k for k, n in marks if n < 60],
        low=bool(trend and trend[-1][1] < 75),
    )


@allow(ADMIN)
def report(r):
    try:
        start = datetime.strptime(r.GET.get("month", ""), "%Y-%m").date()
    except ValueError:
        start = timezone.localdate().replace(day=1)

    def during(q, field="date"):
        return q.filter(
            **{field + "__year": start.year, field + "__month": start.month}
        )

    marked = during(rolls())
    counts = Counter(marked.values_list("room_id", "present"))
    attendance = [
        (str(room), counts[room.pk, True], counts[room.pk, False])
        for room in Room.objects.select_related("standard", "section")
    ]
    shifts = Counter(during(Register.objects.all()).values_list("staff_id", "status"))
    cover = Counter(during(Cover.objects.all()).values_list("staff_id", flat=True))
    inv = Counter(during(Exam.objects.all()).values_list("invigilator_id", flat=True))
    topics = Counter(
        during(Topic.objects.filter(done=True)).values_list("teacher_id", flat=True)
    )
    lessons = Counter()
    for week, day, tid in Lesson.objects.filter(
        version__live=True,
        version__monday__range=(start - timedelta(days=6), start + timedelta(days=30)),
    ).values_list("version__monday", "day", "staff_id"):
        if (week + timedelta(days=day)).replace(day=1) == start:
            lessons[tid] += 1
    staff = [
        (
            str(t),
            shifts[t.pk, "Present"],
            shifts[t.pk, "Absent"],
            shifts[t.pk, "Leave"],
            shifts[t.pk, "Late"],
            shifts[t.pk, "Half-day"],
            lessons[t.pk],
            cover[t.pk],
            inv[t.pk],
            topics[t.pk],
        )
        for t in Staff.objects.all()
    ]
    fees = [
        (str(c.student), c.title, c.amount, c.paid, c.balance)
        for c in during(
            Charge.objects.select_related("student").prefetch_related("payment_set"),
            "due",
        )
    ]
    payments = [
        (
            p.pk,
            str(p.charge.student),
            timezone.localtime(p.created).date().isoformat(),
            p.amount,
        )
        for p in during(Payment.objects.select_related("charge__student"), "created")
    ]
    sheets = [
        (
            "Class attendance",
            ["Class", "Present sessions", "Absent sessions"],
            attendance,
        ),
        (
            "Staff activity",
            [
                "Staff",
                "Present",
                "Absent",
                "Leave",
                "Late",
                "Half day",
                "Scheduled",
                "Covers",
                "Exam duties",
                "Topics done",
            ],
            staff,
        ),
        ("Fees due", ["Student", "Item", "Amount", "Paid to date", "Balance"], fees),
        ("Receipts", ["Receipt", "Student", "Date", "Amount"], payments),
    ]
    if r.GET.get("xlsx"):
        book = Workbook()
        book.remove(book.active)
        for name, head, rows in sheets:
            ws = book.create_sheet(name)
            ws.append(head)
            for row in rows:
                ws.append(row)
                for c in ws[ws.max_row]:
                    if c.data_type == "f":
                        c.data_type = "s"
            for c in ws[1]:
                c.fill = PatternFill("solid", fgColor="09584B")
                c.font = Font(color="FFFFFF", bold=True)
                ws.column_dimensions[c.column_letter].width = (
                    30 if c.column <= 2 else 20
                )
            ws.freeze_panes = "B2"
            ws.auto_filter.ref = ws.dimensions
        buf = BytesIO()
        book.save(buf)
        buf.seek(0)
        return FileResponse(
            buf, as_attachment=True, filename=f"Daybook-{start:%Y-%m}.xlsx"
        )
    today = timezone.localdate()
    day = Day(today)
    return page(
        r,
        "School overview",
        "overview",
        month=start.strftime("%Y-%m"),
        sheets=sheets,
        fees=sum(c.balance for c in Charge.objects.prefetch_related("payment_set")),
        present=rolls().filter(date=today, present=True).count(),
        total=rolls().filter(date=today).count(),
        available=(
            len(
                day.free(
                    int(r.GET.get("period", "1"))
                    if r.GET.get("period", "1") in list("12345678")
                    else 1
                )
            )
            if day.version and not day.closed
            else None
        ),
        requests=Ticket.objects.filter(state__in=["Open", "In review"]).count(),
        pending=Leave.objects.filter(status="Pending").count(),
        drafts=Version.objects.filter(published=None)[:8],
        periods=range(1, 9),
    )


urls = [
    path("work/", work),
    path("file/<str:kind>/<int:pk>/", download),
    path("plans/", plans),
    path("identity/", identity),
    path("progress/", progress),
    path("overview/", report),
]
