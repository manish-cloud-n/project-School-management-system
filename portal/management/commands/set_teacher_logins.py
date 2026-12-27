from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.management.base import BaseCommand
from django.db import transaction
from portal.models import Staff, Audit


class Command(BaseCommand):
    help = "Ensure every teacher has a separate username and separate password (and deactivate parent login)."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset-all",
            action="store_true",
            help="Assign fresh separate demo passwords (Faculty!<num>) to every teacher account except T091 ('teacher').",
        )
        parser.add_argument(
            "--include-t091",
            action="store_true",
            help="Also reset T091's password when used with --reset-all.",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        reset_all = options["reset_all"]
        include_t091 = options["include_t091"]
        updated = []
        kept = 0
        for staff in Staff.objects.select_related("user").order_by("code"):
            num = staff.code.lstrip("Tt")
            desired_username = staff.user.username if staff.user else staff.code
            is_demo_teacher = staff.code == "T091" and desired_username == "teacher"
            password = f"Faculty!{num}" if not is_demo_teacher else "Campus!2026T"

            if not staff.user:
                base_name = staff.code
                candidate = base_name
                suffix = 1
                while User.objects.filter(username__iexact=candidate).exists():
                    suffix += 1
                    candidate = f"{base_name}_{suffix}"
                user = User(username=candidate, email=staff.email, is_active=True)
                validate_password(password, user)
                user.set_password(password)
                user.save()
                staff.user = user
                staff.save(update_fields=["user"])
                updated.append((staff.code, staff.name, user.username, password))
            elif reset_all and (not is_demo_teacher or include_t091):
                user = staff.user
                user.is_active = True
                if is_demo_teacher and include_t091:
                    password = f"Faculty!{num}"
                validate_password(password, user)
                user.set_password(password)
                user.save(update_fields=["password", "is_active"])
                updated.append((staff.code, staff.name, user.username, password))
            else:
                kept += 1

        # Disable guardian/parent login accounts safely
        parent_disabled = User.objects.filter(
            guardian__isnull=False, is_superuser=False, staff__isnull=True, is_active=True
        ).update(is_active=False)

        Audit.objects.create(
            actor="System setup",
            action=f"Teacher login check: updated {len(updated)}, kept {kept}, disabled {parent_disabled} parent logins.",
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Done. Updated {len(updated)} teacher accounts, kept {kept}, disabled {parent_disabled} parent login(s)."
            )
        )
        for code, name, uname, pw in updated[:10]:
            self.stdout.write(f"  {code} | {name:<18} | username: {uname:<8} | password: {pw}")
        if len(updated) > 10:
            self.stdout.write(f"  ... and {len(updated) - 10} more (pattern: username=<StaffID>, password=Faculty!<digits>)")
