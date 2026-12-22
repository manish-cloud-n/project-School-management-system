"""Upgrade only the two known, unedited fictional school rosters."""
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from portal.models import Staff, Audit
from TeacherAccess.apply import demo_names


class Command(BaseCommand):
    help = "Preview staff names on an existing demo. Pass --apply after making a backup."

    def add_arguments(self, parser):
        parser.add_argument("--apply", action="store_true")

    @transaction.atomic
    def handle(self, *args, **options):
        names = demo_names()
        rows = list(Staff.objects.select_for_update().order_by("code"))
        if {s.code for s in rows} != set(names):
            raise CommandError("This is not the original 120-person demo.")
        given = "Priya Arjun Nila Maya Sanjay Kavi Ravi Sara Arun Anu".split()
        last = "Raman Kumar Nair Roy Devi Mani Balan Krishnan Das Raj Iyer Joseph".split()
        old = [f"{a} {b}" for b in last for a in given]
        repeated = "Aadhavan Anbu Anitha Arul Bhuvana Dhanalakshmi Ezhil Iniyan Kavin Yazhini".split()*12
        current = [s.name for s in rows]
        if all(s.name == names[s.code] for s in rows):
            self.stdout.write("Already updated.")
            return
        if current not in (old, repeated):
            raise CommandError("Custom names found. No staff records changed.")
        for s in rows:
            self.stdout.write(f"{s.code}  {s.name} -> {names[s.code]}")
            s.name = names[s.code]
        if options["apply"]:
            Staff.objects.bulk_update(rows, ["name"])
            Audit.objects.create(actor="Local demo",action="Updated demo teacher names")
            self.stdout.write("Saved. Logins unchanged.")
        else:
            self.stdout.write("Preview only. Back up first, then repeat with --apply.")
