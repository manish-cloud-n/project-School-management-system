from collections import defaultdict
from statistics import mean
from django import forms
from django.urls import path
from .core import *
from .family import rolls


class QuizForm(forms.ModelForm):
    class Meta:
        model = Quiz
        fields = ["title", "room", "subject", "due"]
        widgets = {"due": forms.DateInput(attrs={"type": "date"})}

    def clean_due(self):
        d = self.cleaned_data["due"]
        if d < timezone.localdate():
            raise forms.ValidationError("Select today or a future date.")
        return d


class QuestionForm(forms.ModelForm):
    class Meta:
        model = Question
        fields = ["prompt", "a", "b", "c", "d", "answer"]

    def clean(self):
        data = super().clean()
        if len({data[k].casefold() for k in "abcd" if k in data}) < 4:
            raise forms.ValidationError("Use four different choices.")
        return data


Questions = forms.formset_factory(
    QuestionForm, extra=0, min_num=1, max_num=30, validate_min=True, validate_max=True
)


def available(r):
    items = Quiz.objects.select_related(
        "room__standard", "room__section", "subject"
    ).order_by("-pk")
    if r.role == PUPIL:
        return items.filter(room=r.user.student.room)
    if r.role == TEACHER:
        return items.filter(owner=r.user)
    return items


@allow(*ALL)
def quizzes(r):
    items = list(available(r))
    if r.role == PUPIL:
        results = {a.quiz_id: a for a in Attempt.objects.filter(student=r.user.student)}
        for q in items:
            q.result = results.get(q.pk)
    return page(r, "Online quizzes", "quizzes", items=items)


@allow(*TEAM)
@transaction.atomic
def create(r):
    data = r.POST if r.method == "POST" else None
    form = QuizForm(data, initial={"due": timezone.localdate() + timedelta(days=7)})
    rooms = Room.objects.filter(standard__number__in=[10, 11, 12]).select_related(
        "section", "standard"
    )
    if r.role == TEACHER:
        rooms = rooms.filter(
            pk__in=Assignment.objects.filter(staff=r.user.staff).values("room")
        )
    form.fields["room"].queryset = rooms
    qs = Questions(data)
    if form.is_valid() and qs.is_valid():
        q = form.save(commit=False)
        if (
            r.role == TEACHER
            and not Assignment.objects.filter(
                room=q.room, subject=q.subject, staff=r.user.staff
            ).exists()
        ):
            form.add_error("subject", "Choose a subject assigned to you in this class.")
        else:
            q.owner = r.user
            q.save()
            for f in qs:
                if f.cleaned_data:
                    Question.objects.create(quiz=q, **f.cleaned_data)
            log(r, f"Published quiz {q.pk}")
            return redirect("/quizzes/")
    return page(
        r,
        "Create a quiz",
        "create_quiz",
        form=form,
        qs=qs,
        assignments=(
            Assignment.objects.filter(
                staff=r.user.staff, room__standard__number__gte=10
            ).select_related("room__standard", "room__section", "subject")
            if r.role == TEACHER
            else []
        ),
    )


@allow(*ALL)
@transaction.atomic
def take(r, pk):
    q = get_object_or_404(available(r).select_for_update(of=("self",)), pk=pk)
    if r.role in TEAM:
        if r.method == "POST":
            q.closed = not q.closed
            q.save(update_fields=["closed"])
            log(r, f"Quiz {pk} closed={q.closed}")
            return redirect(r.path)
        return page(
            r,
            q.title,
            "quiz",
            q=q,
            results=q.attempt_set.select_related("student"),
            questions=q.question_set.all(),
        )
    s = r.user.student
    result = Attempt.objects.filter(quiz=q, student=s).first()
    questions = list(q.question_set.order_by("pk"))
    if r.method == "POST":
        if result or q.closed or q.due < timezone.localdate():
            return HttpResponseForbidden("This quiz is closed or already submitted.")
        answers = [r.POST.get(f"q{x.pk}") for x in questions]
        if not questions or any(a not in list("ABCD") for a in answers):
            messages.error(r, "Choose one answer for each question.")
        else:
            score = sum(a == x.answer for a, x in zip(answers, questions))
            Attempt.objects.create(
                quiz=q, student=s, answers=answers, score=score, maximum=len(questions)
            )
            return redirect(r.path)
    return page(r, q.title, "quiz", q=q, questions=questions, result=result)


def groups(points):
    # Deterministic two-cluster k-means on percentage pairs within one standard.
    if len(points) < 3 or len(set(points)) < 2:
        return {}
    centers = [
        min(points, key=lambda x: (sum(x), x)),
        max(points, key=lambda x: (sum(x), x)),
    ]
    for _ in range(50):
        buckets = [[], []]
        labels = {}
        for x in points:
            i = min(
                range(2), key=lambda j: sum((a - b) ** 2 for a, b in zip(x, centers[j]))
            )
            labels[x] = i
            buckets[i].append(x)
        if not all(buckets):
            return {}
        updated = [tuple(map(mean, zip(*bucket))) for bucket in buckets]
        if updated == centers:
            break
        centers = updated
    if abs(sum(centers[0]) - sum(centers[1])) < 20:
        return {}
    lower = min(range(2), key=lambda i: sum(centers[i]))
    return {x: i == lower for x, i in labels.items()}


@allow(*TEAM)
def support(r):
    levels = list(Standard.objects.order_by("number").values_list("number", flat=True))
    grade = next(
        (g for g in levels if str(g) == r.GET.get("grade")),
        10 if 10 in levels else next(iter(levels), 0),
    )
    students = list(
        Student.objects.filter(room__standard__number=grade, passed=False)
        .select_related("room__section", "room__standard")
        .order_by("room__section__name", "name")
    )
    ids = [s.pk for s in students]
    scores = defaultdict(list)
    for model in [Mark, Attempt]:
        for i, n, d in model.objects.filter(
            student_id__in=ids, maximum__gt=0
        ).values_list("student_id", "score", "maximum"):
            scores[i].append(100 * n / d)
    attendance = defaultdict(list)
    for i, v in rolls().filter(student_id__in=ids).values_list("student_id", "present"):
        attendance[i].append(100 * int(v))
    points = []
    for s in students:
        s.avg = round(mean(scores[s.pk]), 1) if scores[s.pk] else None
        s.pct = round(mean(attendance[s.pk]), 1) if attendance[s.pk] else None
        s.point = (s.avg, s.pct)
        if None not in s.point:
            points.append(s.point)
    clusters = groups(points)
    for s in students:
        notes = []
        if s.avg is not None and s.avg < 50:
            notes.append("Review assessments")
        if s.pct is not None and s.pct < 75:
            notes.append("Discuss attendance")
        if clusters.get(s.point):
            notes.append("Lower peer group")
        s.flag = bool(notes)
        s.note = " · ".join(notes) or (
            "Incomplete data" if None in s.point else "No flag"
        )
    students.sort(key=lambda s: not s.flag)
    return page(
        r,
        "Student support",
        "support",
        students=students,
        levels=levels,
        grade=grade,
        clustered=bool(clusters),
        flagged=sum(s.flag for s in students),
        complete=len(points),
    )


urls = [
    path("quizzes/", quizzes),
    path("quizzes/new/", create),
    path("quizzes/<int:pk>/", take),
    path("support/", support),
]
