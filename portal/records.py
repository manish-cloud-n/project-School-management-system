from django import forms
from django.forms import modelform_factory
from django.contrib.auth.password_validation import validate_password
from django.db.models.deletion import ProtectedError
from django.core.paginator import Paginator
from django.urls import path
from openpyxl import Workbook, load_workbook
from .core import *
from io import BytesIO

CAT = {
    "school": (School, "School profile", "name casual_days sick_days"),
    "standards": (Standard, "Standards", "number"),
    "sections": (Section, "Sections", "name"),
    "subjects": (Subject, "Subjects", "name morning"),
    "rooms": (Room, "Classes", "standard section tutor"),
    "periods": (Requirement, "Weekly targets", "standard subject periods"),
    "slots": (Slot, "School timings", "position title period start end"),
    "assignments": (Assignment, "Teaching assignments", "room subject staff"),
    "staff": (
        Staff,
        "Staff directory",
        "code name specialisation first second qualification daily weekly user",
    ),
    "students": (Student, "Students", "admission name room parent phone passed user"),
    "notices": (Notice, "Notice board", "title body announcement"),
    "calendar": (Event, "School calendar", "date title holiday"),
    "homework": (Homework, "Homework", "room subject task due"),
    "marks": (Mark, "Marks", "student exam subject score maximum"),
    "exams": (Exam, "Exam timetable", "date period title room subject invigilator"),
    "audit": (Audit, "Activity log", "when actor action"),
}
SHARED = ("students", "notices", "homework", "marks", "exams", "calendar")


def editor(r, k):
    return k != "audit" and (r.role == ADMIN or (r.role == TEACHER and k in SHARED))


def choices():
    return Room.objects.select_related("standard", "section")


def makeform(model):
    class Base(forms.ModelForm):
        def __init__(self, *args, **kw):
            super().__init__(*args, **kw)
            for n, f in self.fields.items():
                if isinstance(f, forms.DateField):
                    f.widget = forms.DateInput(
                        format="%Y-%m-%d", attrs={"type": "date"}
                    )
                if isinstance(f, forms.TimeField):
                    f.widget = forms.TimeInput(format="%H:%M", attrs={"type": "time"})
                if n == "room":
                    f.queryset = choices()
                if n == "staff" and model == Assignment:
                    f.queryset = Staff.objects.select_related("first", "second")
                    f.label_from_instance = (
                        lambda t: f"{t} · {t.first} / {t.second or '—'}"
                    )
                if n == "student":
                    f.queryset = Student.objects.filter(passed=False)
                if isinstance(f, forms.ImageField):
                    f.widget = forms.FileInput()

            if model in (Staff, Student) and self.instance.pk and self.instance.user_id:
                self.fields["email"].disabled = True
                self.fields["email"].help_text = (
                    "Linked account. The account holder can change this using My account → Edit email with OTP."
                )

        def clean(self):
            data = super().clean()
            for v in data.values():
                if v and hasattr(v, "size") and v.size > 4 * 1024**2:
                    raise ValidationError("Maximum image size is 4 MB.")
            if model in (Staff, Student) and data.get("email"):
                conflicts = User.objects.filter(email__iexact=data["email"]).exclude(
                    pk=self.instance.user_id
                )
                if conflicts.exists():
                    self.add_error(
                        "email",
                        "Use a different address. An account already has this recovery email.",
                    )
            if model == Exam and all(
                data.get(i) for i in ("date", "period", "room", "invigilator")
            ):
                from .daily import exam_check

                exam_check(data, self.instance.pk)
            return data

    return modelform_factory(model, form=Base, exclude=["user", "passed"])


@allow(ADMIN)
def setup(r):
    return page(r, "School setup", "setup", items=list(CAT.items())[:8])


@allow(*ALL)
def listing(r, k):
    if k not in CAT:
        raise Http404
    model, title, cols = CAT[k]
    edit = editor(r, k)
    if (
        r.role != ADMIN
        and not edit
        and k not in ("calendar", "homework", "marks", "exams", "notices")
    ):
        return HttpResponseForbidden()
    qs = model.objects.all().select_related()
    if not qs.ordered:
        qs = qs.order_by("pk")
    if model in (Room, Assignment, Homework, Exam, Student):
        qs = (
            qs.select_related("standard", "section", "tutor")
            if model == Room
            else qs.select_related(
                "room__standard",
                "room__section",
                *(
                    ["user"]
                    if model == Student
                    else ["subject", "staff"] if model == Assignment else ["subject"]
                ),
            )
        )
    if r.role == PUPIL:
        s = r.user.student
        if model == Mark:
            qs = qs.filter(student=s)
        if model in (Homework, Exam):
            qs = qs.filter(room=s.room)
    room = r.GET.get("room", "")
    if room.isdecimal():
        if model in (Assignment, Homework, Exam, Student):
            qs = qs.filter(room_id=room)
        if model == Mark:
            qs = qs.filter(student__room_id=room)
    q = r.GET.get("q", "").strip().lower()
    rows = []
    cols = cols.split()
    for x in qs:
        vals = [getattr(x, n) for n in cols]
        if (
            q
            and q
            not in " ".join(
                map(str, [x, *vals, getattr(x, "specialisation", "")])
            ).lower()
        ):
            continue
        rows.append((x, vals))
    params = r.GET.copy()
    params.pop("page", None)
    return page(
        r,
        title,
        "list",
        k=k,
        edit=edit,
        cols=[
            {
                "first": "Subject 1",
                "second": "Subject 2",
                "room": "Class",
                "code": "Staff ID",
                "user": "Login",
                "passed": "Passed out",
            }.get(key, key.replace("_", " "))
            for key in cols
        ],
        rows=Paginator(rows, 50).get_page(r.GET.get("page")),
        params=params.urlencode(),
        rooms=(
            choices()
            if r.role != PUPIL and model in (Student, Mark, Assignment, Homework, Exam)
            else []
        ),
        room=room,
        q=q,
    )


@allow(*TEAM)
@transaction.atomic
def change(r, k, pk=0):
    if k not in CAT or not editor(r, k):
        return HttpResponseForbidden()
    model, title, _ = CAT[k]
    if r.method == "POST":
        School.objects.select_for_update().first()
        if model in (Staff, Assignment):
            unexpected = (
                set(r.POST)
                - set(makeform(model).base_fields)
                - {"csrfmiddlewaretoken", "delete"}
            )
            if unexpected or any(
                len(r.POST.getlist(field)) > 1
                for field in ("first", "second", "subject", "staff")
            ):
                return HttpResponse(
                    "Provide only the allowed subject fields, once each.", status=400
                )
    obj = get_object_or_404(model, pk=pk) if pk else None
    if model == Event:
        from .calendar_service import save_event, Conflict

        if r.role != ADMIN and ((obj and obj.holiday) or "holiday" in r.POST):
            return HttpResponseForbidden("Only the principal can change holidays.")
        form = makeform(Event)(r.POST if r.method == "POST" else None, instance=obj)
        if r.role != ADMIN:
            form.fields.pop("holiday", None)
        elif r.GET.get("holiday") and not pk:
            form.initial["holiday"] = True
        delete = bool(pk and "delete" in r.POST)
        if delete or form.is_valid():
            try:
                save_event(r, obj if delete else form.save(commit=False), delete)
                return redirect("/data/calendar/")
            except Conflict as exc:
                form.add_error(None, "No changes saved. " + str(exc))
        return page(r, "School calendar", "form", form=form, k=k, delete=pk)
    if model == School and not pk and School.objects.exists():
        return redirect("/data/school/")
    if obj and r.method == "POST" and "delete" in r.POST:
        if model == School:
            return HttpResponseForbidden()
        try:
            with transaction.atomic():
                ident = str(obj)
                u = getattr(obj, "user", None)
                obj.delete()
                if u:
                    u.delete()
                log(r, f"Deleted {k} · {ident}")
        except ProtectedError:
            messages.error(
                r,
                "Referenced by other records. Reassign or retain it for historical reports.",
            )
        return redirect(f"/data/{k}/")
    form = makeform(model)(
        r.POST if r.method == "POST" else None, r.FILES or None, instance=obj
    )
    if form.is_valid():
        x = form.save()
        if getattr(x, "user", None):
            if model == Student:
                x.user.is_active = x.eligible
                x.user.save(update_fields=["is_active"])
        if model in (Room, Standard):
            for s in Student.objects.exclude(user=None).select_related(
                "room__standard", "user"
            ):
                if not s.eligible:
                    User.objects.filter(pk=s.user_id).update(is_active=False)
        log(
            r,
            ("Updated" if pk else "Added")
            + f" {k} · {x} · "
            + ", ".join(form.changed_data),
        )
        messages.success(r, "Changes saved.")
        return redirect(f"/data/{k}/")
    return page(
        r,
        ("Edit " if pk else "Add to ") + title,
        "form",
        form=form,
        obj=obj,
        k=k,
        delete=pk and model != School,
    )


class LoginForm(forms.Form):
    username = forms.RegexField(r"^[\w.@+-]+$", max_length=150)
    password = forms.CharField(
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"}),
        strip=False,
        label="Set new password",
    )


@allow(*TEAM)
@transaction.atomic
def credentials(r, k, pk):
    if k != "students" and (k != "staff" or r.role != ADMIN):
        return HttpResponseForbidden()
    x = get_object_or_404(CAT[k][0], pk=pk)
    if k == "students" and not x.eligible:
        return HttpResponseForbidden(
            "Only active students in Standards 10–12 may sign in."
        )
    form = LoginForm(
        r.POST or None,
        initial={
            "username": (
                x.user.username
                if x.user
                else getattr(x, "admission", getattr(x, "code", ""))
            )
        },
    )
    if form.is_valid():
        name = form.cleaned_data["username"]
        pw = form.cleaned_data["password"]
        user = x.user or User()
        user.username = name
        user.email = x.email
        user.is_active = True
        try:
            user.full_clean(exclude=["password"])
            validate_password(pw, user)
        except ValidationError as e:
            form.add_error(None, ValidationError(e.messages))
        else:
            user.set_password(pw)
            user.save()
            x.user = user
            x.save()
            log(r, f"Set login for {x}")
            return redirect(f"/data/{k}/")
    return page(r, f"Login for {x}", "form", form=form)


@allow(*TEAM)
@require_POST
@transaction.atomic
def promote(r):
    source = get_object_or_404(Room, pk=r.POST.get("room") or 0)
    qs = Student.objects.select_for_update().filter(room=source, passed=False)
    target = None
    if source.standard.number < 12:
        target = Room.objects.filter(
            standard__number=source.standard.number + 1, section=source.section
        ).first()
        if not target:
            messages.error(r, "Create the next class with this section first.")
            return redirect("/data/students/")
    n = 0
    for student in qs:
        if target:
            student.room = target
        else:
            student.passed = True
            if student.user_id:
                User.objects.filter(pk=student.user_id).update(is_active=False)
        student.save()
        n += 1
    msg = f"{n} students · {source} → {target or 'Passed out'}"
    log(r, msg)
    messages.success(r, msg)
    return redirect("/data/students/")


HEAD = "name admission standard section dob gender parent phone address email".split()


@allow(*TEAM)
def upload(r):
    if "template" in r.GET:
        w = Workbook()
        w.active.append(HEAD)
        for c in w.active[1]:
            w.active.column_dimensions[c.column_letter].width = 22
        out = BytesIO()
        w.save(out)
        out.seek(0)
        return FileResponse(out, as_attachment=True, filename="students.xlsx")
    errors = []
    if r.method == "POST":
        try:
            file = r.FILES["file"]
            if file.size > 5_000_000:
                raise ValueError("Maximum 5 MB.")
            ws = load_workbook(file, read_only=True, data_only=True).active
            rows = iter(ws.values)
            if list(next(rows)) != HEAD:
                raise ValueError("Use the original template headers.")
            seen = set()
            valid = []
            for i, row in enumerate(rows, 2):
                if i > 2001:
                    raise ValueError("Limit each batch to 2,000 rows.")
                if not any(row):
                    continue
                d = {
                    k: str(v if v is not None else "").strip()
                    for k, v in zip(HEAD, row)
                }
                d["dob"] = d["dob"].split(" ")[0]
                room = Room.objects.filter(
                    standard__number=(
                        int(d["standard"]) if d["standard"].isdigit() else 0
                    ),
                    section__name=d["section"],
                ).first()
                if not room:
                    errors.append(
                        f"Row {i} · unknown class {d['standard']}{d['section']}. Check the standard and section."
                    )
                d["room"] = room.pk if room else ""
                form = makeform(Student)(d)
                if d["admission"] in seen:
                    errors.append(f"Row {i} · duplicate admission number")
                seen.add(d["admission"])
                if form.is_valid():
                    valid.append(form.instance)
                else:
                    errors.extend(
                        f"Row {i} · {key} · {', '.join(v)}"
                        for key, v in form.errors.items()
                    )
            if not valid and not errors:
                errors.append("No student rows found.")
            if not errors:
                with transaction.atomic():
                    Student.objects.bulk_create(valid)
                    log(r, f"Imported {len(valid)} students")
                messages.success(r, f"Imported {len(valid)} students.")
                return redirect("/data/students/")
        except ValueError as e:
            errors.append(str(e))
        except Exception:
            errors.append(
                "Could not read the workbook. Check file type, column values and admission numbers."
            )
    return page(r, "Import students", "upload", errors=errors)


def photo(r, k, pk):
    if k == "school":
        field = get_object_or_404(School, pk=pk).logo
    elif k in ("staff", "students") and (
        role(r.user) == ADMIN or k == "students" and role(r.user) == TEACHER
    ):
        field = get_object_or_404(CAT[k][0], pk=pk).photo
    else:
        return HttpResponseForbidden()
    if not field:
        raise Http404
    from PIL import Image

    out = BytesIO()
    im = Image.open(field)
    im.thumbnail((640, 640))
    im.convert("RGB").save(out, "JPEG")
    response = HttpResponse(out.getvalue(), content_type="image/jpeg")
    if k != "school":
        response["Cache-Control"] = "private, no-store"
    return response


urls = [
    path("setup/", setup),
    path("data/<str:k>/", listing),
    path("data/<str:k>/new/", change),
    path("data/<str:k>/<int:pk>/", change),
    path("access/<str:k>/<int:pk>/", credentials),
    path("photo/<str:k>/<int:pk>/", photo),
    path("import/", upload),
    path("promote/", promote),
]


@allow(ADMIN)
@transaction.atomic
def allocate(r, pk):
    """Change the selected class assignments as a single operation."""
    if r.method == "POST":
        School.objects.select_for_update().first()
    teacher = get_object_or_404(Staff, pk=pk)
    targets = {
        (x.standard_id, x.subject_id): x.periods for x in Requirement.objects.all()
    }
    existing = {
        (a.room_id, a.subject_id): a for a in Assignment.objects.select_related("staff")
    }
    subjects = [teacher.first] + ([teacher.second] if teacher.second else [])
    blocks = []
    allowed = {}
    current = 0
    for subject in subjects:
        options = []
        for room in choices():
            hours = targets.get((room.standard_id, subject.pk))
            if not hours:
                continue
            assignment = existing.get((room.pk, subject.pk))
            previous = assignment.staff if assignment else None
            key = f"{subject.pk}-{room.pk}"
            if previous == teacher:
                current += hours
            allowed[key] = (room, subject, previous, hours)
            options.append(
                (key, room, previous, hours, assignment.pk if assignment else None)
            )
        blocks.append((subject, options))
    if r.method == "POST":
        keys = set(r.POST.getlist("allocation"))
        if not keys or not keys.issubset(allowed):
            return HttpResponse(
                "Select classes only within this teacher’s two subjects.", status=400
            )
        changes = [allowed[key] for key in keys if allowed[key][2] != teacher]
        load = current + sum(row[3] for row in changes)
        if any(row[2] for row in changes) and not r.POST.get("transfer"):
            messages.error(
                r, "Confirm the transfer to replace a teacher in an occupied class."
            )
        elif load > min(teacher.daily * 6, teacher.weekly):
            messages.error(
                r,
                f"These classes require {load} weekly periods. Choose fewer classes or review the teacher’s limits.",
            )
        else:
            for room, subject, previous, hours in changes:
                Assignment.objects.update_or_create(
                    room=room, subject=subject, defaults={"staff": teacher}
                )
                log(r, f"{room} · {subject} · {previous or 'Unassigned'} → {teacher}")
            messages.success(
                r,
                f"Saved {len(changes)} changes. Check all classes before publishing another timetable.",
            )
            return redirect(f"/allocate/{pk}/")
    return page(
        r,
        f"Classes for {teacher.name}",
        "allocate",
        teacher=teacher,
        current=current,
        blocks=blocks,
    )


urls.append(path("allocate/<int:pk>/", allocate))


@allow(ADMIN)
def staff_logins(r):
    import csv
    from django.http import HttpResponse

    q = r.GET.get("q", "").strip()
    qs = Staff.objects.select_related("user", "first", "second").order_by("code")
    if q:
        qs = qs.filter(
            m.Q(name__icontains=q)
            | m.Q(code__icontains=q)
            | m.Q(email__icontains=q)
            | m.Q(user__username__icontains=q)
        )
    if r.GET.get("export") == "csv":
        resp = HttpResponse(content_type="text/csv")
        resp["Content-Disposition"] = 'attachment; filename="teacher_usernames.csv"'
        writer = csv.writer(resp)
        writer.writerow(["Staff ID", "Name", "Subject 1", "Subject 2", "Email", "Username", "Active"])
        for t in qs:
            writer.writerow([
                t.code,
                t.name,
                t.first.name if t.first else "",
                t.second.name if t.second else "",
                t.email,
                t.user.username if t.user else "",
                "Yes" if (t.user and t.user.is_active) else "No",
            ])
        return resp
    if r.method == "POST":
        action = r.POST.get("action")
        if action == "reset_one" and r.POST.get("staff_id", "").isdigit():
            t = get_object_or_404(Staff, pk=int(r.POST["staff_id"]))
            num = t.code.lstrip("Tt")
            username = (r.POST.get("username") or (t.user.username if t.user else t.code)).strip()
            raw_pw = r.POST.get("password", "").strip() or (f"Faculty!{num}" if t.code != "T091" else "Campus!2026T")
            user = t.user or User()
            user.username = username
            user.email = t.email
            user.is_active = True
            try:
                user.full_clean(exclude=["password"])
                validate_password(raw_pw, user)
            except ValidationError as exc:
                messages.error(r, f"{t.name}: " + " ".join(exc.messages))
            else:
                user.set_password(raw_pw)
                user.save()
                t.user = user
                t.save(update_fields=["user"])
                log(r, f"Updated teacher login for {t.code} ({username})")
                messages.success(r, f"Saved login for {t.name} ({t.code}) — username: {username}, password: {raw_pw}")
            return redirect(r.get_full_path())
    rows = list(qs)
    active_count = sum(1 for t in rows if t.user and t.user.is_active)
    return page(
        r,
        "Teacher logins & passwords",
        "staff_logins",
        rows=rows,
        q=q,
        active_count=active_count,
        total_count=len(rows),
    )


urls.append(path("staff-logins/", staff_logins))
