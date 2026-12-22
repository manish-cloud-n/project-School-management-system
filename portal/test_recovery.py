import re
from django.test import TestCase, Client
from django.core import mail
from django.core.cache import cache
from .core import *
from django.core.management import call_command


class RecoveryTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed", without_schedule=True)

    def setUp(self):
        cache.clear()
        self.u = User.objects.get(username="teacher")
        self.request = "/accounts/password_reset/"
        self.verify = "/accounts/code/"

    def send(self):
        self.client.post(self.request, {"email": self.u.email.upper()})
        self.assertEqual(mail.outbox[-1].to, [self.u.email])
        code = re.search(r"[0-9]{6}", mail.outbox[-1].body).group()
        return dict(
            code=code, new_password1="Secure!Tree922", new_password2="Secure!Tree922"
        )

    def test_teacher(self):
        data = self.send()
        self.assertEqual(Client().post(self.verify, data).status_code, 200)
        self.assertEqual(self.client.post(self.verify, data).status_code, 302)
        self.assertFalse(EmailCode.objects.exists())
        self.assertEqual(self.client.post(self.verify, data).status_code, 200)
        self.assertTrue(
            self.client.login(username="teacher", password=data["new_password1"])
        )

    def test_expiry_and_attempts(self):
        data = self.send()
        self.client.post(self.request, {"email": self.u.email})
        self.assertEqual(len(mail.outbox), 1)
        wrong = dict(data, code=f"{(int(data['code'])+1)%1000000:06d}")
        for _ in range(5):
            self.client.post(self.verify, wrong)
        self.assertEqual(self.client.post(self.verify, data).status_code, 200)
        EmailCode.objects.update(
            failures=0, created=timezone.now() - timedelta(minutes=11)
        )
        self.assertEqual(self.client.post(self.verify, data).status_code, 200)
        self.assertFalse(
            self.client.login(username="teacher", password=data["new_password1"])
        )

    def test_unknown_and_disabled(self):
        self.client.post(self.request, dict(email="unknown@example.org"))
        self.u.is_active = False
        self.u.save()
        self.client.post(self.request, dict(email=self.u.email))
        self.assertFalse(mail.outbox)

    def test_failure_and_reissue(self):
        from unittest.mock import patch
        from smtplib import SMTPException

        with patch("portal.recovery.send_mail", side_effect=SMTPException()):
            self.client.post(self.request, {"email": self.u.email})
        self.assertFalse(EmailCode.objects.exists())
        self.assertTrue(Audit.objects.filter(actor="System").exists())
        cache.clear()
        self.send()
        token = EmailCode.objects.get().token
        cache.clear()
        data = self.send()
        self.assertFalse(EmailCode.objects.filter(token=token).exists())
        self.u.set_password("ReplacementDawn!!5")
        self.u.save()
        self.assertEqual(self.client.post(self.verify, data).status_code, 200)

    def test_register(self):
        self.client.force_login(self.u)
        addr = "new@example.org"
        self.client.post("/accounts/email/", dict(email=addr, password="Campus!2026T"))
        self.assertEqual(mail.outbox[-1].to, [addr])
        self.u.refresh_from_db()
        self.assertNotEqual(self.u.email, addr)
        code = re.search(r"[0-9]{6}", mail.outbox[-1].body).group()
        self.client.post("/accounts/verify-email/", dict(code=code))
        self.u.refresh_from_db()
        self.assertEqual(self.u.email, addr)
        self.assertEqual(self.u.staff.email, addr)

    def test_all_roles_enrol_and_reset(self):
        for name,suffix in [('student','S'),('teacher','T'),('principal','P')]:
            cache.clear()
            self.u = User.objects.get(username=name)
            self.client.force_login(self.u)
            address = name+'@school.test'
            self.assertContains(self.client.get('/desk/'), 'Recovery email')
            self.client.post('/accounts/email/', dict(email=address,password='Campus!2026'+suffix))
            code = re.search(r'[0-9]{6}', mail.outbox[-1].body).group()
            self.assertEqual(self.client.post('/accounts/verify-email/', dict(code=code)).status_code,302)
            self.u.refresh_from_db()
            self.assertEqual(self.u.email,address)
            if name=='student':
                self.assertEqual(self.u.student.email,address)
            self.client.logout()
            cache.clear()
            data = self.send()
            self.assertEqual(self.client.post(self.verify,data).status_code,302)
            self.assertTrue(self.client.login(username=name,password=data['new_password1']))
            self.client.logout()

    def test_register_scope(self):
        from .registers import daily_registers
        date = timezone.localdate()
        self.assertEqual(len(daily_registers(date)),60)
        rows = daily_registers(date,self.u.staff)
        self.assertEqual(rows[0][0].tutor,self.u.staff)
        self.assertLess(len(rows),60)
        self.assertEqual(Staff.objects.values('name').distinct().count(),120)
        self.client.force_login(User.objects.get(username='student'))
        self.assertNotContains(self.client.get('/desk/'),'roll-board')
