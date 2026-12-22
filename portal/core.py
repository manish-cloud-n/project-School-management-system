from functools import wraps
from datetime import timedelta, date
from django.shortcuts import render, redirect, get_object_or_404
from django.http import (
    HttpResponse,
    HttpResponseForbidden,
    Http404,
    FileResponse,
    JsonResponse,
)
from django.contrib import messages
from django.db import transaction
from django.views.decorators.http import require_POST
from .models import *

ADMIN = "Principal"
TEACHER = "Staff"
PUPIL = "Student"
PARENT = "Parent"
TEAM = (ADMIN, TEACHER)
ALL = (*TEAM, PUPIL)


def role(u):
    if not u.is_authenticated or not u.is_active:
        return ""
    if u.is_superuser:
        return ADMIN
    if hasattr(u, "staff"):
        return TEACHER
    if hasattr(u, "student") and u.student.eligible:
        return PUPIL
    if hasattr(u, "guardian") and not u.guardian.child.passed:
        return PARENT
    return ""


def allow(*roles):
    def decorate(view):
        @wraps(view)
        def wrapped(r, *args, **kwargs):
            if not r.user.is_authenticated:
                return redirect("login")
            r.role = role(r.user)
            if r.role not in roles:
                return HttpResponseForbidden("This action is restricted.")
            return view(r, *args, **kwargs)

        return wrapped

    return decorate


def context(r):
    return dict(
        school=School.objects.first(), role=role(r.user), today=timezone.localdate()
    )


def log(r, action):
    Audit.objects.create(actor=r.user.username, action=action)


def monday(d):
    return d - timedelta(days=d.weekday())


def parse(s, default=None):
    try:
        return date.fromisoformat(s or "")
    except ValueError:
        return default or timezone.localdate()


def page(r, title, template="page", **kw):
    return render(r, template + ".html", dict(title=title, **kw))
