from django.core.management.base import BaseCommand, CommandError
from portal.core import *


class Command(BaseCommand):
    help = "Add sample learning and fee records to the original fictional demo once."

    @transaction.atomic
    def handle(self, *args, **kw):
        s = Student.objects.filter(
            admission="S10A1", user__username="student", phone="0000000000"
        ).first()
        if (
            not s
            or Student.objects.count() != 180
            or Staff.objects.count() != 120
            or Guardian.objects.exists()
            or User.objects.filter(username__iexact="parent").exists()
            or Charge.objects.exists()
            or Quiz.objects.exists()
        ):
            raise CommandError(
                "Requires an unchanged demo roster without family, fee or quiz data."
            )
        g = User.objects.create_user("parent", "parent@example.org", "Campus!2026G")
        Guardian.objects.create(child=s, user=g)
        today = timezone.localdate()
        fee = Charge.objects.create(
            student=s,
            title="Term 1 tuition",
            amount=8000,
            due=today + timedelta(days=14),
        )
        admin = User.objects.get(username="principal")
        Payment.objects.create(
            charge=fee, amount=3000, method="Cash", reference="DEMO-001", cashier=admin
        )
        subject = Subject.objects.get(name="Maths")
        q = Quiz.objects.create(
            owner=admin,
            subject=subject,
            room=s.room,
            title="Maths practice",
            due=today + timedelta(days=7),
        )
        Question.objects.create(
            quiz=q,
            prompt="What is 15% of 200?",
            a="15",
            b="20",
            c="30",
            d="45",
            answer="C",
        )
        Question.objects.create(
            quiz=q, prompt="Solve 3x + 4 = 19.", a="3", b="5", c="7", d="9", answer="B"
        )
        for i, person in enumerate(
            Student.objects.filter(room__standard__number=10)
            .exclude(pk=s.pk)
            .order_by("admission")
        ):
            Mark.objects.get_or_create(
                student=person,
                subject=subject,
                exam="Demo assessment",
                defaults={"score": [38, 46, 71, 84, 89, 79, 65][i % 7], "maximum": 100},
            )
        self.stdout.write("Family demo created.")
