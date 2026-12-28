"""
WSGI config for config project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import logging
import os
import tempfile
import threading
from pathlib import Path

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()

logger = logging.getLogger(__name__)
_init_lock = threading.Lock()


def _bootstrap_database():
    """Migrate and seed empty ephemeral cloud SQLite databases exactly once across workers."""
    if os.getenv("DAYBOOK_NEEDS_TMP_MIGRATE") != "1":
        return

    lock_path = Path(tempfile.gettempdir()) / "daybook-bootstrap.lock"
    lock_file = None
    fcntl = None
    try:
        import fcntl as _fcntl
        fcntl = _fcntl
    except ImportError:
        fcntl = None

    with _init_lock:
        try:
            if fcntl is not None:
                lock_file = open(lock_path, "w")
                fcntl.flock(lock_file.fileno(), fcntl.LOCK_EX)

            from django.contrib.auth.models import User
            from django.core.management import call_command
            from django.db import connection
            from portal.models import School

            tables = set(connection.introspection.table_names())
            if "portal_version" not in tables or "auth_user" not in tables:
                logger.info("Daybook bootstrap: running database migrations...")
                call_command("migrate", interactive=False, verbosity=0)

            if not School.objects.exists() and not User.objects.exists():
                logger.info("Daybook bootstrap: seeding demo school data...")
                call_command("seed")
                User.objects.filter(
                    guardian__isnull=False,
                    is_superuser=False,
                    staff__isnull=True,
                    is_active=True,
                ).update(is_active=False)
                logger.info("Daybook bootstrap: demo school data ready.")
        except Exception as exc:
            logger.warning("Cloud startup bootstrap failed: %s", exc)
        finally:
            if lock_file is not None:
                try:
                    fcntl.flock(lock_file.fileno(), fcntl.LOCK_UN)
                except OSError:
                    pass
                lock_file.close()


_bootstrap_database()

app = application
