import math, re, random
from collections import Counter
from django.urls import path
from .core import *
from .community import EVERYONE
from .family import child
from .daily import Day

GUIDES = [
    (
        "password forgot reset change login sign in email gmail otp code recovery account",
        "Open My account to change your password or verify an email. Forgot password sends a six-digit code to the saved address. In demo mode check the server terminal.",
        "/account/",
        EVERYONE,
    ),
    (
        "teacher school timetable class next lesson period schedule",
        "Open the published weekly timetable to check lessons and breaks.",
        "/table/",
        EVERYONE,
    ),
    (
        "homework submit assignments upload worksheet file",
        "Open Homework files. Students can submit PDF, PNG or JPEG files up to 5 MB through the due date.",
        "/work/",
        EVERYONE,
    ),
    (
        "marks grades progress attendance score report results",
        "View assessment scores and monthly attendance under Student progress.",
        "/progress/",
        EVERYONE,
    ),
    (
        "fee fees payment receipt balance invoice tuition",
        "Select a receipt number in the fee ledger and choose Print or save PDF.",
        "/fees/",
        (ADMIN, PUPIL, PARENT),
    ),
    (
        "leave sick holiday request approval supporting document",
        "Open Leave and choose Apply for leave. Attach a PDF or image if needed. The principal reviews requests.",
        "/leave/",
        ALL,
    ),
    (
        "teacher free absent substitution substitute cover workload",
        "Choose the date and period. Recommendations prioritise qualified teachers within their daily and weekly limits.",
        "/cover/",
        TEAM,
    ),
    (
        "complaint complaints suggestions feedback anonymous principal",
        "Submit feedback or use your private code to read a response. Anonymous requests have no email notifications.",
        "/feedback/",
        EVERYONE,
    ),
    (
        "id card hall ticket exam exams print",
        "Open ID cards and hall tickets and use Print or save PDF.",
        "/identity/",
        EVERYONE,
    ),
    (
        "quiz quizzes exam questions online test mcq",
        "Quizzes are for student accounts in Standards 10–12. Each published quiz allows one final submission.",
        "/quizzes/",
        ALL,
    ),
    (
        "parent teacher message chat contact tutor",
        "Use Messages to talk with the linked parent or class teacher.",
        "/messages/",
        (TEACHER, PARENT),
    ),
    (
        "announcement notice event holiday calendar notifications alerts",
        "Check the notification centre for school events and announcements.",
        "/alerts/",
        EVERYONE,
    ),
    (
        "monthly school report download excel overview",
        "Choose a month in School overview and select Download Excel.",
        "/overview/",
        (ADMIN,),
    ),
    (
        "syllabus plan completion topics teaching",
        "Track planned and completed topics by class and subject.",
        "/plans/",
        TEAM,
    ),
]


def match(query, role):
    docs = [x for x in GUIDES if role in x[3]]
    words = [set(d[0].split()) for d in docs]
    freq = Counter(w for row in words for w in row)
    tokens = set(re.findall(r"[a-z]+", query.lower()))

    def score(row):
        return sum(1 + math.log(len(docs) / freq[w]) for w in row & tokens) / math.sqrt(
            len(row)
        )

    i = max(range(len(words)), key=lambda j: score(words[j]))
    return (
        docs[i][1:3]
        if score(words[i])
        else (
            "Try asking about homework, attendance, passwords or the timetable.",
            "/tools/",
        )
    )


@allow(*EVERYONE)
def tools(r):
    query = r.GET.get("q", "")[:150].strip()
    hits = []
    if query:
        hits = [
            (text, url)
            for terms, text, url, roles in GUIDES
            if r.role in roles and query.lower() in terms
        ]
        if r.role in TEAM:
            hits.extend(
                (str(s), f"/progress/?student={s.pk}")
                for s in Student.objects.filter(passed=False, name__icontains=query)[
                    :12
                ]
            )
            hits.extend(
                (str(t), f"/table/?mode=teacher&teacher={t.pk}")
                for t in Staff.objects.filter(name__icontains=query)[:12]
            )
        hits.extend(
            (n.title, "/alerts/#news")
            for n in Notice.objects.filter(title__icontains=query)[:8]
        )
    question = r.POST.get("question", "")[:300]
    answer = match(question, r.role) if question else None
    if r.GET.get("search") and query:
        return JsonResponse({"rows": hits})
    return page(
        r,
        "School tools",
        "tools",
        query=query,
        hits=hits,
        answer=answer,
        question=question,
        actions=[(x[1].split(".")[0], x[2]) for x in GUIDES if r.role in x[3]],
    )


@allow(*TEAM)
def paper(r):
    qs = Question.objects.select_related(
        "quiz__subject", "quiz__room__standard", "quiz__room__section"
    )
    if r.role == TEACHER:
        qs = qs.filter(quiz__owner=r.user)
    subjects = Subject.objects.filter(pk__in=qs.values("quiz__subject"))
    rows = []
    subject = None
    if r.method == "POST" and r.POST.get("subject", "").isdigit():
        subject = get_object_or_404(subjects, pk=r.POST["subject"])
        pool = list(qs.filter(quiz__subject=subject))
        grade = r.POST.get("grade")
        if grade in ("10", "11", "12"):
            pool = [x for x in pool if str(x.quiz.room.standard.number) == grade]
        count = (
            int(r.POST["count"])
            if r.POST.get("count") in [str(n) for n in range(1, 31)]
            else 10
        )
        pool = list({x.prompt.strip().casefold(): x for x in pool}.values())
        rows = random.sample(pool, min(count, len(pool)))
        if len(rows) < count:
            messages.info(
                r, f"{len(rows)} unique questions available. Add more through Quizzes."
            )
    return page(
        r,
        "Question paper generator",
        "paper",
        subjects=subjects,
        subject=subject,
        rows=rows,
    )


@allow(TEACHER)
def calendar(r):
    d = parse(r.GET.get("date"))
    start = monday(d)
    t = r.user.staff
    week = []
    for i in range(6):
        date = start + timedelta(days=i)
        day = Day(date)
        tasks = []
        for x in day.lessons:
            if x.staff_id == t.pk:
                tasks.append(
                    (
                        x.period,
                        f"{x.room} · {x.subject}",
                        "Away" if day.away(t.pk, x.period) else "Lesson",
                    )
                )
            elif x.pk in day.covers and day.covers[x.pk].staff_id == t.pk:
                tasks.append((x.period, f"{x.room} · {x.subject}", "Cover"))
        tasks.extend(
            (x.period, x.title, "Exam duty")
            for x in Exam.objects.filter(date=date, invigilator=t)
        )
        week.append(
            (
                date,
                day.closed,
                sorted(tasks),
                Topic.objects.filter(teacher=t, date=date),
                Event.objects.filter(date=date),
            )
        )
    return page(r, "Teaching calendar", "teaching", week=week, start=start)


urls = [path("tools/", tools), path("paper/", paper), path("teaching/", calendar)]
