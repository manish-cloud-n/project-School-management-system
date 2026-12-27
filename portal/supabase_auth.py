import json
import urllib.error
import urllib.parse
import urllib.request
from functools import wraps
from django.conf import settings
from django.contrib import messages
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.urls import path
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_POST

ACCESS_COOKIE = "sb_access_token"
REFRESH_COOKIE = "sb_refresh_token"


def _configured():
    return bool(settings.SUPABASE_URL and settings.SUPABASE_PUBLISHABLE_KEY)


def _sb_request(method, endpoint, data=None, access_token=None, extra_headers=None):
    url = f"{settings.SUPABASE_URL}{endpoint}"
    headers = {
        "apikey": settings.SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
    }
    if access_token:
        headers["Authorization"] = f"Bearer {access_token}"
    if extra_headers:
        headers.update(extra_headers)
    body = json.dumps(data).encode("utf-8") if data is not None else None
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as err:
        raw = err.read().decode("utf-8", errors="replace")
        try:
            payload = json.loads(raw)
        except ValueError:
            payload = {"msg": raw or str(err)}
        return err.code, payload
    except (urllib.error.URLError, TimeoutError, ValueError) as exc:
        return 503, {"msg": f"Supabase unreachable: {exc}"}


def _extract_token(request):
    auth = request.META.get("HTTP_AUTHORIZATION", "")
    if auth.lower().startswith("bearer "):
        return auth[7:].strip()
    return request.COOKIES.get(ACCESS_COOKIE, "").strip()


def _set_auth_cookies(response, access_token, refresh_token="", expires_in=3600):
    secure = not settings.DEBUG
    response.set_cookie(
        ACCESS_COOKIE,
        access_token,
        max_age=int(expires_in or 3600),
        httponly=True,
        samesite="Lax",
        secure=secure,
        path="/",
    )
    if refresh_token:
        response.set_cookie(
            REFRESH_COOKIE,
            refresh_token,
            max_age=60 * 60 * 24 * 14,
            httponly=True,
            samesite="Lax",
            secure=secure,
            path="/",
        )


def _clear_auth_cookies(response):
    response.delete_cookie(ACCESS_COOKIE, path="/")
    response.delete_cookie(REFRESH_COOKIE, path="/")


def verify_supabase_user(request):
    """Verify live Supabase session via GET /auth/v1/user (rejects revoked/deleted users)."""
    if not _configured():
        return None, None
    token = _extract_token(request)
    if not token:
        return None, None
    status, data = _sb_request("GET", "/auth/v1/user", access_token=token)
    if status == 200 and data.get("id"):
        return data, token
    return None, None


def _log_auth_event(user_id, email, event, access_token):
    _sb_request(
        "POST",
        "/rest/v1/auth_activity",
        data={"user_id": user_id, "email": email, "event": event},
        access_token=access_token,
        extra_headers={"Prefer": "return=minimal"},
    )


def _fetch_profile(user_id, access_token):
    status, rows = _sb_request(
        "GET",
        f"/rest/v1/profiles?id=eq.{urllib.parse.quote(user_id)}&select=id,email,full_name,role,staff_code,updated_at",
        access_token=access_token,
    )
    if status == 200 and isinstance(rows, list) and rows:
        return rows[0]
    return None


def _fetch_activity(user_id, access_token):
    status, rows = _sb_request(
        "GET",
        f"/rest/v1/auth_activity?user_id=eq.{urllib.parse.quote(user_id)}&select=event,email,created_at&order=created_at.desc&limit=12",
        access_token=access_token,
    )
    return rows if status == 200 and isinstance(rows, list) else []


def supabase_login_required(view):
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        user, token = verify_supabase_user(request)
        if not user:
            nxt = urllib.parse.quote(request.get_full_path(), safe="")
            return redirect(f"/supabase/login/?next={nxt}")
        request.supabase_user = user
        request.supabase_token = token
        return view(request, *args, **kwargs)

    return wrapped


def supabase_api_required(view):
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        user, token = verify_supabase_user(request)
        if not user:
            return JsonResponse(
                {"error": "Unauthorized", "detail": "Valid Supabase access token required."},
                status=401,
            )
        request.supabase_user = user
        request.supabase_token = token
        return view(request, *args, **kwargs)

    return wrapped


@never_cache
def supabase_login(request):
    if not _configured():
        messages.error(request, "Supabase Auth is not configured in Daybook/.env.")
        return redirect("/accounts/login/")

    next_url = request.GET.get("next") or request.POST.get("next") or "/supabase/protected/"
    if not next_url.startswith("/") or next_url.startswith("//"):
        next_url = "/supabase/protected/"

    if request.method == "POST":
        email = request.POST.get("email", "").strip()
        password = request.POST.get("password", "")
        if not email or not password:
            messages.error(request, "Enter both email and password.")
        else:
            status, data = _sb_request(
                "POST",
                "/auth/v1/token?grant_type=password",
                data={"email": email, "password": password},
            )
            if status == 200 and data.get("access_token") and data.get("user", {}).get("id"):
                user = data["user"]
                token = data["access_token"]
                _log_auth_event(user["id"], user.get("email", email), "login", token)
                resp = redirect(next_url)
                _set_auth_cookies(
                    resp,
                    token,
                    data.get("refresh_token", ""),
                    data.get("expires_in", 3600),
                )
                messages.success(request, f"Signed in via Supabase Auth as {user.get('email', email)}.")
                return resp
            err_msg = data.get("msg") or data.get("error_description") or "Invalid email or password."
            messages.error(request, str(err_msg))

    return render(
        request,
        "supabase_auth.html",
        {"title": "Supabase Sign In", "mode": "login", "next_url": next_url},
    )


@never_cache
def supabase_signup(request):
    if not _configured():
        messages.error(request, "Supabase Auth is not configured in Daybook/.env.")
        return redirect("/accounts/login/")

    if request.method == "POST":
        full_name = request.POST.get("full_name", "").strip()[:120]
        email = request.POST.get("email", "").strip()
        password = request.POST.get("password", "")
        if not email or len(password) < 8:
            messages.error(request, "Enter a valid email and a password of at least 8 characters.")
        else:
            callback_url = f"{request.scheme}://{request.get_host()}/supabase/callback/"
            status, data = _sb_request(
                "POST",
                f"/auth/v1/signup?redirect_to={urllib.parse.quote(callback_url, safe='')}",
                data={"email": email, "password": password, "data": {"full_name": full_name}},
            )
            if status in (200, 201):
                token = data.get("access_token")
                user = data.get("user") or data
                if token and user.get("id"):
                    _log_auth_event(user["id"], user.get("email", email), "signup", token)
                    resp = redirect("/supabase/protected/")
                    _set_auth_cookies(resp, token, data.get("refresh_token", ""), data.get("expires_in", 3600))
                    messages.success(request, "Account created and signed in via Supabase Auth!")
                    return resp
                messages.success(
                    request,
                    "Account created! Check your email inbox to confirm your address before signing in.",
                )
                return redirect("/supabase/login/")
            err_msg = data.get("msg") or data.get("error_description") or "Could not create account."
            messages.error(request, str(err_msg))

    return render(
        request,
        "supabase_auth.html",
        {"title": "Create Supabase Account", "mode": "signup", "next_url": "/supabase/protected/"},
    )


@require_POST
def supabase_logout(request):
    user, token = verify_supabase_user(request)
    if user and token:
        _log_auth_event(user["id"], user.get("email", ""), "logout", token)
        _sb_request("POST", "/auth/v1/logout", access_token=token)
    resp = redirect("/supabase/login/")
    _clear_auth_cookies(resp)
    messages.info(request, "Signed out of Supabase Auth.")
    return resp


@never_cache
@supabase_login_required
def supabase_protected(request):
    user = request.supabase_user
    token = request.supabase_token

    if request.method == "POST":
        full_name = request.POST.get("full_name", "").strip()[:120]
        status, _ = _sb_request(
            "PATCH",
            f"/rest/v1/profiles?id=eq.{urllib.parse.quote(user['id'])}",
            data={"full_name": full_name},
            access_token=token,
            extra_headers={"Prefer": "return=minimal"},
        )
        if status in (200, 204):
            messages.success(request, "Profile updated in Supabase Postgres (RLS verified).")
        else:
            messages.error(request, "Could not update profile in Supabase.")
        return redirect("/supabase/protected/")

    profile = _fetch_profile(user["id"], token)
    activity = _fetch_activity(user["id"], token)
    return render(
        request,
        "supabase_protected.html",
        {
            "title": "Supabase Protected Portal",
            "sb_user": user,
            "sb_profile": profile,
            "sb_activity": activity,
            "sb_url": settings.SUPABASE_URL,
        },
    )


@never_cache
@supabase_api_required
def supabase_me_api(request):
    user = request.supabase_user
    token = request.supabase_token
    profile = _fetch_profile(user["id"], token)
    return JsonResponse(
        {
            "authenticated": True,
            "user_id": user.get("id"),
            "email": user.get("email"),
            "profile": profile,
        }
    )


@never_cache
def supabase_callback(request):
    """Handle Supabase email confirmation redirects (?token_hash=... or #access_token=...)."""
    token_hash = request.GET.get("token_hash", "").strip()
    verify_type = request.GET.get("type", "signup").strip()
    if token_hash:
        status, data = _sb_request(
            "POST",
            "/auth/v1/verify",
            data={"token_hash": token_hash, "type": verify_type},
        )
        if status == 200 and data.get("access_token") and data.get("user", {}).get("id"):
            user = data["user"]
            token = data["access_token"]
            _log_auth_event(user["id"], user.get("email", ""), "login", token)
            resp = redirect("/supabase/protected/")
            _set_auth_cookies(resp, token, data.get("refresh_token", ""), data.get("expires_in", 3600))
            messages.success(request, "Email confirmed! You are now signed in.")
            return resp
        messages.error(request, "This confirmation link has expired or was already used. Sign in below.")
        return redirect("/supabase/login/")
    return render(request, "supabase_callback.html", {"title": "Confirming Email"})


@require_POST
def supabase_session_sync(request):
    """Verify hash-fragment access_token server-side before setting HttpOnly cookies."""
    if not _configured():
        return JsonResponse({"error": "Not configured"}, status=503)
    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (ValueError, TypeError):
        return JsonResponse({"error": "Invalid JSON"}, status=400)
    access_token = str(payload.get("access_token") or "").strip()
    refresh_token = str(payload.get("refresh_token") or "").strip()
    if not access_token:
        return JsonResponse({"error": "Missing access token"}, status=400)
    status, user = _sb_request("GET", "/auth/v1/user", access_token=access_token)
    if status != 200 or not user.get("id"):
        return JsonResponse({"error": "Invalid token"}, status=401)
    _log_auth_event(user["id"], user.get("email", ""), "login", access_token)
    resp = JsonResponse({"ok": True, "redirect": "/supabase/protected/"})
    _set_auth_cookies(resp, access_token, refresh_token, int(payload.get("expires_in") or 3600))
    return resp


urls = [
    path("supabase/login/", supabase_login, name="supabase_login"),
    path("supabase/signup/", supabase_signup, name="supabase_signup"),
    path("supabase/callback/", supabase_callback, name="supabase_callback"),
    path("supabase/session/", supabase_session_sync, name="supabase_session_sync"),
    path("supabase/logout/", supabase_logout, name="supabase_logout"),
    path("supabase/protected/", supabase_protected, name="supabase_protected"),
    path("api/supabase/me/", supabase_me_api, name="supabase_me_api"),
]
