"""
WSGI config for config project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import os
import threading

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()

# Initialize ephemeral SQLite DB on cold Vercel serverless starts (when SUPABASE_DB_URL is not set)
_init_lock = threading.Lock()
if os.getenv("DAYBOOK_NEEDS_TMP_MIGRATE") == "1":
    with _init_lock:
        try:
            from django.core.management import call_command
            from django.contrib.auth.models import User
            from portal.models import School

            call_command("migrate", interactive=False, verbosity=0)
            if not School.objects.exists() and not User.objects.exists():
                call_command("seed")
        except Exception as exc:
            import logging
            logging.getLogger(__name__).warning("Vercel cold-start bootstrap skipped: %s", exc)

app = application
