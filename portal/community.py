from django import forms
from django.conf import settings
from django.core.mail import send_mail
from django.db.models import Q, Case, When, Value
from django.urls import path
from django.views.decorators.cache import never_cache
from django.contrib.auth.views import PasswordChangeView
from django.contrib.auth.forms import PasswordChangeForm
from django.utils.crypto import salted_hmac
from django.core.files.base import ContentFile
from PIL import Image, ImageOps
from io import BytesIO
import secrets
from .core import *
from .family import child, rolls
from .daily import visible

EVERYONE = (*ALL, PARENT)


class ChangeForm(PasswordChangeForm):
    def clean_new_password1(self):
        pw = self.cleaned_data["new_password1"]
        if self.user.check_password(pw):
            raise forms.ValidationError(
                "Choose a password different from your current one."
            )
        return pw


class ChangeView(PasswordChangeView):
    form_class = ChangeForm

    def form_valid(self, form):
        result = super().form_valid(form)
        EmailCode.objects.filter(user=self.request.user).delete()
        log(self.request, "Changed own password")
        return result


class ProfileForm(forms.ModelForm):
    class Meta:
        model = Profile
        fields = ["display", "picture"]
        labels = {
            "display": "Preferred name",
            "picture": "Profile photo (JPEG or PNG, up to 4 MB)",
        }
        widgets = {"picture": forms.FileInput()}

    def clean_picture(self):
        f = self.files.get("picture")
        if not f:
            return self.instance.picture
        if f.size > 4194304:
            raise forms.ValidationError("Choose a smaller photo.")
        try:
            im = Image.open(f)
            if im.format not in ("JPEG", "PNG") or im.width * im.height > 16000000:
                raise ValueError
            im.thumbnail((512, 512))
            out = BytesIO()
            ImageOps.exif_transpose(im).convert("RGB").save(out, "JPEG")
            return ContentFile(out.getvalue(), name=secrets.token_hex(12) + ".jpg")
        except (ValueError, OSError, Image.DecompressionBombError):
            raise forms.ValidationError("Choose a valid JPEG or PNG.")


@allow(*EVERYONE)
@never_cache
def account_view(r):
    profile, _ = Profile.objects.get_or_create(user=r.user)
    form = ProfileForm(
        r.POST if r.method == "POST" else None, r.FILES or None, instance=profile
    )
    if form.is_valid():
        form.save()
        messages.success(r, "Profile saved.")
        return redirect(r.path)
    return page(
        r,
        "My account",
        "account",
        form=form,
        profile=profile,
        console="console" in settings.MAILERS["default"]["BACKEND"],
    )


@allow(*EVERYONE)
@never_cache
def avatar(r):
    p = get_object_or_404(Profile, user=r.user)
    if not p.picture:
        raise Http404
    return FileResponse(p.picture.open("rb"), content_type="image/jpeg")


class Feedback(forms.ModelForm):
    anonymous = forms.BooleanField(required=False, label="Submit anonymously")

    class Meta:
        model = Ticket
        fields = ["category", "priority", "body"]
        widgets = {"body": forms.Textarea(attrs={"rows": 4})}

    def __init__(self, role, *a):
        super().__init__(*a)
        if role != TEACHER:
            self.fields["category"].choices = options("Suggestion", "Complaint")


class Decision(forms.ModelForm):
    class Meta:
        model = Ticket
        fields = ["priority", "state", "reply"]
        widgets = {"reply": forms.Textarea(attrs={"rows": 3})}

    def clean(self):
        data = super().clean()
        if data.get("state") in ("Approved", "Declined", "Resolved") and not data.get(
            "reply"
        ):
            self.add_error("reply", "Explain the decision.")
        return data


def tracking(code):
    return salted_hmac("school-ticket", code, algorithm="sha256").hexdigest()


def resolved(pk):
    t = Ticket.objects.select_related("owner").get(pk=pk)
    if (
        not t.owner
        or not t.owner.is_active
        or not t.owner.email
        or t.owner.email.lower().endswith("@example.org")
    ):
        return
    try:
        ok = send_mail(
            "Daybook request update",
            f"Request #{pk} has been updated. Sign in to Daybook and open Feedback to read the response.",
            None,
            [t.owner.email],
        )
        status = (
            (
                "Console"
                if "console" in settings.MAILERS["default"]["BACKEND"]
                else "Sent"
            )
            if ok
            else "Failed"
        )
    except (OSError, ValueError):
        status = "Failed"
    Ticket.objects.filter(pk=pk).update(mailed=status)


@allow(*EVERYONE)
@never_cache
@transaction.atomic
def feedback(r):
    admin = r.role == ADMIN
    records = (
        Ticket.objects.select_related("owner")
        .annotate(
            rank=Case(
                When(priority="Urgent", then=Value(0)),
                When(priority="High", then=Value(1)),
                default=Value(2),
            )
        )
        .order_by("rank", "-changed")
    )
    form = None
    found = None
    code = None
    if admin:
        if r.method == "POST":
            if not r.POST.get("ticket", "").isdigit():
                raise Http404
            item = get_object_or_404(
                Ticket.objects.select_for_update(), pk=r.POST["ticket"]
            )
            old = item.state
            form = Decision(r.POST, instance=item)
            if form.is_valid():
                t = form.save()
                if t.state in ("Approved", "Declined", "Resolved") and (
                    old != t.state or t.mailed == "Failed"
                ):
                    transaction.on_commit(lambda: resolved(t.pk), robust=True)
                log(r, f"Reviewed request #{t.pk}")
                messages.success(r, "Response saved.")
                return redirect(r.path)
        records = list(records)
        for t in records:
            t.edit = (
                form
                if form and form.instance.pk == t.pk
                else Decision(instance=t, auto_id=f"item_{t.pk}_%s")
            )
    else:
        records = records.filter(owner=r.user)
        if "track" in r.POST:
            found = Ticket.objects.filter(
                owner=None, tracking=tracking(r.POST["track"].strip())
            ).first()
            if not found:
                messages.error(r, "Check the anonymous tracking code.")
        form = Feedback(
            r.role, r.POST if r.method == "POST" and "track" not in r.POST else None
        )
        if form.is_valid():
            t = form.save(commit=False)
            key = secrets.token_urlsafe(20)
            t.tracking = tracking(key)
            if not form.cleaned_data["anonymous"]:
                t.owner = r.user
            t.save()
            if t.owner_id:
                messages.success(r, "Request submitted.")
                return redirect(r.path)
            code = key
            form = Feedback(r.role, None)
    return page(
        r,
        "Feedback and requests",
        "feedback",
        records=records,
        form=form,
        code=code,
        found=found,
    )


def links(r):
    qs = Guardian.objects.filter(
        child__passed=False,
        user__is_active=True,
        child__room__tutor__user__is_active=True,
    ).select_related("child__room__tutor")
    if r.role == PARENT:
        return qs.filter(user=r.user)
    return qs.filter(child__room__tutor=r.user.staff)


@allow(PARENT, TEACHER)
@never_cache
def chat(r):
    choices = links(r)
    key = r.POST.get("link") if r.method == "POST" else r.GET.get("link")
    active = (
        choices.first()
        if key is None and r.method != "POST"
        else get_object_or_404(choices, pk=key) if key and key.isdigit() else None
    )
    items = []
    if r.method == "POST" and not active:
        raise Http404
    if active:
        tutor = active.child.room.tutor
        items = Conversation.objects.filter(guardian=active, tutor=tutor).order_by(
            "created"
        )
        if r.method == "POST":
            body = r.POST.get("body", "").strip()
            if 0 < len(body) <= 2000:
                items.create(
                    guardian=active,
                    tutor=tutor,
                    from_parent=r.role == PARENT,
                    body=body,
                )
                return redirect(f"/messages/?link={active.pk}")
            messages.error(r, "Enter a message up to 2,000 characters.")
    return page(
        r,
        "Parent–teacher messages",
        "chat",
        choices=choices,
        active=active,
        items=items,
    )


def alerts(r):
    now = timezone.localdate()
    profile, _ = Profile.objects.get_or_create(user=r.user)
    feed = []

    def add(label, url, when=None):
        feed.append(
            (label, url, when, bool(when and (not profile.seen or when > profile.seen)))
        )

    for n in Notice.objects.all()[:6]:
        add(n.title, "/alerts/#news", n.posted)
    for e in Event.objects.filter(date__range=(now, now + timedelta(days=7))):
        add(f"{e.date} · {e.title}", "/alerts/#events")
    if r.role in (PARENT, TEACHER):
        for link in links(r):
            note = Conversation.objects.filter(
                guardian=link,
                tutor=link.child.room.tutor,
                from_parent=r.role == TEACHER,
            ).last()
            if note:
                add(
                    f"Message about {link.child.name}",
                    f"/messages/?link={link.pk}",
                    note.created,
                )
    if r.role in (PUPIL, PARENT):
        s = child(r)
        q = rolls().filter(student=s)
        total = q.count()
        if total and q.filter(present=True).count() * 100 < 75 * total:
            add(
                "Attendance is below 75%",
                "/family/" if r.role == PARENT else "/attendance/students/",
            )
        for c in Charge.objects.filter(student=s).prefetch_related("payment_set"):
            if c.balance:
                add(f"{c.title} · ₹{c.balance} due {c.due}", "/fees/")
        for h in (
            Homework.objects.filter(room=s.room, due__gte=now)
            .exclude(handin__student=s)
            .order_by("due")[:5]
        ):
            add(f"{h.subject} homework due {h.due}", "/work/")
    if r.role in TEAM:
        n = visible(r).filter(status="Pending").count()
        if n:
            add(f"{n} pending leave requests", "/leave/")
    tickets = (
        Ticket.objects.filter(state__in=["Open", "In review"])
        if r.role == ADMIN
        else Ticket.objects.filter(owner=r.user).exclude(state="Open")
    )
    for t in tickets.order_by("-changed")[:10]:
        add(f"{t.category} #{t.pk} · {t.state}", "/feedback/", t.changed)
    return feed, profile


@allow(*EVERYONE)
@never_cache
def notifications(r):
    items, profile = alerts(r)
    if r.method == "POST":
        profile.seen = timezone.now()
        profile.save(update_fields=["seen"])
        return redirect("/alerts/")
    if r.GET.get("count"):
        return JsonResponse({"count": sum(x[3] for x in items)})
    return page(
        r,
        "Notifications",
        "alerts",
        feed=items,
        news=Notice.objects.all()[:12],
        events=Event.objects.filter(date__gte=timezone.localdate())[:12],
    )


urls = [
    path("account/", account_view),
    path("avatar/", avatar),
    path("feedback/", feedback),
    path("messages/", chat),
    path("alerts/", notifications),
]
