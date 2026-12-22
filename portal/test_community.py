from django.test import TestCase, override_settings
from django.core.cache import cache
from django.core.management import call_command
from django.core import mail
from django.core.files.uploadedfile import SimpleUploadedFile
from io import BytesIO
from openpyxl import load_workbook
import re, tempfile
from .core import *
from .tools import match


class CommunityTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed", without_schedule=True)
        call_command("family_demo")
        cls.s = Student.objects.get(user__username="student")

    def sign(self, name):
        self.client.force_login(User.objects.get(username=name))

    def test_account(self):
        for name, suffix in [
            ("student", "S"),
            ("parent", "G"),
            ("principal", "P"),
            ("teacher", "T"),
        ]:
            cache.clear()
            self.sign(name)
            self.assertContains(self.client.get("/account/"), "Edit email with OTP")
            self.assertRedirects(
                self.client.post("/account/", dict(display="Demo name")), "/account/"
            )
            old = "Campus!2026" + suffix
            email = name + "@school.test"
            self.client.post("/accounts/email/", dict(email=email, password=old))
            code = re.search(r"\d{6}", mail.outbox[-1].body).group()
            self.assertRedirects(
                self.client.post("/accounts/verify-email/", dict(code=code)),
                "/account/",
            )
            self.client.post("/accounts/password_reset/", dict(email=email))
            self.assertIn("reset your password", mail.outbox[-1].body)
            new = "Forest-Globe!482"
            url = "/accounts/password_change/"
            self.assertContains(
                self.client.post(
                    url, dict(old_password=old, new_password1=old, new_password2=old)
                ),
                "different",
            )
            self.assertRedirects(
                self.client.post(
                    url, dict(old_password=old, new_password1=new, new_password2=new)
                ),
                url + "done/",
            )
            self.assertFalse(EmailCode.objects.filter(user__username=name).exists())
            self.assertEqual(self.client.get("/account/").status_code, 200)
            self.client.logout()
            self.assertFalse(self.client.login(username=name, password=old))
            self.assertTrue(self.client.login(username=email, password=new))

    def test_anon(self):
        self.sign("parent")
        result = self.client.post(
            "/feedback/",
            dict(
                anonymous="on", category="Complaint", priority="Urgent", body="Bus late"
            ),
        )
        t = Ticket.objects.get()
        self.assertIsNone(t.owner_id)
        code = result.context["code"]
        self.sign("principal")
        self.assertContains(self.client.get("/feedback/"), "Bus late")
        self.client.post(
            "/feedback/",
            dict(ticket=t.pk, priority="High", state="Resolved", reply="Done now"),
        )
        self.sign("teacher")
        self.assertNotContains(self.client.get("/feedback/"), "Bus late")
        self.assertContains(
            self.client.post("/feedback/", dict(track=code)), "Done now"
        )

    def test_tickets_mail(self):
        self.sign("student")
        User.objects.filter(username="student").update(email="pupil@school.test")
        self.client.post(
            "/feedback/",
            dict(category="Suggestion", priority="Normal", body="New books"),
        )
        self.sign("principal")
        with self.captureOnCommitCallbacks(execute=True):
            self.client.post(
                "/feedback/",
                dict(
                    ticket=Ticket.objects.get().pk,
                    priority="Normal",
                    state="Resolved",
                    reply="Purchased",
                ),
            )
        self.assertEqual(mail.outbox[-1].to, ["pupil@school.test"])

    def test_messages(self):
        self.sign("parent")
        g = Guardian.objects.get()
        self.client.post("/messages/", dict(link=g.pk, body="Hello tutor"))
        self.sign("teacher")
        self.assertContains(self.client.get("/messages/"), "Hello tutor")
        self.assertGreater(self.client.get("/alerts/?count=1").json()["count"], 0)
        self.client.post("/alerts/")
        self.assertEqual(self.client.get("/alerts/?count=1").json()["count"], 0)
        self.sign("T001")
        self.assertEqual(self.client.get(f"/messages/?link={g.pk}").status_code, 404)

    def test_roles(self):
        for name in ["parent", "principal", "teacher", "student"]:
            self.sign(name)
            for url in ["work", "tools", "identity", "alerts", "feedback", "progress"]:
                self.assertEqual(self.client.get("/" + url + "/").status_code, 200)
            if name != "principal":
                self.assertEqual(self.client.get("/overview/").status_code, 403)
            if name in ["student", "parent"]:
                for url in ["paper", "plans", "teaching"]:
                    self.assertEqual(self.client.get("/" + url + "/").status_code, 403)

    def test_plans(self):
        self.sign("teacher")
        a = Assignment.objects.filter(staff__user__username="teacher").first()
        self.client.post(
            "/plans/",
            dict(
                room=a.room_id,
                subject=a.subject_id,
                date=timezone.localdate(),
                title="Practice",
            ),
        )
        self.client.post("/plans/", dict(toggle=Topic.objects.get().pk))
        self.assertTrue(Topic.objects.get().done)
        self.assertContains(self.client.get("/teaching/"), "Teaching calendar")

    def test_reports(self):
        self.sign("principal")
        res = self.client.get("/overview/?xlsx=1")
        book = load_workbook(BytesIO(b"".join(res.streaming_content)))
        self.assertEqual(book["Staff activity"].max_row, 121)
        self.assertEqual(book["Class attendance"].max_row, 61)
        self.assertContains(
            self.client.post(
                "/paper/", dict(subject=Quiz.objects.first().subject_id, count="2")
            ),
            "15%",
        )
        self.assertEqual(match("How to change password?", ADMIN)[1], "/account/")

    def test_files(self):
        with tempfile.TemporaryDirectory() as td, override_settings(MEDIA_ROOT=td):
            self.sign("student")
            h = Homework.objects.filter(room=self.s.room).first()
            self.client.post(
                "/work/", dict(task=h.pk, file=SimpleUploadedFile("bad.pdf", b"broken"))
            )
            self.assertFalse(Handin.objects.exists())
            self.client.post(
                "/work/",
                dict(task=h.pk, file=SimpleUploadedFile("test.pdf", b"%PDF-1.4 demo")),
            )
            x = Handin.objects.get()
            self.sign("parent")
            self.assertContains(self.client.get("/work/"), "S10A1")
            self.sign("teacher")
            self.assertEqual(
                self.client.get(f"/file/submission/{x.pk}/").status_code, 200
            )
            self.sign("T001")
            self.assertEqual(
                self.client.get(f"/file/submission/{x.pk}/").status_code, 404
            )

    def test_leave_document(self):
        self.sign("student")
        d = timezone.localdate()
        with tempfile.TemporaryDirectory() as td, override_settings(MEDIA_ROOT=td):
            self.client.post(
                "/leave/",
                dict(
                    kind="Sick",
                    reason="Test",
                    start=d,
                    end=d,
                    document=SimpleUploadedFile("proof.pdf", b"%PDF-1.4 demo"),
                ),
            )
            x = Evidence.objects.get()
            self.sign("T001")
            self.assertEqual(
                self.client.get(f"/file/evidence/{x.pk}/").status_code, 404
            )
            self.sign("principal")
            self.assertEqual(
                self.client.get(f"/file/evidence/{x.pk}/").status_code, 200
            )

    def test_balanced_cover(self):
        from .daily import recommend_covers
        from types import SimpleNamespace
        from collections import Counter

        team = {i: Staff(pk=i, daily=6, weekly=30, first_id=1) for i in [1, 2]}
        lessons = [
            SimpleNamespace(
                pk=i,
                subject_id=1,
                cover=None,
                period=1,
                options=[(t,) for t in team.values()],
            )
            for i in [1, 2]
        ]
        day = SimpleNamespace(
            missing=lessons,
            free=lambda *_: team.values(),
            staff=team,
            weekly=Counter(),
            daily=Counter(),
        )
        recommend_covers(day)
        self.assertEqual(len({x.suggested.pk for x in lessons}), 2)
