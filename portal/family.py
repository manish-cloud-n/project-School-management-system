from django import forms
from django.conf import settings
from django.contrib.auth.forms import UserCreationForm
from django.core.mail import send_mail
from django.views.decorators.debug import sensitive_post_parameters
from django.urls import path
from .core import *


def child(r):
    return r.user.guardian.child if r.role == PARENT else r.user.student


def eligible(g):
    return (
        g.alerts
        and g.user.is_active
        and g.verified
        and g.verified == g.user.email
        and not g.child.passed
    )


def deliver(pk):
    if not AbsenceMail.objects.filter(
        pk=pk, status__in=["Pending", "Failed", "Console"]
    ).update(status="Sending"):
        return
    status = "Failed"
    try:
        a = AbsenceMail.objects.select_related("roll__student__guardian__user").get(
            pk=pk
        )
        roll = a.roll
        g = getattr(roll.student, "guardian", None)
        if (
            not g
            or not eligible(g)
            or roll.present
            or Event.objects.filter(date=roll.date, holiday=True).exists()
        ):
            status = "Skipped"
        elif send_mail(
            "School attendance update",
            f"{roll.student.name} was marked absent on {roll.date} ({roll.session}). Please contact the class teacher if this is incorrect.",
            None,
            [g.verified],
        ):
            status = (
                "Console"
                if "console" in settings.MAILERS["default"]["BACKEND"]
                else "Sent"
            )
    except (OSError, UnicodeError, ValueError):
        status = "Failed"
    finally:
        AbsenceMail.objects.filter(pk=pk).update(status=status, updated=timezone.now())


def queue_absence(roll):
    g = getattr(roll.student, "guardian", None)
    if not g or not eligible(g) or roll.date > timezone.localdate():
        return
    item, created = AbsenceMail.objects.get_or_create(roll=roll)
    if created:
        transaction.on_commit(lambda: deliver(item.pk), robust=True)


class ParentForm(UserCreationForm):
    child = forms.ModelChoiceField(
        Student.objects.filter(passed=False, guardian__isnull=True).select_related(
            "room__standard", "room__section"
        )
    )

    def clean_username(self):
        name = super().clean_username()
        if User.objects.filter(username__iexact=name).exists():
            raise forms.ValidationError("Choose a unique username.")
        return name


@allow(ADMIN)
@sensitive_post_parameters()
@transaction.atomic
def families(r):
    form = ParentForm(r.POST or None)
    if r.method == "POST":
        if "retry" in r.POST:
            if not r.POST["retry"].isdigit():
                raise Http404
            item = get_object_or_404(
                AbsenceMail,
                pk=r.POST["retry"],
                status__in=["Failed", "Pending", "Console"],
            )
            transaction.on_commit(lambda: deliver(item.pk), robust=True)
            return redirect("/parents/")
        if "toggle" in r.POST:
            if not r.POST["toggle"].isdigit():
                raise Http404
            g = get_object_or_404(Guardian, pk=r.POST["toggle"])
            g.user.is_active = not g.user.is_active
            g.user.save(update_fields=["is_active"])
            log(r, f"Parent access {g.user.username}: {g.user.is_active}")
            return redirect("/parents/")
        if form.is_valid():
            g = Guardian.objects.create(
                user=form.save(), child=form.cleaned_data["child"]
            )
            log(r, f"Created parent account for {g.child.admission}")
            messages.success(
                r,
                "Account ready. Ask the parent to verify their email after signing in.",
            )
            return redirect("/parents/")
    return page(
        r,
        "Parent accounts",
        "families",
        form=form,
        parents=Guardian.objects.select_related("child", "user"),
        mail=AbsenceMail.objects.select_related("roll__student").order_by("-updated")[
            :200
        ],
    )


def rolls():
    return Roll.objects.filter(date__lte=timezone.localdate()).exclude(
        date__in=Event.objects.filter(holiday=True).values("date")
    )


@allow(PARENT)
def family(r):
    g = r.user.guardian
    s = g.child
    if r.method == "POST":
        g.alerts = "alerts" in r.POST
        g.save(update_fields=["alerts"])
        return redirect("/family/")
    history = rolls().filter(student=s).order_by("-date", "-session")
    return page(
        r,
        "Family dashboard",
        "family",
        s=s,
        g=g,
        history=history[:30],
        present=history.filter(present=True).count(),
        total=history.count(),
        marks=Mark.objects.filter(student=s).select_related("subject"),
        results=Attempt.objects.filter(student=s).select_related("quiz"),
        tasks=Homework.objects.filter(room=s.room, due__gte=timezone.localdate())
        .select_related("subject")
        .order_by("due"),
        console="console" in settings.MAILERS["default"]["BACKEND"],
    )


class ChargeForm(forms.ModelForm):
    class Meta:
        model = Charge
        fields = ["student", "title", "due", "amount"]
        widgets = {"due": forms.DateInput(attrs={"type": "date"})}

    def __init__(self, *args, **kw):
        super().__init__(*args, **kw)
        self.fields["student"].queryset = Student.objects.filter(passed=False)

    def clean_amount(self):
        value = self.cleaned_data["amount"]
        if value <= 0:
            raise forms.ValidationError("Enter a positive amount.")
        return value


class PaymentForm(forms.ModelForm):
    class Meta:
        model = Payment
        fields = ["amount", "method", "reference"]
        labels = {"reference": "Unique transaction or cash voucher ID"}

    def clean_reference(self):
        return self.cleaned_data["reference"].strip().upper()


@allow(ADMIN, PARENT, PUPIL)
@transaction.atomic
def fees(r):
    records = (
        Charge.objects.select_related("student")
        .prefetch_related("payment_set")
        .order_by("due", "pk")
    )
    form = None
    payment = None
    current = None
    if r.role != ADMIN:
        if r.method == "POST":
            return HttpResponseForbidden()
        records = records.filter(student=child(r))
    else:
        form = ChargeForm()
        if r.method == "POST":
            School.objects.select_for_update().first()
            if "charge" in r.POST:
                if not r.POST["charge"].isdigit():
                    raise Http404
                current = get_object_or_404(
                    Charge.objects.select_for_update(), pk=r.POST["charge"]
                )
                payment = PaymentForm(r.POST)
                if payment.is_valid():
                    p = payment.save(commit=False)
                    if p.amount <= 0 or p.amount > current.balance:
                        payment.add_error(
                            "amount",
                            "Enter a positive payment within the outstanding balance.",
                        )
                    else:
                        p.charge = current
                        p.cashier = r.user
                        p.save()
                        log(r, f"Payment {p.pk} on invoice {current.pk}")
                        return redirect(f"/receipt/{p.pk}/")
            else:
                form = ChargeForm(r.POST)
                if form.is_valid():
                    c = form.save()
                    log(r, f"Invoice {c.pk} created")
                    messages.success(r, "Fee assigned.")
                    return redirect("/fees/")
        elif r.GET.get("pay", "").isdigit():
            current = get_object_or_404(Charge, pk=r.GET["pay"])
            payment = PaymentForm(initial={"amount": current.balance})
    records = list(records)
    return page(
        r,
        "School fees",
        "fees",
        records=records,
        form=form,
        payment=payment,
        current=current,
        paid=sum(c.paid for c in records),
        pending=sum(c.balance for c in records),
        late=sum(c.balance for c in records if c.due < timezone.localdate()),
    )


@allow(ADMIN, PARENT, PUPIL)
def receipt(r, pk):
    p = get_object_or_404(Payment, pk=pk)
    if r.role != ADMIN and p.charge.student_id != child(r).pk:
        return HttpResponseForbidden()
    return page(r, f"Payment receipt #{p.pk:06}", "receipt", p=p)


urls = [
    path("family/", family),
    path("parents/", families),
    path("fees/", fees),
    path("receipt/<int:pk>/", receipt),
]
