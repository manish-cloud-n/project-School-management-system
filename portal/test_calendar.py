from django.test import TestCase
from django.core.management import call_command
from .core import *
from .engine import Plan, Conflict
from .daily import Day
from .timetable import latest


class CalendarTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed")
        cls.old = latest()
        cls.sat = cls.old.monday + timedelta(days=5)
        cls.data = dict(date=cls.sat, title="Saturday closure", holiday="on")
        cls.path = "/data/calendar/new/"

    def login_as(self, user):
        self.client.force_login(User.objects.get(username=user))

    def test_saturday(self):
        self.login_as("principal")
        old = self.old
        locked = old.lesson_set.filter(day=0).first()
        locked.locked = True
        locked.save()
        response = self.client.post(self.path, self.data)
        self.assertEqual(response.status_code, 302, response.content[:1000])
        v = latest()
        self.assertNotEqual(v.pk, old.pk)
        self.assertEqual(v.lesson_set.count(), 2400)
        self.assertFalse(v.lesson_set.filter(day=5).exists())
        self.assertTrue(
            v.lesson_set.filter(
                day=0,
                room=locked.room,
                period=locked.period,
                subject=locked.subject,
                locked=True,
            ).exists()
        )
        self.assertFalse(Exam.objects.filter(date=self.sat).exists())
        self.assertTrue(Day(self.sat).closed)
        Plan(v.monday, old).check(v.lesson_set.all())
        for mode in ("class", "teacher", "master"):
            self.assertContains(self.client.get("/table/?mode=" + mode), "Holiday")
        from openpyxl import load_workbook
        from io import BytesIO

        book = load_workbook(
            BytesIO(b"".join(self.client.get("/table/?export=xlsx").streaming_content))
        )
        self.assertTrue(any("Holiday" in row for row in book.active.values))
        self.client.post(f"/table/{old.pk}/action/", {"op": "publish"})
        self.assertEqual(latest(), v)
        event = Event.objects.get(holiday=True)
        self.login_as("teacher")
        path = f"/data/calendar/{event.pk}/"
        self.assertEqual(self.client.post(path, {"delete": 1}).status_code, 403)
        self.login_as("principal")
        self.client.post(path, {"delete": 1})
        self.assertEqual(latest().lesson_set.count(), 2880)
        Plan(v.monday).check(latest().lesson_set.all())

    def test_rollback_and_permissions(self):
        self.login_as("teacher")
        self.assertEqual(self.client.post(self.path, self.data).status_code, 403)
        self.login_as("principal")
        Staff.objects.all().update(weekly=1)
        self.assertContains(self.client.post(self.path, self.data), "No changes saved")
        self.assertFalse(Event.objects.filter(holiday=True).exists())
        self.assertEqual(latest(), self.old)

    def test_weekday_generation(self):
        from .engine import generate

        week = self.old.monday + timedelta(days=14)
        self.login_as("principal")
        self.client.post(self.path, dict(self.data, date=week + timedelta(days=2)))
        self.assertFalse(Version.objects.filter(monday=week).exists())
        v = generate(week)
        Plan(week).check(v.lesson_set.all())
        self.assertEqual(v.lesson_set.count(), 2400)
        self.assertFalse(v.lesson_set.filter(day=2).exists())

    def test_midweek(self):
        for i in (2, 4, 1, 5, 3, 0):
            Event.objects.create(
                date=self.old.monday + timedelta(days=i), title="Closed", holiday=True
            )
            Exam.objects.all().delete()
            plan = Plan(self.old.monday)
            self.assertFalse(plan.errors, plan.errors[:2])
            self.assertEqual(sum(plan.need.values()), 480 * len(plan.days))
