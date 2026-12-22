from django.test import TestCase
from django.core.management import call_command
from django.core.management.base import CommandError
from django.contrib.auth.models import User
from portal.models import Staff
from portal.core import role, TEACHER
from TeacherAccess.apply import provision

class TeacherAccessTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed",without_schedule=True)
    def test_all_staff_have_dedicated_accounts(self):
        teachers=list(Staff.objects.select_related("user"))
        self.assertEqual(len(teachers),120)
        self.assertEqual(len({t.user_id for t in teachers}),120)
        self.assertEqual(len({t.user.password for t in teachers}),120)
        for t in teachers:
            self.assertEqual(t.user.username,"teacher" if t.code=="T091" else t.code)
            self.assertEqual(role(t.user),TEACHER)
            self.assertFalse(t.user.is_superuser or t.user.is_staff)
    def test_rerun_keeps_changed_password(self):
        user=User.objects.get(username="T001")
        user.set_password("Local-Test-Only783!")
        user.save()
        created,kept,custom=provision()
        self.assertEqual(created,[])
        self.assertEqual(len(kept),120)
        user.refresh_from_db()
        self.assertTrue(user.check_password("Local-Test-Only783!"))
    def test_upgrade_collision_is_atomic(self):
        User.objects.filter(username__in=["T001","T120"]).delete()
        User.objects.create_user("t120")
        with self.assertRaises(CommandError):
            provision()
        self.assertEqual(Staff.objects.filter(user=None).count(),2)
        User.objects.filter(username="t120").delete()
        self.assertEqual(set(provision()[0]),{"T001","T120"})
