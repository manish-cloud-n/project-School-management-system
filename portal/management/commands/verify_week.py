"""Validate stored lessons without running the solver again."""

from django.core.management.base import BaseCommand, CommandError
from portal.engine import Plan, Conflict
from portal.models import Version


class Command(BaseCommand):
    help = "Check the latest published timetable or a specific version using current rules."

    def add_arguments(self, parser):
        parser.add_argument("--id", type=int)

    def handle(self, *args, **options):
        v = (
            Version.objects.filter(pk=options["id"]).first()
            if options["id"]
            else Version.objects.filter(live=True).order_by("-published").first()
        )
        if not v:
            raise CommandError("No matching timetable.")
        plan = Plan(v.monday, v)
        lessons = list(v.lesson_set.all())
        try:
            plan.check(lessons)
        except Conflict as e:
            raise CommandError(str(e))
        self.stdout.write(
            self.style.SUCCESS(
                f"PASS · {v} · {len(lessons)} lessons · {len(plan.rooms)} classes · {len(set(x.staff_id for x in lessons))} teachers"
            )
        )
