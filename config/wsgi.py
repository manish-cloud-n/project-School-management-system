"""
WSGI config for config project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()

# Initialize ephemeral SQLite DB on cold Vercel serverless starts (when SUPABASE_DB_URL is not set)
if os.getenv("DAYBOOK_NEEDS_TMP_MIGRATE") == "1":
    try:
        from django.core.management import call_command
        call_command("migrate", interactive=False, verbosity=0)
    except Exception:
        pass

app = application
