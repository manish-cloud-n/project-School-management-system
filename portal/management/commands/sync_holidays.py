"""Reconcile older installations whose holiday flag only closed attendance."""

from django.core.management.base import BaseCommand, CommandError
from portal.core import *
from portal.calendar_service import refresh, Conflict


class Command(BaseCommand):
    help = "Rebuild only published weeks with a calendar mismatch."

    @transaction.atomic
    def handle(self, *args, **kwargs):
        School.objects.select_for_update().first()
        closed = set(Event.objects.filter(holiday=True).values_list("date", flat=True))
        weeks = {monday(d) for d in closed if d.weekday() < 6}
        for v in list(Version.objects.filter(live=True)):
            dates = {v.monday + timedelta(days=i) for i in range(6)}
            planned = {
                v.monday + timedelta(days=i)
                for i in v.lesson_set.values_list("day", flat=True).distinct()
            }
            if dates - closed == planned:
                weeks.discard(v.monday)
            else:
                weeks.add(v.monday)
        try:
            for week in sorted(weeks):
                for note in refresh(week):
                    Audit.objects.create(actor="Calendar upgrade", action=note)
                    self.stdout.write(note)
        except Conflict as exc:
            raise CommandError(
                f"Calendar upgrade rolled back. Resolve the conflict then run sync_holidays again. {exc}"
            )
