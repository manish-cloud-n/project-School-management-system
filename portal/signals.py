import json
import logging
import os
import threading
import urllib.request
from django.contrib.auth.signals import user_logged_in, user_logged_out, user_login_failed
from django.db.backends.signals import connection_created
from django.dispatch import receiver
from django.utils import timezone

logger = logging.getLogger(__name__)


def _sync_login_log_to_supabase(row):
    """Best-effort async mirror of LoginActivity into Supabase public.login_logs (server-side secret key only)."""
    sb_url = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
    sb_secret = os.getenv("SUPABASE_SECRET_KEY", "").strip() or os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    if not (sb_url and sb_secret):
        return

    payload = {
        "local_id": row.pk,
        "username": row.username,
        "display_name": row.display_name,
        "staff_code": row.staff.code if row.staff_id and row.staff else None,
        "role": row.role,
        "method": row.method,
        "event": row.event,
        "login_at": row.login_at.isoformat(),
        "logout_at": row.logout_at.isoformat() if row.logout_at else None,
        "duration_minutes": row.duration_minutes,
        "ip_address": row.ip_address,
        "user_agent": row.user_agent,
    }

    def _send():
        try:
            req = urllib.request.Request(
                f"{sb_url}/rest/v1/login_logs?on_conflict=local_id",
                data=json.dumps(payload).encode("utf-8"),
                headers={
                    "apikey": sb_secret,
                    "Authorization": f"Bearer {sb_secret}",
                    "Content-Type": "application/json",
                    "Prefer": "resolution=merge-duplicates,return=minimal",
                },
                method="POST",
            )
            urllib.request.urlopen(req, timeout=8).close()
        except Exception as exc:
            logger.debug("Supabase login_logs mirror skipped: %s", exc)

    threading.Thread(target=_send, daemon=True).start()


def _client_ip(request):
    if not request:
        return ""
    xff = request.META.get("HTTP_X_FORWARDED_FOR", "")
    if xff:
        return xff.split(",")[0].strip()[:64]
    return str(request.META.get("REMOTE_ADDR", ""))[:64]


def _user_agent(request):
    if not request:
        return ""
    return str(request.META.get("HTTP_USER_AGENT", ""))[:240]


@receiver(connection_created)
def _tune_sqlite(sender, connection, **kwargs):
    """Enable WAL mode and busy timeout so multiple concurrent users never hit lock crashes."""
    if connection.vendor != "sqlite":
        return
    try:
        with connection.cursor() as cursor:
            cursor.execute("PRAGMA journal_mode=WAL;")
            cursor.execute("PRAGMA synchronous=NORMAL;")
            cursor.execute("PRAGMA busy_timeout=30000;")
            cursor.execute("PRAGMA foreign_keys=ON;")
            cursor.execute("PRAGMA cache_size=-32000;")
    except Exception as exc:
        logger.warning("SQLite tuning skipped: %s", exc)


@receiver(user_logged_in)
def _record_login(sender, request, user, **kwargs):
    from .core import role
    from .models import LoginActivity, Audit

    try:
        if request and not request.session.session_key:
            request.session.save()
        who = role(user)
        staff = getattr(user, "staff", None)
        display_name = (
            staff.name
            if staff
            else (user.student.name if hasattr(user, "student") else user.get_full_name() or user.username)
        )
        method = getattr(request, "_login_method", "Password") if request else "Password"
        skey = (request.session.session_key or "")[:64] if request else ""
        row = LoginActivity.objects.create(
            user=user,
            staff=staff,
            username=user.username[:150],
            display_name=display_name[:150],
            role=who or ("Principal" if user.is_superuser else "Unknown"),
            method=method,
            event="Login",
            login_at=timezone.now(),
            session_key=skey,
            ip_address=_client_ip(request),
            user_agent=_user_agent(request),
        )
        _sync_login_log_to_supabase(row)
        Audit.objects.create(actor=user.username, action=f"Signed in ({method})")
    except Exception as exc:
        logger.warning("Failed to record login activity: %s", exc)


@receiver(user_logged_out)
def _record_logout(sender, request, user, **kwargs):
    from .models import LoginActivity, Audit

    if not user:
        return
    try:
        skey = (request.session.session_key or "")[:64] if request and hasattr(request, "session") else ""
        now = timezone.now()
        qs = LoginActivity.objects.filter(user=user, event="Login", logout_at__isnull=True)
        row = qs.filter(session_key=skey).order_by("-login_at").first() if skey else None
        if not row:
            row = qs.order_by("-login_at").first()
        if row:
            row.logout_at = now
            row.save(update_fields=["logout_at"])
            _sync_login_log_to_supabase(row)
        Audit.objects.create(actor=user.username, action="Signed out")
    except Exception as exc:
        logger.warning("Failed to record logout activity: %s", exc)


@receiver(user_login_failed)
def _record_failed_login(sender, credentials, request, **kwargs):
    from .models import LoginActivity

    try:
        raw_user = str((credentials or {}).get("username") or "").strip()[:150]
        if not raw_user:
            return
        row = LoginActivity.objects.create(
            user=None,
            staff=None,
            username=raw_user,
            display_name="",
            role="",
            method="Password",
            event="Failed",
            login_at=timezone.now(),
            session_key="",
            ip_address=_client_ip(request),
            user_agent=_user_agent(request),
        )
        _sync_login_log_to_supabase(row)
    except Exception as exc:
        logger.warning("Failed to record failed login: %s", exc)
