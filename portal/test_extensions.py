import re
from unittest.mock import patch
from django.core import mail
from django.core.cache import cache
from django.core.management import call_command
from django.test import TestCase
from .core import *
from .learning import groups


class Extensions(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed", without_schedule=True)
        call_command("family_demo")
        cls.s = Student.objects.get(user__username="student")
        cls.g = Guardian.objects.get()
        cls.other = Student.objects.exclude(pk=cls.s.pk).first()
        cls.q = Quiz.objects.get()
        cls.c = Charge.objects.get()

    def sign(self, name):
        self.client.force_login(User.objects.get(username=name))

    def test_family_scope(self):
        self.sign("parent")
        self.assertRedirects(self.client.get("/desk/"), "/family/")
        self.assertContains(self.client.get("/family/"), "Homework")
        for url in [
            "/parents/",
            "/quizzes/",
            "/support/",
            "/data/students/",
            "/attendance/students/",
            "/workload/",
            "/card/1/",
        ]:
            self.assertIn(self.client.get(url).status_code, (403, 404), url)
        self.assertEqual(self.client.post("/fees/", {}).status_code, 403)
        self.assertEqual(self.client.get("/table/").status_code, 200)

    def test_parent_link(self):
        self.sign("principal")
        res = self.client.post(
            "/parents/",
            dict(
                child=self.other.pk,
                username="guardian2",
                password1="Harbour!R96Qx",
                password2="Harbour!R96Qx",
            ),
        )
        self.assertEqual(res.status_code, 302)
        self.assertEqual(Guardian.objects.count(), 2)
        self.client.post("/parents/", {"toggle": self.g.pk})
        self.assertFalse(self.client.login(username="parent", password="Campus!2026G"))

    def test_parent_email(self):
        cache.clear()
        self.sign("parent")
        self.client.post(
            "/accounts/email/",
            dict(email="guardian@school.test", password="Campus!2026G"),
        )
        code = re.search(r"\d{6}", mail.outbox[-1].body).group()
        self.client.post("/accounts/verify-email/", dict(code=code))
        self.g.refresh_from_db()
        self.assertEqual(self.g.verified, "guardian@school.test")
        self.client.logout()
        cache.clear()
        self.client.post("/accounts/password_reset/", {"email": self.g.verified})
        self.assertEqual(len(mail.outbox), 2)

    def mark(self, session="AM"):
        self.sign("teacher")
        d = monday(timezone.localdate())
        data = dict(date=d.isoformat(), session=session, room=self.s.room_id)
        for s in Student.objects.filter(room=self.s.room):
            data[str(s.pk)] = "Absent" if s == self.s else "Present"
        with self.captureOnCommitCallbacks(execute=True):
            response = self.client.post("/attendance/students/", data)
        self.assertEqual(response.status_code, 302)

    def verify(self):
        self.g.verified = "guardian@school.test"
        self.g.user.email = self.g.verified
        self.g.user.save()
        self.g.save()

    def test_alert_once(self):
        self.verify()
        self.mark()
        self.mark()
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, [self.g.verified])
        self.assertEqual(AbsenceMail.objects.get().status, "Sent")
        self.sign("parent")
        self.client.post("/family/", {})
        self.mark("PM")
        self.assertEqual(len(mail.outbox), 1)

    def test_no_unverified_alert(self):
        self.mark()
        self.assertFalse(AbsenceMail.objects.exists())

    def test_failed_alert(self):
        self.verify()
        with patch("portal.family.send_mail", side_effect=OSError()):
            self.mark()
        item = AbsenceMail.objects.get()
        self.assertEqual(item.status, "Failed")
        self.sign("principal")
        with self.captureOnCommitCallbacks(execute=True):
            self.client.post("/parents/", dict(retry=item.pk))
        item.refresh_from_db()
        self.assertEqual(item.status, "Sent")

    def test_quiz(self):
        self.sign("student")
        url = f"/quizzes/{self.q.pk}/"
        self.assertContains(self.client.get(url), "15%")
        self.client.post(url, {})
        self.assertFalse(Attempt.objects.exists())
        data = {f"q{x.pk}": x.answer for x in self.q.question_set.all()}
        self.assertRedirects(self.client.post(url, data), url)
        self.assertEqual(Attempt.objects.get().score, 2)
        self.assertEqual(self.client.post(url, data).status_code, 403)
        self.q.room = self.other.room
        self.q.save()
        self.assertEqual(self.client.get(url).status_code, 404)

    def test_creation(self):
        self.sign("teacher")
        a = Assignment.objects.filter(staff__user__username="teacher").first()
        data = {
            "title": "Practice",
            "subject": a.subject_id,
            "room": a.room_id,
            "due": timezone.localdate().isoformat(),
            "form-TOTAL_FORMS": 1,
            "form-INITIAL_FORMS": 0,
            "form-0-prompt": "Choose A",
            "form-0-answer": "A",
        }
        for k in "abcd":
            data["form-0-" + k] = k
        self.assertEqual(self.client.post("/quizzes/new/", data).status_code, 302)
        self.assertEqual(Question.objects.count(), 3)
        self.assertEqual(self.client.get(f"/quizzes/{self.q.pk}/").status_code, 404)

    def test_payments(self):
        self.sign("principal")
        self.assertEqual(
            self.client.post(
                "/fees/",
                dict(
                    student=self.other.pk,
                    amount="220",
                    title="Transport",
                    due=timezone.localdate().isoformat(),
                ),
            ).status_code,
            302,
        )
        c = Charge.objects.get(student=self.other)
        payload = dict(charge=c.pk, amount="221", method="Cash", reference="ABC0123")
        self.assertContains(self.client.post("/fees/", payload), "outstanding balance")
        payload["amount"] = "120"
        self.assertEqual(self.client.post("/fees/", payload).status_code, 302)
        payload["amount"] = "50"
        self.client.post("/fees/", payload)
        self.assertEqual(c.balance, 100)
        url = f"/receipt/{c.payment_set.get().pk}/"
        self.assertContains(self.client.get(url), "ABC0123")
        for name in ["student", "parent", "teacher"]:
            self.sign(name)
            self.assertEqual(self.client.get(url).status_code, 403)
        self.sign("parent")
        self.assertNotContains(self.client.get("/fees/"), "Transport")

    def test_analytics(self):
        self.sign("teacher")
        self.assertContains(self.client.get("/support/"), "Review assessments")
        self.assertContains(self.client.get("/workload/"), "Teacher workload")
        self.assertEqual(groups([(50, 60)] * 5), {})
        self.assertTrue(groups([(90, 92), (85, 91), (30, 71)])[(30, 71)])
