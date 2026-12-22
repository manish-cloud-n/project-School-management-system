import secrets
from smtplib import SMTPException
from django import forms
from django.conf import settings
from django.core.cache import cache
from django.core.mail import send_mail
from django.contrib.auth.forms import SetPasswordForm
from django.utils.crypto import salted_hmac, constant_time_compare
from django.views.decorators.cache import never_cache
from django.views.decorators.debug import sensitive_post_parameters
from .core import *


class Address(forms.Form):
    email = forms.EmailField(label="Registered email address")


class Enrol(Address):
    email = forms.EmailField(
        label="New recovery email (Gmail or another mailbox)",
        widget=forms.EmailInput(attrs={"autocomplete": "email"}),
    )
    password = forms.CharField(
        label="Current Daybook password",
        widget=forms.PasswordInput(attrs={"autocomplete": "current-password"}),
        strip=False,
    )


class Code(forms.Form):
    code = forms.RegexField(
        r"^[0-9]{6}$",
        label="Six-digit code",
        widget=forms.TextInput(
            attrs={
                "autocomplete": "one-time-code",
                "inputmode": "numeric",
                "maxlength": 6,
            }
        ),
    )


def digest(u, token, email, purpose, code):
    return salted_hmac(
        "daybook.email",
        repr((u.pk, u.password, u.email, token, email, purpose, code)),
        algorithm="sha256",
    ).hexdigest()


def allowed(r, address, purpose="reset"):
    key = "mail-ip:" + r.META.get("REMOTE_ADDR", "")
    cache.add(key, 0, 600)
    if cache.incr(key) > 20:
        return False
    return cache.add(
        "mail-to:" + purpose + ":" + salted_hmac("address", address).hexdigest(), 1, 60
    )


def unique_user(address):
    found = list(User.objects.filter(email__iexact=address, is_active=True)[:2])
    if len(found) == 1 and role(found[0]) and found[0].has_usable_password():
        return found[0]


def issue(r, user, email, purpose):
    token = secrets.token_hex(32)
    r.session[purpose] = token
    if not user:
        return
    code = f"{secrets.randbelow(1000000):06d}"
    with transaction.atomic():
        EmailCode.objects.filter(
            created__lt=timezone.now() - timedelta(minutes=10)
        ).delete()
        User.objects.select_for_update().get(pk=user.pk)
        EmailCode.objects.update_or_create(
            user=user,
            purpose=purpose,
            defaults=dict(
                token=token,
                digest=digest(user, token, email, purpose, code),
                email=email,
                created=timezone.now(),
                failures=0,
            ),
        )
    action = (
        "reset your password" if purpose == "reset" else "register this recovery email"
    )
    try:
        if not send_mail(
            "School portal verification",
            f"Your code to {action} is {code}. It expires in 10 minutes. Do not share it. Ignore this email if you did not request it.",
            None,
            [email],
        ):
            raise SMTPException()
    except (SMTPException, OSError, UnicodeError):
        cache.delete(
            "mail-to:"
            + purpose
            + ":"
            + salted_hmac("address", email.lower()).hexdigest()
        )
        EmailCode.objects.filter(token=token).delete()
        Audit.objects.create(
            actor="System",
            action="Recovery email delivery failed. Check SMTP settings.",
        )
        if purpose == "enrol":
            messages.error(
                r, "Email delivery failed. Check the school's mail configuration."
            )
        return False
    return True


def screen(r, title, form, help_text, button, **kw):
    return page(
        r,
        title,
        "recovery",
        form=form,
        help_text=help_text,
        button=button,
        console="console" in settings.MAILERS["default"]["BACKEND"],
        **kw,
    )


@never_cache
def request_code(r):
    form = Address(r.POST or None)
    if form.is_valid():
        address = form.cleaned_data["email"].lower()
        if not allowed(r, address):
            messages.warning(
                r,
                "Wait 60 seconds before requesting another code. Use your latest code in the browser that requested it.",
            )
        else:
            user = unique_user(address)
            issue(r, user, user.email if user else address, "reset")
        return redirect("/accounts/code/")
    return screen(
        r,
        "Forgot password?",
        form,
        "Enter the email saved for your school account. Wait one minute between requests.",
        "Send code",
    )


@allow(*ALL, PARENT)
@never_cache
@sensitive_post_parameters()
def enrol(r):
    form = Enrol(r.POST or None, initial={"email": r.user.email})
    if form.is_valid():
        email = form.cleaned_data["email"].lower()
        if not r.user.check_password(form.cleaned_data["password"]):
            form.add_error("password", "Check your current password.")
        elif (
            User.objects.filter(email__iexact=email).exclude(pk=r.user.pk).exists()
            or Staff.objects.filter(email__iexact=email).exclude(user=r.user).exists()
            or Student.objects.filter(email__iexact=email).exclude(user=r.user).exists()
        ):
            form.add_error("email", "Please use a unique email.")
        elif not allowed(r, email, "enrol"):
            form.add_error(None, "Please wait before requesting another code.")
        else:
            if issue(r, r.user, email, "enrol"):
                return redirect("/accounts/verify-email/")
    return screen(
        r,
        "Recovery email",
        form,
        "Enter your new address and current school password. The old email stays active until you confirm the six-digit code.",
        "Verify email",
    )


@never_cache
@sensitive_post_parameters()
@transaction.atomic
def verify(r, purpose="reset"):
    reset = purpose == "reset"
    if not reset and role(r.user) not in (*ALL, PARENT):
        return HttpResponseForbidden()
    back = "/accounts/password_reset/" if reset else "/accounts/email/"
    form = Code(r.POST or None)
    password = SetPasswordForm(None, r.POST or None) if reset else None
    if password is not None:
        password.fields["new_password1"].widget.attrs["autocomplete"] = "new-password"
    if form.is_valid():
        token = r.session.get(purpose, "")
        entry = (
            EmailCode.objects.select_for_update()
            .filter(
                token=token,
                purpose=purpose,
                failures__lt=5,
                created__gt=timezone.now() - timedelta(minutes=10),
            )
            .first()
        )
        if entry:
            u = User.objects.select_for_update().get(pk=entry.user_id)
            valid = (
                unique_user(entry.email) == u
                if reset
                else u == r.user
                and not User.objects.filter(email__iexact=entry.email)
                .exclude(pk=u.pk)
                .exists()
                and not Student.objects.filter(email__iexact=entry.email)
                .exclude(user=u)
                .exists()
                and not Staff.objects.filter(email__iexact=entry.email)
                .exclude(user=u)
                .exists()
            )
            if valid and constant_time_compare(
                entry.digest,
                digest(u, token, entry.email, purpose, form.cleaned_data["code"]),
            ):
                if reset:
                    password.user = u
                    if password.is_valid():
                        password.save()
                        messages.success(
                            r, "Password updated. Sign in with your new password."
                        )
                    else:
                        return screen(
                            r,
                            "Reset password",
                            form,
                            "Check your new password.",
                            "Save password",
                            password=password,
                            back=back,
                        )
                else:
                    u.email = entry.email
                    u.save(update_fields=["email"])
                    Staff.objects.filter(user=u).update(email=entry.email)
                    Student.objects.filter(user=u).update(email=entry.email)
                    Guardian.objects.filter(user=u).update(verified=entry.email)
                    messages.success(r, "Recovery email verified.")
                EmailCode.objects.filter(user=u).delete()
                r.session.pop(purpose, None)
                Audit.objects.create(
                    actor=u.username,
                    action="Password reset" if reset else "Recovery email verified",
                )
                return redirect("login" if reset else "/account/")
            entry.failures += 1
            entry.save(update_fields=["failures"])
        form.add_error(
            "code", "Invalid or expired code. After five attempts, request a new code."
        )
    return screen(
        r,
        "Reset password" if reset else "Verify email",
        form,
        "If the address is eligible, a code has been sent. Use it in this browser within 10 minutes. Wait one minute before requesting another.",
        "Save password" if reset else "Confirm email",
        password=password,
        back=back,
    )
