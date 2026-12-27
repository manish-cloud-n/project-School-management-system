import csv
from datetime import timedelta
from django.contrib.sessions.models import Session
from django.core.paginator import Paginator
from django.db.models import Q
from django.http import HttpResponse
from django.urls import path
from django.utils import timezone
from .core import *
from .models import LoginActivity


def _active_session_keys():
    return set(
        Session.objects.filter(expire_date__gte=timezone.now()).values_list("session_key", flat=True)
    )


@allow(ADMIN)
def staff_activity(r):
    q = r.GET.get("q", "").strip()
    role_filter = r.GET.get("role", "").strip()
    state_filter = r.GET.get("state", "").strip()
    date_filter = r.GET.get("date", "").strip()

    qs = LoginActivity.objects.select_related("staff", "user").all()
    if role_filter in ("Staff", "Principal", "Student"):
        qs = qs.filter(role=role_filter)
    if state_filter == "failed":
        qs = qs.filter(event="Failed")
    elif state_filter == "logged_out":
        qs = qs.filter(event="Login", logout_at__isnull=False)
    elif state_filter == "online":
        qs = qs.filter(event="Login", logout_at__isnull=True)
    if date_filter:
        d = parse(date_filter, None)
        if d:
            qs = qs.filter(login_at__date=d)
    if q:
        qs = qs.filter(
            Q(username__icontains=q)
            | Q(display_name__icontains=q)
            | Q(staff__code__icontains=q)
            | Q(ip_address__icontains=q)
        )

    active_keys = _active_session_keys()

    if r.GET.get("export") == "csv":
        resp = HttpResponse(content_type="text/csv")
        resp["Content-Disposition"] = 'attachment; filename="login_logout_activity.csv"'
        writer = csv.writer(resp)
        writer.writerow(["Username", "Name", "Staff ID", "Role", "Method", "Event", "Login Time", "Logout Time", "Duration (min)", "Status", "IP Address"])
        for row in qs[:5000]:
            is_online = row.event == "Login" and not row.logout_at and (row.session_key in active_keys)
            status = "Failed" if row.event == "Failed" else ("Online" if is_online else "Logged out")
            writer.writerow([
                row.username,
                row.display_name,
                row.staff.code if row.staff else "",
                row.role,
                row.method,
                row.event,
                timezone.localtime(row.login_at).strftime("%Y-%m-%d %H:%M:%S"),
                timezone.localtime(row.logout_at).strftime("%Y-%m-%d %H:%M:%S") if row.logout_at else "",
                row.duration_minutes if row.duration_minutes is not None else "",
                status,
                row.ip_address,
            ])
        return resp

    today = timezone.localdate()
    week_ago = timezone.now() - timedelta(days=7)
    all_rows = LoginActivity.objects.all()
    stats = {
        "online": all_rows.filter(event="Login", logout_at__isnull=True, session_key__in=active_keys).count(),
        "logins_today": all_rows.filter(event="Login", login_at__date=today).count(),
        "logouts_today": all_rows.filter(event="Login", logout_at__date=today).count(),
        "failed_7d": all_rows.filter(event="Failed", login_at__gte=week_ago).count(),
    }

    paginator = Paginator(qs, 50)
    page_obj = paginator.get_page(r.GET.get("page"))
    for row in page_obj:
        row.is_online = row.event == "Login" and not row.logout_at and (row.session_key in active_keys)

    from .enhancements import security_alerts

    params = r.GET.copy()
    params.pop("page", None)
    return page(
        r,
        "Staff login & logout activity",
        "staff_activity",
        rows=page_obj,
        stats=stats,
        alerts=security_alerts(),
        q=q,
        role_filter=role_filter,
        state_filter=state_filter,
        date_filter=date_filter,
        params=params.urlencode(),
        total_records=LoginActivity.objects.count(),
    )


urls = [path("staff-activity/", staff_activity)]
