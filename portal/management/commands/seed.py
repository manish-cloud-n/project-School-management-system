from django.core.management.base import BaseCommand, CommandError
from portal.core import *
from ortools.sat.python import cp_model
from functools import lru_cache


@lru_cache
def distribute(counts):
    # Partition a standard's subject loads across ten teachers. Each teaches two subjects.
    model = cp_model.CpModel()
    teachers = range(10)
    subjects = range(len(counts))
    loads = {}
    for i in teachers:
        used = []
        for j in subjects:
            n = loads[i, j] = model.new_int_var(0, 3, "n")
            flag = model.new_bool_var("used")
            model.add(n >= flag)
            model.add(n <= 3 * flag)
            used.append(flag)
        model.add(sum(used) == 2)
        load = sum(loads[i, j] * counts[j] for j in subjects)
        model.add(load <= 32)
        model.add(load >= 16)
    for j in subjects:
        model.add(sum(loads[i, j] for i in teachers) == 5)
    solver = cp_model.CpSolver()
    solver.parameters.num_search_workers = 1
    if solver.solve(model) not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        raise CommandError("Cannot distribute subjects")
    return [[solver.value(loads[i, j]) for j in subjects] for i in teachers]


class Command(BaseCommand):
    help = "Create a fictional school in an empty database"

    def add_arguments(self, p):
        p.add_argument("--without-schedule", action="store_true")

    @transaction.atomic
    def handle(self, *args, **options):
        if School.objects.exists() or User.objects.exists():
            raise CommandError("Demo seed needs an empty database.")
        School.objects.create(name="Green Field School, Dehradun")
        User.objects.create_superuser(
            "principal", "principal@example.org", "Campus!2026P"
        )
        sections = [Section.objects.create(name=s) for s in "ABCDE"]
        subjects = [
            Subject.objects.create(name=s, morning=s in ("Maths", "Science"))
            for s in (
                "Tamil",
                "English",
                "Maths",
                "Science",
                "PT/Activity",
                "Social",
                "GK",
            )
        ]
        times = "08:30 09:20 10:10 10:25 11:15 11:55 12:30 13:10 13:50 14:25 14:30 15:30".split()
        for i, p in enumerate([1, 2, None, 3, 4, 5, None, 6, 7, None, 8]):
            Slot.objects.create(
                position=i + 1,
                period=p,
                start=times[i],
                end=times[i + 1],
                title=f"Period {p}" if p else "Lunch" if i == 6 else "Morning break" if i == 2 else "Afternoon break",
            )
        from TeacherAccess.apply import demo_names
        names = demo_names()
        for g, last in enumerate(
            "Raman Kumar Nair Roy Devi Mani Balan Krishnan Das Raj Iyer Joseph".split(),
            1,
        ):
            std = Standard.objects.create(number=g)
            rooms = [Room.objects.create(standard=std, section=s) for s in sections]
            curriculum = (
                subjects[:5]
                if g <= 5
                else subjects[:4] + subjects[5 : 7 if g <= 10 else 6]
            )
            counts = (
                (11, 11, 11, 9, 6)
                if g <= 5
                else (8, 8, 10, 10, 8, 4) if g <= 10 else (8, 8, 12, 12, 8)
            )
            for sub, n in zip(curriculum, counts):
                Requirement.objects.create(standard=std, subject=sub, periods=n)
            indices = list(range(len(counts)))
            for i, loads in enumerate(distribute(counts)):
                a, b = [s for s, n in zip(curriculum, loads) if n]
                k = (g - 1) * 10 + i + 1
                teacher = Staff.objects.create(
                    code=f"T{k:03}",
                    name=names[f"T{k:03}"],
                    first=a,
                    second=b,
                    specialisation=a.name,
                    qualification="B.Ed.",
                    phone=f"000000{k:04}",
                    email=f"t{k}@example.org",
                )
                if k == 91:
                    teacher.user = User.objects.create_user(
                        "teacher", teacher.email, "Campus!2026T"
                    )
                    teacher.save()
                if i < 5:
                    rooms[i].tutor = teacher
                    rooms[i].save()
                for j, n in enumerate(loads):
                    for _ in range(n):
                        Assignment.objects.create(
                            room=rooms[indices[j] % 5],
                            subject=curriculum[j],
                            staff=teacher,
                        )
                        indices[j] += 1
            for j, room in enumerate(rooms):
                for i, first in enumerate(("Asha", "Varun", "Meena")):
                    code = f"S{room}{i+1}"
                    student = Student.objects.create(
                        name=f"{first} {last}",
                        room=room,
                        admission=code,
                        dob=date(timezone.localdate().year - 5 - g, 4, i + 1),
                        parent=f"R. {last}",
                        gender="Male" if i == 1 else "Female",
                        phone="0000000000",
                        address="School Road",
                        email=f"{code}@example.org",
                    )
                    if code == "S10A1":
                        student.user = User.objects.create_user(
                            "student", student.email, "Campus!2026S"
                        )
                        student.save()
                        Mark.objects.create(
                            student=student,
                            subject=subjects[2],
                            exam="Unit test",
                            score=43,
                            maximum=50,
                        )
                Homework.objects.create(
                    room=room,
                    subject=subjects[2],
                    task="Complete exercise 3 and show your working.",
                    due=timezone.localdate() + timedelta(days=3),
                )
        Notice.objects.create(
            title="Science fair registration is open",
            body="Bring your project outline to the science lab by Friday. Teams of up to three are welcome.",
            announcement=True,
        )
        Notice.objects.create(
            title="Library hours",
            body="The library is open until 4 pm on weekdays. Please bring your library card.",
        )
        Event.objects.create(
            date=timezone.localdate() + timedelta(days=5),
            title="Inter-house sports meet",
        )
        from TeacherAccess.apply import provision
        provision()
        if not options["without_schedule"]:
            from portal.engine import generate, publish

            v = generate(monday(timezone.localdate()))
            publish(v)
            self.seed_daily(v)
            from django.core.management import call_command
            call_command("family_demo")
        self.stdout.write("Created 60 classes, 120 teachers with logins and 180 students.")

    def seed_daily(self, v):
        from portal.daily import Day
        from portal.engine import Plan

        today = timezone.localdate()
        d = min(v.monday + timedelta(days=5), today)
        learners = list(Student.objects.select_related("room").all())
        learner = Student.objects.get(user__username="student")
        teacher = Staff.objects.get(user__username="teacher")
        records = []
        for offset in range(7):
            day = d - timedelta(days=offset)
            if day.weekday() == 6:
                continue
            for session in ("AM", "PM"):
                if not offset and session == "PM":
                    continue
                for s in learners:
                    present = (s.pk + offset * 3 + int(session == "PM")) % 17 != 0
                    if s.admission == "S10A3" and offset < 3:
                        present = False
                    records.append(
                        Roll(
                            student=s,
                            room=s.room,
                            date=day,
                            session=session,
                            present=present,
                        )
                    )
        Roll.objects.bulk_create(records)
        # Prefer an absence with a possible cover duty for the demo teacher.
        roster = Day(d)
        candidate = next(
            (
                x
                for x in roster.lessons
                if x.staff_id != teacher.pk and teacher in roster.free(x.period)
            ),
            None,
        )
        if not candidate:
            candidate = next(x for x in roster.lessons if x.staff_id != teacher.pk)
        Register.objects.bulk_create(
            [
                Register(
                    date=d,
                    staff=t,
                    status="Absent" if t.pk == candidate.staff_id else "Present",
                )
                for t in Staff.objects.all()
            ]
        )
        if teacher in Day(d).free(candidate.period):
            Cover.objects.create(
                lesson=candidate, staff=teacher, date=d, period=candidate.period
            )
        for who, reason, day in [
            ({"staff": teacher}, "Family function", v.monday + timedelta(days=7)),
            (
                {"student": learner},
                "District sports competition",
                v.monday + timedelta(days=8),
            ),
        ]:
            Leave.objects.create(
                **who, kind="Casual", reason=reason, start=day, end=day
            )
        exam_day = v.monday + timedelta(days=5)
        invigilators = Day(exam_day).free(3)
        if invigilators:
            Exam.objects.create(
                room=learner.room,
                invigilator=invigilators[0],
                date=exam_day,
                period=3,
                title="Unit test",
                subject=Subject.objects.get(name="Science"),
            )
        Plan(v.monday).check(v.lesson_set.all())
        Audit.objects.create(
            actor="Demo setup",
            action=f"Created example registers and published timetable {v.pk}",
        )
