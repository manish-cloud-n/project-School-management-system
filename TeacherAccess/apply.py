"""Provision the fictional Greenfield staff. Existing accounts are never reset."""
import json
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent

def provision():
    from django.db import transaction
    from django.contrib.auth.models import User
    from django.contrib.auth.hashers import identify_hasher
    from django.core.management.base import CommandError
    from portal.models import Staff, School, Audit

    records = json.loads((HERE / "accounts.json").read_text(encoding="utf-8"))
    codes = {f"T{i:03}" for i in range(1, 121)}
    if len(records) != 120 or {r["code"] for r in records} != codes:
        raise CommandError("Expected 120 distinct staff IDs in accounts.json.")
    if len({r["encoded"] for r in records}) != 120:
        raise CommandError("Duplicate password records.")
    for r in records:
        expected = "teacher" if r["code"] == "T091" else r["code"]
        if r["username"] != expected or identify_hasher(r["encoded"]).algorithm != "pbkdf2_sha256":
            raise CommandError("Check the demo account manifest.")
    created = []
    kept = []
    custom = []
    with transaction.atomic():
        school = School.objects.select_for_update().first()
        if not school:
            raise CommandError("No school was found. Finish the demo setup first.")
        staff = {s.code:s for s in Staff.objects.filter(code__in=codes).select_for_update()}
        used = {x.casefold() for x in User.objects.values_list("username",flat=True)}
        pending = []
        for r in records:
            code = r["code"]
            s = staff.get(code)
            if not s:
                raise CommandError(f"{code} is missing. This update needs the original demo staff roster.")
            if s.user_id:
                kept.append(code)
                if s.user.username != r["username"] or not s.user.is_active:
                    custom.append(code)
                continue
            if s.name != r["name"] or s.email != r["email"] or s.email != f"t{int(code[1:])}@example.org":
                raise CommandError(f"{code} differs from the sample roster. Use Staff > Login for customised profiles.")
            if r["username"].casefold() in used:
                raise CommandError(f"{r['username']} is already in use by a different account. No staff logins changed.")
            used.add(r["username"].casefold())
            pending.append((s,r))
        for s,r in pending:
            user = User.objects.create(username=r["username"], email=s.email,
                                       password=r["encoded"], is_active=True,
                                       is_staff=False, is_superuser=False)
            s.user = user
            s.save(update_fields=["user"])
            created.append(s.code)
        if created:
            Audit.objects.create(actor="Local demo setup",action=f"Created {len(created)} teacher logins. Retained {len(kept)} accounts.")
    return created, kept, custom

def main():
    if not (ROOT / "manage.py").exists():
        sys.exit("Place the TeacherAccess folder beside manage.py, then retry.")
    if os.getenv("PGDATABASE") or not (ROOT / "db.sqlite3").is_file():
        sys.exit("This shortcut needs a local SQLite demo. Run setup_demo.bat first.")
    os.chdir(ROOT)
    sys.path.insert(0,str(ROOT))
    os.environ["DJANGO_SETTINGS_MODULE"]="config.settings"
    import django
    django.setup()
    from django.conf import settings
    if not settings.DEBUG or Path(settings.DATABASES['default']['NAME']).resolve() != ROOT / "db.sqlite3":
        sys.exit("This installer is for the local Daybook demo only.")
    from django.db import connection
    from django.core.management.base import CommandError
    import sqlite3, tempfile
    # Keep a private, consistent snapshot of the original local SQLite database.
    connection.ensure_connection()
    folder = ROOT / "private_backups"
    folder.mkdir(exist_ok=True)
    with tempfile.NamedTemporaryFile(prefix="before-teachers-",suffix=".sqlite3",dir=folder,delete=False) as f:
        backup = Path(f.name)
    db = sqlite3.connect(backup)
    try:
        connection.connection.backup(db)
    finally:
        db.close()
    print("Original database backed up in private_backups /",backup.name)
    try:
        created, kept, custom = provision()
    except CommandError as error:
        sys.exit(str(error))
    print(f"Done. {len(created)} new teacher logins. {len(kept)} existing accounts kept.")
    if custom:
        print("Custom or inactive accounts kept unchanged:",", ".join(custom))
    print("Existing passwords stay unchanged. Start Daybook with start_school.bat.")

if __name__=="__main__":
    main()


def demo_names():
    records = json.loads((HERE / "accounts.json").read_text(encoding="utf-8"))
    return {row["code"]: row["name"] for row in records}
