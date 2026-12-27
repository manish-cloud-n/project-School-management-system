from django.urls import path, include
from portal import core

from portal import recovery, community
from django.contrib.auth import views

urlpatterns = [
    path("accounts/login/", views.LoginView.as_view(), name="login"),
    path("accounts/logout/", views.LogoutView.as_view(), name="logout"),
    path(
        "accounts/password_change/",
        community.ChangeView.as_view(),
        name="password_change",
    ),
    path(
        "accounts/password_change/done/",
        views.PasswordChangeDoneView.as_view(),
        name="password_change_done",
    ),
    path("accounts/password_reset/", recovery.request_code, name="password_reset"),
    path("accounts/code/", recovery.verify),
    path("accounts/email/", recovery.enrol),
    path("accounts/verify-email/", recovery.verify, {"purpose": "enrol"}),
]
from portal import records

urlpatterns += records.urls
from portal import timetable

urlpatterns += timetable.urls + [path("", timetable.home)]
from portal import daily

urlpatterns += daily.urls
from portal import extras

urlpatterns += extras.urls
from portal import family

urlpatterns += family.urls

from portal import learning

urlpatterns += learning.urls
urlpatterns += community.urls

from portal import study

urlpatterns += study.urls

from portal import tools

urlpatterns += tools.urls

from portal import assistant

urlpatterns += assistant.urls

from portal import activity

urlpatterns += activity.urls

from portal import enhancements

urlpatterns += enhancements.urls

from portal import uploads

urlpatterns += uploads.urls

from portal import supabase_auth

urlpatterns += supabase_auth.urls
