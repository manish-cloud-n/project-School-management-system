from datetime import timedelta
from io import BytesIO
from tempfile import TemporaryDirectory
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.forms.models import model_to_dict
from django.test import TestCase, Client
from django.db import IntegrityError, transaction
from PIL import Image
from .core import monday
from .models import *


class DemoCase(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed", without_schedule=True, verbosity=0)
        cls.pupil = Student.objects.get(user__username="student")
        cls.teacher = Staff.objects.get(user__username="teacher")
        cls.week = monday(timezone.localdate())

    def login(self, name):
        self.client.force_login(User.objects.get(username=name))


class Phase1(DemoCase):
    def test_private_images(self):
        with TemporaryDirectory() as directory, self.settings(MEDIA_ROOT=directory):
            buf = BytesIO()
            Image.new("RGB", (20, 14), "#567789").save(buf, "PNG")
            for obj in (self.pupil, self.teacher):
                obj.photo = SimpleUploadedFile(
                    "school.png", buf.getvalue(), content_type="image/png"
                )
                obj.save()
            for identity, student_status, staff_status in [
                (None, 403, 403),
                ("student", 403, 403),
                ("teacher", 200, 403),
                ("principal", 200, 200),
            ]:
                if identity:
                    self.login(identity)
                for kind, pk, status in [
                    ("students", self.pupil.pk, student_status),
                    ("staff", self.teacher.pk, staff_status),
                ]:
                    res = self.client.get(f"/photo/{kind}/{pk}/")
                    self.assertEqual(res.status_code, status)
                    if status == 200:
                        self.assertIn("no-store", res["Cache-Control"])
                        self.assertEqual(
                            Image.open(BytesIO(res.content)).size, (20, 14)
                        )
            self.assertEqual(
                self.client.get("/private_uploads/students/school.png").status_code, 404
            )

    def test_ineligible_login_and_existing_session(self):
        self.login("student")
        pupil = self.pupil
        pupil.room = Room.objects.filter(standard__number=9).first()
        pupil.save()
        self.assertEqual(self.client.get("/desk/").status_code, 302)
        self.assertFalse(self.client.login(username="student", password="Campus!2026S"))

    def test_csrf_and_ownership(self):
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.teacher.user)
        self.assertEqual(
            client.post("/promote/", dict(room=self.pupil.room_id)).status_code, 403
        )
        self.login("student")
        self.assertEqual(
            self.client.post("/data/students/new/", dict(name="Forged")).status_code,
            403,
        )
        self.assertEqual(self.client.post("/backup/").status_code, 403)
        self.assertEqual(
            self.client.get(
                f"/card/{Student.objects.exclude(pk=self.pupil.pk).first().pk}/"
            ).status_code,
            403,
        )
        self.assertEqual(self.client.post("/studio/").status_code, 403)
        self.assertEqual(self.client.get("/data/audit/").status_code, 403)
        self.assertFalse(Student.objects.filter(name="Forged").exists())

    def test_leave_owner_constraint(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            Leave.objects.create(
                staff=self.teacher,
                student=self.pupil,
                kind="Sick",
                start=self.week,
                end=self.week,
                reason="Invalid",
            )


class Phase2(DemoCase):
    def test_reject_third_subject_and_invalid_qualification(self):
        self.login("principal")
        t = self.teacher
        third = Subject.objects.exclude(pk__in=(t.first_id, t.second_id)).first()
        a = Assignment.objects.filter(staff=t).first()
        response = self.client.post(
            f"/data/assignments/{a.pk}/",
            dict(staff=t.pk, room=a.room_id, subject=third.pk),
        )
        self.assertContains(response, "teacher’s two subjects")
        data = model_to_dict(t, exclude=["user", "photo", "id"])
        url = f"/data/staff/{t.pk}/"
        self.assertEqual(
            self.client.post(url, {**data, "third": third.pk}).status_code, 400
        )
        self.assertContains(
            self.client.post(url, {**data, "first": third.pk}),
            "Reassign existing classes",
        )
        t.refresh_from_db()
        self.assertTrue(t.teaches(a.subject_id))
        t.first = third
        with self.assertRaises(ValidationError):
            t.save()

    def test_class_allocation(self):
        t = self.teacher
        path = f"/allocate/{t.pk}/"
        self.login("teacher")
        self.assertEqual(self.client.post(path).status_code, 403)
        self.login("principal")
        self.assertEqual(self.client.get(path).status_code, 200)
        self.assertEqual(
            self.client.post(path, {"allocation": ["999-999"]}).status_code, 400
        )
        assignments = list(t.assignment_set.all())
        keys = [f"{a.subject_id}-{a.room_id}" for a in assignments]
        t.assignment_set.all().delete()
        self.assertEqual(self.client.post(path, {"allocation": keys}).status_code, 302)
        self.assertEqual(t.assignment_set.count(), len(keys))

    def test_staff_crud(self):
        self.login("principal")
        data = model_to_dict(self.teacher, exclude=["user", "photo", "id"])
        data.update(name="New Teacher", email="new@example.org", code="TT001")
        self.assertEqual(self.client.post("/data/staff/new/", data).status_code, 302)
        created = Staff.objects.get(code="TT001")
        path = f"/data/staff/{created.pk}/"
        data.update(name="Updated Teacher")
        self.assertEqual(self.client.post(path, data).status_code, 302)
        self.assertContains(self.client.get("/data/staff/?q=TT001"), "Updated Teacher")
        self.assertEqual(self.client.post(path, dict(delete="1")).status_code, 302)
        self.assertFalse(Staff.objects.filter(pk=created.pk).exists())


class Phase3(DemoCase):
    def test_exam_and_leave_in_full_schedule(self):
        from .engine import generate, Plan, publish, Conflict
        from collections import Counter

        t = self.teacher
        s = self.pupil
        Exam.objects.create(
            invigilator=t,
            room=s.room,
            period=2,
            date=self.week,
            title="Test",
            subject=t.first,
        )
        alt = Staff.objects.get(code="T092")
        Leave.objects.create(
            staff=alt,
            kind="Sick",
            start=self.week,
            end=self.week,
            reason="Sick",
            status="Approved",
        )
        version = generate(self.week)
        lessons = list(version.lesson_set.all())
        self.assertEqual(len(lessons), 2880)
        self.assertFalse(
            any(x.staff_id == t.pk and x.day == 0 and x.period == 2 for x in lessons)
        )
        self.assertFalse(any(x.staff_id == alt.pk and x.day == 0 for x in lessons))
        daily = Counter((x.staff_id, x.day) for x in lessons)
        self.assertLessEqual(daily[t.pk, 0] + 1, t.daily)
        self.assertLessEqual(sum(x.staff_id == t.pk for x in lessons) + 1, t.weekly)
        Plan(self.week).check(lessons)
        publish(version)
        Leave.objects.create(
            staff=t,
            kind="Sick",
            start=self.week,
            end=self.week,
            reason="Invalid overlap",
            status="Approved",
        )
        with self.assertRaisesRegex(Conflict, "Reassign exam duty"):
            generate(self.week)
        self.assertEqual(Version.objects.get(live=True), version)

    def test_slot_and_publication_constraints(self):
        v = Version.objects.create(
            monday=self.week, live=True, published=timezone.now()
        )
        a = Assignment.objects.first()
        b = Assignment.objects.exclude(staff=a.staff).exclude(room=a.room).first()
        data = dict(
            version=v, room=a.room, staff=a.staff, subject=a.subject, day=0, period=1
        )
        Lesson.objects.create(**data)
        for fields in (
            dict(staff=b.staff),
            dict(room=b.room),
            dict(period=9),
            dict(day=6),
        ):
            with self.assertRaises(IntegrityError), transaction.atomic():
                Lesson.objects.create(**{**data, **fields})
        with self.assertRaises(IntegrityError), transaction.atomic():
            Version.objects.create(
                monday=self.week, live=True, published=timezone.now()
            )

    def test_lock_above_target_and_unavailable_teacher(self):
        from .engine import Plan

        a = Assignment.objects.first()
        v = Version.objects.create(monday=self.week)
        for d in [0, 1]:
            Lesson.objects.create(
                version=v,
                room=a.room,
                staff=a.staff,
                subject=a.subject,
                day=d,
                period=1,
                locked=True,
            )
        Requirement.objects.filter(standard=a.room.standard, subject=a.subject).update(
            periods=1
        )
        self.assertIn("locked periods", " ".join(Plan(self.week, v).errors))


class Phase4(DemoCase):
    def test_public_header_and_private_versions(self):
        from .timetable import latest

        v = Version.objects.create(
            monday=self.week, live=True, published=timezone.now()
        )
        draft = Version.objects.create(monday=self.week)
        t = self.teacher
        Lesson.objects.create(
            version=v, staff=t, subject=t.first, room=self.pupil.room, day=0, period=1
        )
        self.assertEqual(latest(), v)
        anon = self.client.get(
            f"/?lookup=1&standard={self.pupil.room.standard_id}&section={self.pupil.room.section_id}"
        )
        self.assertContains(anon, t.name)
        self.assertNotContains(anon, t.email)
        self.assertNotContains(anon, t.phone)
        self.assertNotContains(anon, self.pupil.admission)
        self.assertEqual(
            self.client.get(f"/table/{draft.pk}/?export=pdf").status_code, 404
        )
        self.login("student")
        self.assertContains(self.client.get("/"), "View my timetable")
        self.assertEqual(
            self.client.get("/table/?mode=master&export=xlsx").status_code, 403
        )
        self.assertEqual(
            self.client.post(f"/table/{v.pk}/action/", {"op": "copy"}).status_code, 403
        )
        self.login("teacher")
        self.assertEqual(
            self.client.post(f"/table/{v.pk}/action/", {"op": "copy"}).status_code, 302
        )
        copied = Version.objects.first()
        self.assertFalse(copied.live)
        self.assertIsNone(copied.published)
        self.assertEqual(copied.lesson_set.count(), 1)
        self.client.post(
            f"/table/{v.pk}/action/", {"op": "lock", "a": v.lesson_set.first().pk}
        )
        self.assertFalse(v.lesson_set.first().locked)
        self.client.post(f"/table/{copied.pk}/action/", {"op": "publish"})
        self.assertEqual(latest(), v)


class Phase5(DemoCase):
    def test_half_day_and_substitution_recheck(self):
        from .daily import Day

        t = self.teacher
        d = self.week
        v = Version.objects.create(monday=d, live=True, published=timezone.now())
        rows = [
            Lesson.objects.create(
                version=v,
                room=self.pupil.room,
                staff=t,
                subject=t.first,
                period=p,
                day=0,
            )
            for p in [1, 8]
        ]
        self.login("principal")
        register = {str(s.pk): "Present" for s in Staff.objects.all()}
        register[str(t.pk)] = "Half-day"
        register[f"half_{t.pk}"] = "AM"
        self.client.post("/attendance/staff/", dict(register, date=d))
        day = Day(d)
        self.assertEqual([x.pk for x in day.missing], [rows[0].pk])
        self.assertNotIn(t, day.free(4))
        self.assertIn(t, day.free(6))
        sub = next(s for s in day.free(1) if not s.teaches(t.first_id))
        sub.weekly = 1
        sub.save()
        self.login("teacher")
        self.client.post("/cover/", dict(lesson=rows[0].pk, teacher=sub.pk, date=d))
        self.assertEqual(Cover.objects.get().staff, sub)
        self.assertNotIn(sub, Day(d).free(2))
        self.assertContains(self.client.get(f"/cover/?date={d}"), "Supervision only")
        self.assertFalse(Staff.objects.get(pk=sub.pk).teaches(t.first_id))
        self.login("principal")
        register[str(sub.pk)] = "Absent"
        self.client.post("/attendance/staff/", dict(register, date=d))
        self.assertFalse(Cover.objects.exists())
        self.client.post("/cover/", dict(lesson=rows[0].pk, teacher=sub.pk, date=d))
        self.assertFalse(Cover.objects.exists())

    def test_wrong_tutor_and_rejection(self):
        other = Student.objects.filter(room__standard__number=11).first()
        x = Leave.objects.create(
            student=other, start=self.week, end=self.week, kind="Casual", reason="Test"
        )
        self.login("teacher")
        self.assertEqual(
            self.client.post("/leave/", dict(id=x.pk, decision="Approved")).status_code,
            403,
        )
        self.login("principal")
        self.client.post(
            "/leave/", dict(id=x.pk, decision="Rejected", remarks="Check dates")
        )
        x.refresh_from_db()
        self.assertEqual((x.status, x.remarks), ("Rejected", "Check dates"))

    def test_invigilation_reserves_capacity(self):
        from .daily import Day

        t = self.teacher
        t.daily = 1
        t.save()
        d = self.week
        v = Version.objects.create(monday=d, live=True, published=timezone.now())
        Exam.objects.create(
            room=self.pupil.room,
            invigilator=t,
            period=1,
            date=d,
            title="Exam",
            subject=t.first,
        )
        self.assertNotIn(t, Day(d).free(2))
        self.login("teacher")
        res = self.client.post(
            "/data/exams/new/",
            dict(
                room=self.pupil.room_id,
                invigilator=t.pk,
                period=3,
                date=d,
                title="Exam 2",
                subject=t.second_id,
            ),
        )
        self.assertContains(res, "daily or weekly limit")
        self.assertEqual(Exam.objects.count(), 1)


class Phase6(TestCase):
    def test_installation_and_dashboards(self):
        from portal.engine import Plan
        from portal.daily import Day

        call_command("seed")
        v = Version.objects.get(live=True)
        self.assertEqual(v.lesson_set.count(), 2880)
        Plan(v.monday).check(v.lesson_set.all())
        self.assertEqual(Room.objects.exclude(tutor=None).count(), 60)
        self.assertEqual(Student.objects.count(), 180)
        self.assertEqual(Staff.objects.count(), 120)
        self.assertEqual(Register.objects.count(), 120)
        self.assertEqual(Leave.objects.filter(status="Pending").count(), 2)
        self.assertEqual(Exam.objects.count(), 1)
        self.assertGreater(len(Day(Register.objects.first().date).missing), 0)
        for name, expected in [
            ("principal", "registers"),
            ("teacher", "Mark attendance"),
            ("student", "Upcoming homework"),
        ]:
            self.client.force_login(User.objects.get(username=name))
            response = self.client.get("/desk/")
            self.assertContains(response, expected)
            self.assertEqual(self.client.get("/table/").status_code, 200)
            self.assertEqual(self.client.get("/leave/").status_code, 200)
            self.assertEqual(self.client.get("/attendance/students/").status_code, 200)
            if name == "student":
                self.assertNotContains(response, "Family function")
                self.assertNotContains(response, "Review substitutions")
        # Replacing a live week with scheduled cover requires an explicit review.
        self.client.force_login(User.objects.get(username="principal"))
        self.client.post(f"/table/{v.pk}/action/", {"op": "copy"})
        draft = Version.objects.first()
        path = f"/table/{draft.pk}/"
        if not Cover.objects.exists():
            day = Day(Register.objects.first().date)
            x = day.missing[0]
            Cover.objects.create(
                lesson=x, date=day.date, period=x.period, staff=day.free(x.period)[0]
            )
        self.assertContains(self.client.get(path), "Clear these duties")
        self.client.post(path + "action/", {"op": "publish"})
        self.assertEqual(Version.objects.get(live=True), v)
        confirmed = ",".join(
            map(str, Cover.objects.order_by("pk").values_list("pk", flat=True))
        )
        self.client.post(path + "action/", {"op": "publish", "reset_covers": confirmed})
        self.assertEqual(Version.objects.get(live=True), draft)
        self.assertFalse(Cover.objects.exists())
