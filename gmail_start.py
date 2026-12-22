"""Start a local demonstration with SMTP credentials held for this process."""

import getpass
import os
from pathlib import Path
import sys
import smtplib
import ssl
from django.core.management import execute_from_command_line


def main():
    os.chdir(Path(__file__).resolve().parent)
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    sender = input("School Gmail sender address: ").strip()
    password = getpass.getpass("Google app password (hidden): ").replace(" ", "")
    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=15) as smtp:
            smtp.starttls(context=ssl.create_default_context())
            smtp.login(sender, password)
    except (OSError, UnicodeError):
        sys.exit(
            "Cannot connect or sign in. Check internet, sender, app password and Google account policy."
        )
    os.environ.update(
        SMTP_HOST="smtp.gmail.com",
        SMTP_PORT="587",
        SMTP_USER=sender,
        SMTP_PASSWORD=password,
        FROM_EMAIL=sender,
    )
    print(
        "Gmail connected. Open http://127.0.0.1:8000/ and register your recovery email."
    )
    execute_from_command_line(
        ["manage.py", "runserver", "127.0.0.1:8000", "--noreload"]
    )


if __name__ == "__main__":
    main()
