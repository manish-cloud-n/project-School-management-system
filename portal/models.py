from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db import models as m
from django.utils import timezone


def label(n=100, **kw):
    return m.CharField(max_length=n, **kw)


def num(low=1, high=65535, **kw):
    return m.PositiveIntegerField(
        validators=[MinValueValidator(low), MaxValueValidator(high)], **kw
    )


def fk(model, **kw):
    return m.ForeignKey(model, on_delete=m.PROTECT, **kw)


def account():
    return m.OneToOneField(User, null=True, blank=True, on_delete=m.SET_NULL)


def options(*items):
    return [(i, i) for i in items]


class Named(m.Model):
    name = label(unique=True)

    def __str__(self):
        return self.name

    class Meta:
        abstract = True
        ordering = ["name"]


class School(Named):
    logo = m.ImageField(upload_to="logos/", blank=True)
    casual_days = num(0, 365, default=12)
    sick_days = num(0, 365, default=10)


class Subject(Named):
    morning = m.BooleanField(default=False)


class Standard(m.Model):
    number = num(1, 12, unique=True)

    class Meta:
        ordering = ["number"]

    def __str__(self):
        return str(self.number)


class Section(Named):
    pass


class Staff(m.Model):
    user = account()
    name = label()
    code = label(32, unique=True, verbose_name="staff ID")
    specialisation = label()
    qualification = label()
    phone = label(20)
    email = m.EmailField(unique=True)
    photo = m.ImageField(upload_to="staff/", blank=True)
    first = fk(Subject, related_name="+", verbose_name="Subject 1")
    second = fk(
        Subject, related_name="+", verbose_name="Subject 2", null=True, blank=True
    )
    daily = num(1, 8, default=6)
    weekly = num(1, 48, default=36)

    class Meta:
        ordering = ["name"]
        constraints = [
            m.CheckConstraint(
                condition=~m.Q(first=m.F("second")), name="distinct_subjects"
            )
        ]

    def __str__(self):
        return f"{self.name} ({self.code})"

    def clean(self):
        if self.first_id and self.first_id == self.second_id:
            raise ValidationError("Choose distinct subjects.")
        if (
            self.pk
            and self.assignment_set.exclude(
                subject_id__in=[self.first_id, self.second_id]
            ).exists()
        ):
            raise ValidationError(
                "Reassign existing classes before removing a subject."
            )

    def save(self, *args, **kwargs):
        self.clean()
        super().save(*args, **kwargs)

    def teaches(self, s):
        return s in (self.first_id, self.second_id)


class Room(m.Model):
    standard = fk(Standard)
    section = fk(Section)
    tutor = m.OneToOneField(
        Staff, null=True, blank=True, on_delete=m.SET_NULL, verbose_name="Class teacher"
    )

    class Meta:
        ordering = ["standard", "section"]
        unique_together = ("standard", "section")

    def __str__(self):
        return f"{self.standard}{self.section}"


class Requirement(m.Model):
    standard = fk(Standard)
    subject = fk(Subject)
    periods = num(1, 12)

    class Meta:
        unique_together = ("standard", "subject")

    def __str__(self):
        return f"Std {self.standard} · {self.subject} × {self.periods}"


class Assignment(m.Model):
    room = fk(Room)
    subject = fk(Subject)
    staff = fk(Staff)

    class Meta:
        unique_together = ("room", "subject")

    def clean(self):
        if (
            self.staff_id
            and self.subject_id
            and not self.staff.teaches(self.subject_id)
        ):
            raise ValidationError("Choose one of this teacher’s two subjects.")
        if (
            self.room_id
            and self.subject_id
            and not Requirement.objects.filter(
                standard=self.room.standard, subject=self.subject
            ).exists()
        ):
            raise ValidationError("Set weekly periods for this subject first.")

    def save(self, *a, **kw):
        self.clean()
        super().save(*a, **kw)

    def __str__(self):
        return f"{self.room} · {self.subject} · {self.staff}"


class Slot(m.Model):
    position = num(unique=True)
    period = num(
        1,
        8,
        unique=True,
        blank=True,
        null=True,
        help_text="Leave blank for a break or lunch.",
    )
    title = label(30)
    start = m.TimeField()
    end = m.TimeField()

    class Meta:
        ordering = ["position"]

    def __str__(self):
        return f"{self.title} {self.start:%H:%M}–{self.end:%H:%M}"

    def clean(self):
        if self.start and self.end and self.start >= self.end:
            raise ValidationError("End time must follow start time.")


class Student(m.Model):
    user = account()
    name = label()
    admission = label(32, unique=True)
    room = fk(Room)
    dob = m.DateField(verbose_name="Date of birth")
    gender = label(20)
    parent = label()
    phone = label(20)
    email = m.EmailField(blank=True, help_text="For password recovery")
    address = m.TextField()
    photo = m.ImageField(upload_to="students/", blank=True)
    passed = m.BooleanField(default=False)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} · {self.admission}"

    @property
    def eligible(self):
        return not self.passed and self.room.standard.number in (10, 11, 12)

    def clean(self):
        if self.dob and self.dob >= timezone.localdate():
            raise ValidationError("Enter a birth date in the past.")


class Version(m.Model):
    monday = m.DateField()
    created = m.DateTimeField(auto_now_add=True)
    published = m.DateTimeField(null=True, blank=True)
    live = m.BooleanField(default=False)

    class Meta:
        ordering = ["-pk"]
        constraints = [
            m.UniqueConstraint(
                fields=["monday"], condition=m.Q(live=True), name="one_live_week"
            )
        ]

    def __str__(self):
        return f"#{self.pk} · {self.monday} · " + (
            "Published" if self.live else "Archived" if self.published else "Draft"
        )


class Lesson(m.Model):
    version = m.ForeignKey(Version, on_delete=m.CASCADE)
    room = fk(Room)
    staff = fk(Staff)
    subject = fk(Subject)
    day = num(0, 5)
    period = num(1, 8)
    locked = m.BooleanField(default=False)

    class Meta:
        constraints = [
            m.CheckConstraint(
                condition=m.Q(day__range=(0, 5), period__range=(1, 8)),
                name="valid_lesson_slot",
            )
        ]
        unique_together = (
            ("version", "room", "day", "period"),
            ("version", "staff", "day", "period"),
        )


class Leave(m.Model):
    staff = fk(Staff, blank=True, null=True)
    student = fk(Student, blank=True, null=True)
    start = m.DateField()
    end = m.DateField()
    kind = label(12, choices=options("Casual", "Sick"))
    reason = m.TextField()
    status = label(
        default="Pending", choices=options("Pending", "Approved", "Rejected")
    )
    remarks = m.TextField(blank=True)
    reviewer = label(blank=True)

    class Meta:
        constraints = [
            m.CheckConstraint(
                condition=m.Q(staff__isnull=True, student__isnull=False)
                | m.Q(staff__isnull=False, student__isnull=True),
                name="leave_one_owner",
            ),
            m.CheckConstraint(
                condition=m.Q(end__gte=m.F("start")), name="leave_ordered_dates"
            ),
        ]

    def __str__(self):
        return f"{self.staff or self.student} · {self.start} to {self.end}"


class Roll(m.Model):
    student = fk(Student)
    room = fk(Room)
    date = m.DateField()
    session = label(2, choices=options("AM", "PM"))
    present = m.BooleanField()

    class Meta:
        unique_together = ("student", "date", "session")
        constraints = [
            m.CheckConstraint(
                condition=m.Q(session__in=("AM", "PM")), name="roll_session"
            )
        ]


class Register(m.Model):
    absent_session = label(2, blank=True, choices=options("AM", "PM"))
    staff = fk(Staff)
    date = m.DateField()
    status = label(
        12, choices=options("Present", "Absent", "Late", "Half-day", "Leave")
    )

    class Meta:
        unique_together = ("staff", "date")


class Cover(m.Model):
    lesson = m.ForeignKey(Lesson, on_delete=m.CASCADE)
    date = m.DateField()
    period = num(1, 8)
    staff = fk(Staff)

    class Meta:
        unique_together = (("date", "lesson"), ("date", "period", "staff"))


class Notice(m.Model):
    title = label(180)
    body = m.TextField()
    announcement = m.BooleanField(default=False)
    posted = m.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-posted"]

    def __str__(self):
        return self.title


class Event(m.Model):
    date = m.DateField()
    title = label()
    holiday = m.BooleanField(default=False)

    class Meta:
        ordering = ["date"]

    def __str__(self):
        return f"{self.date} · {self.title}"


class Homework(m.Model):
    room = fk(Room)
    subject = fk(Subject)
    task = m.TextField()
    due = m.DateField()

    class Meta:
        ordering = ["-due"]

    def __str__(self):
        return f"{self.room} · {self.subject} · {self.due}"


class Mark(m.Model):
    student = fk(Student)
    subject = fk(Subject)
    exam = label()
    score = num(0)
    maximum = num(default=100)

    class Meta:
        unique_together = ("student", "subject", "exam")

    def clean(self):
        if self.score and self.maximum and self.score > self.maximum:
            raise ValidationError("Score exceeds maximum.")

    def __str__(self):
        return f"{self.exam} · {self.student} · {self.subject}"


class Exam(m.Model):
    room = fk(Room)
    title = label()
    subject = fk(Subject)
    date = m.DateField()
    period = num(1, 8)
    invigilator = fk(Staff)

    class Meta:
        ordering = ["date", "period"]
        unique_together = (
            ("room", "date", "period"),
            ("invigilator", "date", "period"),
        )

    def __str__(self):
        return f"{self.title} · {self.room} · {self.subject}"


class Audit(m.Model):
    when = m.DateTimeField(auto_now_add=True)
    actor = label(150)
    action = m.TextField()

    class Meta:
        ordering = ["-pk"]


class EmailCode(m.Model):
    user = m.ForeignKey(User, on_delete=m.CASCADE)
    purpose = label(12)
    token = label(64, unique=True)
    digest = label(64)
    email = m.EmailField()
    created = m.DateTimeField(default=timezone.now)
    failures = m.PositiveSmallIntegerField(default=0)

    class Meta:
        unique_together = ("user", "purpose")


class Guardian(m.Model):
    user = m.OneToOneField(User, on_delete=m.CASCADE)
    child = m.OneToOneField(Student, on_delete=m.CASCADE)
    verified = m.EmailField(blank=True)
    alerts = m.BooleanField(default=True)


class AbsenceMail(m.Model):
    roll = m.OneToOneField(Roll, on_delete=m.CASCADE)
    status = label(20, default="Pending")
    updated = m.DateTimeField(auto_now=True)


class Quiz(m.Model):
    room = fk(Room)
    subject = fk(Subject)
    owner = fk(User)
    title = label()
    due = m.DateField()
    closed = m.BooleanField(default=False)


class Question(m.Model):
    quiz = m.ForeignKey(Quiz, on_delete=m.CASCADE)
    prompt = label(350)
    a = label()
    b = label()
    c = label()
    d = label()
    answer = label(1, choices=options("A", "B", "C", "D"))

    def choices(self):
        return zip("ABCD", (self.a, self.b, self.c, self.d))


class Attempt(m.Model):
    quiz = fk(Quiz)
    student = fk(Student)
    answers = m.JSONField()
    score = num(0)
    maximum = num()
    submitted = m.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("quiz", "student")


class Charge(m.Model):
    student = fk(Student)
    title = label()
    due = m.DateField()
    amount = m.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        unique_together = ("student", "title", "due")

    def __str__(self):
        return f"{self.student} · {self.title} · {self.due}"

    @property
    def paid(self):
        return sum(p.amount for p in self.payment_set.all())

    @property
    def balance(self):
        return self.amount - self.paid


class Payment(m.Model):
    charge = fk(Charge)
    amount = m.DecimalField(max_digits=10, decimal_places=2)
    method = label(15, choices=options("Cash", "UPI", "Bank", "Cheque"))
    reference = label(unique=True)
    cashier = fk(User)
    created = m.DateTimeField(auto_now_add=True)


class Profile(m.Model):
    user = m.OneToOneField(User, on_delete=m.CASCADE)
    display = label(60, blank=True)
    picture = m.ImageField(upload_to="avatars/", blank=True)
    seen = m.DateTimeField(null=True)


class Ticket(m.Model):
    owner = m.ForeignKey(User, on_delete=m.SET_NULL, null=True)
    tracking = label(64, unique=True)
    category = label(
        30,
        choices=options("Suggestion", "Complaint", "Staff request", "Timetable change"),
    )
    priority = label(10, choices=options("Normal", "High", "Urgent"))
    body = m.TextField(max_length=3000)
    state = label(
        20,
        choices=options("Open", "In review", "Approved", "Declined", "Resolved"),
        default="Open",
    )
    reply = m.TextField(blank=True, max_length=3000)
    changed = m.DateTimeField(auto_now=True)
    mailed = label(32, blank=True)


class Conversation(m.Model):
    guardian = m.ForeignKey(Guardian, on_delete=m.CASCADE)
    tutor = m.ForeignKey(Staff, on_delete=m.CASCADE)
    from_parent = m.BooleanField()
    body = m.TextField(max_length=2000)
    created = m.DateTimeField(auto_now_add=True)


class Topic(m.Model):
    teacher = m.ForeignKey(Staff, on_delete=m.CASCADE)
    room = fk(Room)
    subject = fk(Subject)
    title = label(200)
    date = m.DateField()
    done = m.BooleanField(default=False)


class Handin(m.Model):
    homework = m.ForeignKey(Homework, on_delete=m.CASCADE)
    student = m.ForeignKey(Student, on_delete=m.CASCADE)
    file = m.FileField(upload_to="handins/%Y/%m/")
    created = m.DateTimeField(auto_now=True)
    feedback = label(250, blank=True)

    class Meta:
        unique_together = ("homework", "student")


class Resource(m.Model):
    homework = m.OneToOneField(Homework, on_delete=m.CASCADE)
    file = m.FileField(upload_to="worksheets/%Y/%m/")


class Evidence(m.Model):
    leave = m.OneToOneField(Leave, on_delete=m.CASCADE)
    file = m.FileField(upload_to="evidence/%Y/%m/")


class LoginActivity(m.Model):
    user = m.ForeignKey(User, on_delete=m.SET_NULL, null=True, blank=True)
    staff = m.ForeignKey(Staff, on_delete=m.SET_NULL, null=True, blank=True)
    username = label(150)
    display_name = label(150, blank=True)
    role = label(24, blank=True)
    method = label(20, default="Password", choices=options("Password", "Google"))
    event = label(12, default="Login", choices=options("Login", "Failed"))
    login_at = m.DateTimeField(default=timezone.now, db_index=True)
    logout_at = m.DateTimeField(null=True, blank=True)
    session_key = label(64, blank=True, db_index=True)
    ip_address = label(64, blank=True)
    user_agent = label(240, blank=True)

    class Meta:
        ordering = ["-login_at", "-pk"]
        indexes = [
            m.Index(fields=["role", "-login_at"]),
            m.Index(fields=["event", "-login_at"]),
        ]

    def __str__(self):
        return f"{self.username} · {self.role or 'Unknown'} · {self.event} · {self.login_at:%Y-%m-%d %H:%M}"

    @property
    def duration_minutes(self):
        if not self.logout_at:
            return None
        return max(0, int((self.logout_at - self.login_at).total_seconds() // 60))


class CoverRequest(m.Model):
    lesson = m.ForeignKey(Lesson, on_delete=m.CASCADE)
    date = m.DateField(db_index=True)
    period = num(1, 8)
    substitute = fk(Staff, related_name="cover_requests")
    requested_by = fk(User, related_name="sent_cover_requests")
    note = label(240, blank=True)
    status = label(
        16, default="Pending", choices=options("Pending", "Accepted", "Declined")
    )
    created_at = m.DateTimeField(default=timezone.now)
    responded_at = m.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at", "-pk"]
        indexes = [m.Index(fields=["substitute", "status", "-date"])]

    def __str__(self):
        return f"{self.date} P{self.period} · {self.lesson.room} → {self.substitute.name} ({self.status})"


class FileUpload(m.Model):
    CATEGORIES = options(
        "Circular",
        "Study Material",
        "Worksheet",
        "Syllabus",
        "Exam Paper",
        "Form",
        "Other",
    )
    title = label(160)
    category = label(24, default="Study Material", choices=CATEGORIES)
    file = m.FileField(upload_to="uploads/%Y/%m/")
    original_name = label(200)
    size_bytes = m.PositiveIntegerField(default=0)
    room = fk(Room, null=True, blank=True)
    subject = fk(Subject, null=True, blank=True)
    uploaded_by = fk(User)
    created_at = m.DateTimeField(default=timezone.now, db_index=True)

    class Meta:
        ordering = ["-created_at", "-pk"]

    def __str__(self):
        return f"{self.title} ({self.category})"

    @property
    def size_label(self):
        if self.size_bytes >= 1024 * 1024:
            return f"{self.size_bytes / (1024 * 1024):.1f} MB"
        return f"{max(1, round(self.size_bytes / 1024))} KB"

    @property
    def is_image(self):
        return self.original_name.lower().endswith((".png", ".jpg", ".jpeg"))
