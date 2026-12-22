from django.test import TestCase, override_settings
from django.core import mail
from .core import *


class IdentityTests(TestCase):
    def test_signin_and_reset(self):
        u = User.objects.create_superuser(
            "principal", "admin@example.org", "South!Hill29"
        )
        self.assertNotEqual(u.password, "South!Hill29")
        self.assertEqual(self.client.get("/desk/").status_code, 302)
        self.assertEqual(
            self.client.post(
                "/accounts/login/", dict(username=u.username, password="South!Hill29")
            ).status_code,
            302,
        )
        self.assertEqual(self.client.get("/desk/").status_code, 200)
        self.client.logout()
        self.client.post("/accounts/password_reset/", dict(email=u.email))
        self.assertEqual(len(mail.outbox), 1)
        import re

        code = re.search(r"[0-9]{6}", mail.outbox[0].body).group()
        response = self.client.post(
            "/accounts/code/",
            {
                "code": code,
                "new_password1": "Spring!Trail995",
                "new_password2": "Spring!Trail995",
            },
        )
        self.assertEqual(response.status_code, 302)
        self.assertTrue(
            self.client.login(username="principal", password="Spring!Trail995")
        )
        self.client.force_login(User.objects.create_user("unknown"))
        self.assertRedirects(self.client.get("/desk/"), "/accounts/login/")


from django.core.management import call_command


class SchoolTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed", without_schedule=True, verbosity=0)

    def login(self, name="principal"):
        self.client.force_login(User.objects.get(username=name))

    def test_school(self):
        self.login()
        from .records import CAT

        for k in CAT:
            self.assertEqual(self.client.get(f"/data/{k}/").status_code, 200)
            if k not in ("school", "audit", "exams"):
                self.assertEqual(self.client.get(f"/data/{k}/new/").status_code, 200)
        self.assertEqual(Room.objects.count(), 60)
        for t in Staff.objects.all():
            self.assertEqual(
                set(t.assignment_set.values_list("subject_id", flat=True)),
                {t.first_id, t.second_id},
            )
        a = Assignment.objects.first()
        a.subject = Subject.objects.exclude(
            pk__in=[a.staff.first_id, a.staff.second_id]
        ).first()
        with self.assertRaises(ValidationError):
            a.save()
        self.login("teacher")
        self.assertEqual(self.client.get("/data/staff/").status_code, 403)
        self.assertEqual(
            self.client.get(
                f"/access/students/{Student.objects.filter(room__standard__number=1).first().pk}/"
            ).status_code,
            403,
        )
        self.login("student")
        self.assertEqual(self.client.get("/data/students/").status_code, 403)

    def test_timetable(self):
        from .engine import generate, Plan, Conflict, modify, publish
        from collections import Counter

        week = monday(timezone.localdate())
        teacher = next(
            t
            for t in Staff.objects.all()
            if sum(
                Requirement.objects.get(
                    standard=a.room.standard, subject=a.subject
                ).periods
                for a in t.assignment_set.all()
            )
            <= 30
            and all(
                Requirement.objects.get(
                    standard=a.room.standard, subject=a.subject
                ).periods
                <= 10
                for a in t.assignment_set.all()
            )
        )
        Leave.objects.create(
            staff=teacher,
            status="Approved",
            start=week,
            end=week,
            kind="Sick",
            reason="Test",
        )
        v = generate(week)
        rows = list(v.lesson_set.select_related("staff", "room"))
        self.assertEqual(len(rows), 2880)
        for attr in ("room_id", "staff_id"):
            self.assertEqual(
                len({(getattr(x, attr), x.day, x.period) for x in rows}), 2880
            )
        self.assertTrue(
            all(x.period in range(1, 9) and x.day in range(6) for x in rows)
        )
        self.assertFalse(any(x.staff_id == teacher.pk and x.day == 0 for x in rows))
        self.assertLessEqual(
            max(Counter((x.room_id, x.subject_id, x.day) for x in rows).values()), 2
        )
        day = Counter((x.staff_id, x.day) for x in rows)
        weekload = Counter(x.staff_id for x in rows)
        targets = {
            (x.standard_id, x.subject_id): x.periods for x in Requirement.objects.all()
        }
        counts = Counter((x.room_id, x.subject_id) for x in rows)
        allocations = {
            (a.room_id, a.subject_id): a.staff_id for a in Assignment.objects.all()
        }
        for x in rows:
            self.assertEqual(allocations[x.room_id, x.subject_id], x.staff_id)
            self.assertEqual(
                counts[x.room_id, x.subject_id],
                targets[x.room.standard_id, x.subject_id],
            )
            self.assertLessEqual(day[x.staff_id, x.day], x.staff.daily)
            self.assertLessEqual(weekload[x.staff_id], x.staff.weekly)
            self.assertTrue(x.staff.teaches(x.subject_id))
        # A valid same-class swap and a conflicting swap must both be checked on the server.
        sample = [x for x in rows if x.room_id == rows[0].room_id]
        occupied = {(x.staff_id, x.day, x.period): x.room_id for x in rows}
        pair = next(
            (a, b)
            for a in sample
            for b in sample
            if a != b
            and occupied.get((a.staff_id, b.day, b.period)) not in (None, a.room_id)
        )
        with self.assertRaises(Conflict):
            modify(v.pk, pair[0].pk, pair[1].pk)
        self.login("teacher")
        res = self.client.post(
            f"/table/{v.pk}/action/", dict(op="check", a=pair[0].pk, b=pair[1].pk)
        )
        self.assertFalse(res.json()["ok"])
        for i, a in enumerate(sample):
            ok = False
            for b in sample[i + 1 :]:
                if a.subject_id == b.subject_id or a.day != b.day:
                    continue
                try:
                    modify(v.pk, a.pk, b.pk)
                except Conflict:
                    continue
                ok = True
                break
            if ok:
                break
        self.assertTrue(ok)
        Plan(week).check(v.lesson_set.all())
        self.assertEqual(self.client.get("/studio/").status_code, 200)
        self.assertEqual(self.client.get(f"/table/{v.pk}/").status_code, 200)
        self.client.logout()
        self.assertEqual(self.client.get(f"/table/{v.pk}/").status_code, 404)
        a = v.lesson_set.first()
        modify(v.pk, a.pk)
        with self.assertRaises(Conflict):
            modify(v.pk, a.pk, rows[1].pk)
        copy = generate(week, v)
        self.assertTrue(
            copy.lesson_set.filter(
                room=a.room,
                day=a.day,
                period=a.period,
                subject=a.subject,
                staff=a.staff,
                locked=True,
            ).exists()
        )
        publish(v)
        publish(copy)
        publish(v)
        self.assertEqual(Version.objects.get(live=True), v)
        self.assertEqual(self.client.get("/table/").status_code, 200)
        teacher.weekly = 1
        teacher.save()
        self.assertTrue(Plan(week).errors)
        with self.assertRaises(Conflict):
            generate(week)
        Assignment.objects.first().delete()
        self.assertIn("qualified teacher", " ".join(Plan(week).errors))
        self.assertEqual(Version.objects.count(), 2)

    def test_exports(self):
        from .engine import generate, publish

        v = generate(monday(timezone.localdate()))
        publish(v)
        from io import BytesIO
        from openpyxl import load_workbook
        from docx import Document

        for mode in ["class", "teacher", "master"]:
            if mode == "master":
                self.assertEqual(
                    self.client.get("/table/?mode=master").status_code, 403
                )
                self.login()
            for fmt in ("pdf", "xlsx", "docx"):
                res = self.client.get(f"/table/?mode={mode}&export={fmt}")
                buf = b"".join(res.streaming_content)
                expected = 60 if mode == "master" else 1
                if fmt == "pdf":
                    from pypdf import PdfReader

                    pdf = PdfReader(BytesIO(buf))
                    self.assertEqual(len(pdf.pages), expected)
                    for sheet in pdf.pages:
                        text = sheet.extract_text()
                        self.assertIn("Monday", text)
                        self.assertIn("Saturday", text)
                        self.assertNotIn("@example.org", text)
                        self.assertNotIn("Asha Raman", text)
                if fmt == "xlsx":
                    self.assertEqual(
                        len(load_workbook(BytesIO(buf), read_only=True).sheetnames),
                        expected,
                    )
                if fmt == "docx":
                    self.assertEqual(len(Document(BytesIO(buf)).tables), expected)
        self.client.logout()
        for url in ("/?lookup=1&q=Priya", "/table/?mode=teacher"):
            res = self.client.get(url)
            self.assertNotContains(res, "@example.org")
            self.assertNotContains(res, "0000000")
            self.assertNotContains(res, "Asha Raman")

    def test_daily(self):
        from .daily import Day, balance

        d = monday(timezone.localdate())
        t = Staff.objects.get(user__username="teacher")
        s = Student.objects.get(user__username="student")
        self.login("student")
        self.assertEqual(self.client.post("/attendance/students/").status_code, 403)
        self.assertEqual(self.client.get("/attendance/staff/").status_code, 403)
        data = dict(start=d, end=d, kind="Sick", reason="Fever")
        self.assertEqual(self.client.post("/leave/", data).status_code, 302)
        self.login("teacher")
        self.assertEqual(self.client.post("/attendance/staff/").status_code, 403)
        self.assertContains(self.client.get("/leave/"), "Fever")
        self.client.post(
            "/leave/", dict(id=Leave.objects.get().pk, decision="Approved")
        )
        self.assertEqual(Leave.objects.get().status, "Approved")
        self.client.post("/leave/", data)
        req = Leave.objects.get(staff=t)
        dec = dict(id=req.pk, decision="Approved")
        self.assertEqual(self.client.post("/leave/", dec).status_code, 403)
        record = {
            str(x.pk): "Absent" if x == s else "Present"
            for x in Student.objects.filter(room=s.room)
        }
        for session in ("AM", "PM"):
            self.assertEqual(
                self.client.post(
                    "/attendance/students/",
                    dict(record, date=d, session=session, room=s.room_id),
                ).status_code,
                302,
            )
        self.assertEqual(Roll.objects.count(), 6)
        self.login()
        self.assertEqual(self.client.post("/attendance/students/").status_code, 403)
        self.assertContains(
            self.client.get(f"/attendance/students/?room={s.room_id}&low=1"), "0.0%"
        )
        self.client.post("/leave/", dec)
        self.assertEqual(balance(t, d.year)["Sick"], 9)
        self.assertEqual(self.client.get("/attendance/staff/").status_code, 200)
        register = {
            str(x.pk): "Leave" if x == t else "Present" for x in Staff.objects.all()
        }
        self.client.post("/attendance/staff/", dict(register, date=d))
        self.assertEqual(Register.objects.count(), 120)
        v = Version.objects.create(monday=d, live=True, published=timezone.now())
        x = Lesson.objects.create(
            version=v, room=s.room, staff=t, subject=t.first, period=1, day=0
        )
        self.assertContains(self.client.get(f"/cover/?date={d}"), "Uncovered")
        day = Day(d)
        sub = day.free(1, x.subject_id)[0]
        self.assertTrue(sub.teaches(x.subject_id))
        self.client.post("/cover/", dict(date=d, lesson=x.pk, teacher=sub.pk))
        self.assertEqual(Cover.objects.get().staff, sub)
        self.assertNotIn(sub, Day(d).free(1))
        self.assertIn(sub, Day(d + timedelta(days=1)).free(1))

    def test_login_import_promotion(self):
        from io import BytesIO
        from openpyxl import load_workbook
        from django.core.files.uploadedfile import SimpleUploadedFile

        self.login("teacher")
        book = load_workbook(
            BytesIO(b"".join(self.client.get("/import/?template=1").streaming_content))
        )
        sheet = book.active
        sheet.append(
            [
                "A Student",
                "A8",
                9,
                "A",
                "2012-09-03",
                "F",
                "Parent",
                "0123456789",
                "Address",
                "pupil@example.org",
            ]
        )
        sheet.append(
            [
                "Missing",
                "A8",
                9,
                "Z",
                "invalid",
                "F",
                "Parent",
                "0123456789",
                "Address",
                "",
            ]
        )

        def upload():
            out = BytesIO()
            book.save(out)
            return self.client.post(
                "/import/",
                {"file": SimpleUploadedFile("students.xlsx", out.getvalue())},
            )

        self.assertContains(upload(), "Row 3")
        self.assertFalse(Student.objects.filter(admission="A8").exists())
        sheet.delete_rows(3)
        self.assertEqual(upload().status_code, 302)
        s = Student.objects.get(admission="A8")
        path = f"/access/students/{s.pk}/"
        self.assertEqual(self.client.get(path).status_code, 403)
        self.client.post("/promote/", dict(room=s.room_id))
        s.refresh_from_db()
        self.assertEqual(s.room.standard.number, 10)
        account = dict(username="testpupil", password="Bright!Frost790")
        self.assertEqual(self.client.post(path, account).status_code, 302)
        self.assertTrue(self.client.login(**account))
        self.assertEqual(self.client.get("/desk/").status_code, 200)
        self.assertEqual(
            self.client.get(
                f"/card/{Student.objects.exclude(pk=s.pk).first().pk}/"
            ).status_code,
            403,
        )
        self.assertContains(self.client.get(f"/card/{s.pk}/"), "A Student")
        self.login("teacher")
        for _ in range(3):
            self.client.post("/promote/", dict(room=s.room_id))
            s.refresh_from_db()
        self.assertTrue(s.passed)
        self.assertFalse(self.client.login(**account))

    def test_more_views(self):
        self.login()
        for url in [
            "/setup/",
            "/workload/",
            "/data/exams/new/",
            f"/data/staff/{Staff.objects.first().pk}/",
            "/accounts/password_change/",
            f"/access/staff/{Staff.objects.first().pk}/",
        ]:
            self.assertEqual(self.client.get(url).status_code, 200)
        t = Staff.objects.first()
        d = monday(timezone.localdate())
        payload = dict(
            title="Term 1",
            period=2,
            date=d,
            room=Room.objects.first().pk,
            subject=t.first_id,
            invigilator=t.pk,
        )
        self.assertEqual(self.client.post("/data/exams/new/", payload).status_code, 302)
        payload["room"] = Room.objects.last().pk
        self.assertEqual(self.client.post("/data/exams/new/", payload).status_code, 200)
        self.assertEqual(Exam.objects.count(), 1)
        self.login("teacher")
        self.assertEqual(self.client.post("/backup/").status_code, 403)
        self.assertEqual(self.client.get("/desk/").status_code, 200)
        self.assertEqual(self.client.get("/attendance/students/").status_code, 200)
        self.login("student")
        for url in [
            "/desk/",
            "/data/exams/",
            "/attendance/students/",
            "/data/marks/",
            "/data/homework/",
            "/leave/",
        ]:
            self.assertEqual(self.client.get(url).status_code, 200)
        for url in [
            "/setup/",
            "/studio/",
            "/cover/",
            "/data/marks/new/",
            f"/photo/students/{Student.objects.first().pk}/",
        ]:
            self.assertEqual(self.client.get(url).status_code, 403)


from django.test import TransactionTestCase


class BackupTests(TransactionTestCase):
    def test_backup(self):
        from django.db import connection

        admin = User.objects.create_superuser("office")
        self.client.force_login(admin)
        res = self.client.post("/backup/")
        content = b"".join(res.streaming_content)
        if connection.vendor == "sqlite":
            self.assertTrue(content.startswith(b"SQLite format 3"))
        else:
            self.assertIn(b"office", content)
