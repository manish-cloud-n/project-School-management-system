"""The solver and the independent schedule validator share input data only."""

from collections import Counter, defaultdict
from datetime import timedelta
from django.db import transaction
from ortools.sat.python import cp_model
from .models import *

DAYS = range(6)
PERIODS = range(1, 9)
WEEK = ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")


class Conflict(ValueError):
    pass


def targets(rules, days):
    """Largest remainders, with a stable subject ID tie-break."""
    if days == 6 or sum(n for _, n in rules) != 48:
        return rules
    base = {s: n * days // 6 for s, n in rules}
    order = sorted(rules, key=lambda pair: (-(pair[1] * days % 6), pair[0]))
    for s, _ in order[: 8 * days - sum(base.values())]:
        base[s] += 1
    return [(s, n) for s, n in base.items() if n]


class Plan:
    def __init__(self, week, source=None):
        self.week = week
        self.closed = {
            e.date.weekday(): e.title
            for e in Event.objects.filter(
                holiday=True, date__range=(week, week + timedelta(days=5))
            )
        }
        self.days = [d for d in DAYS if d not in self.closed]
        self.summary = {}
        self.previous = (
            set(source.lesson_set.values_list("room_id", "subject_id", "day", "period"))
            if source
            else set()
        )
        self.errors = []
        self.rooms = {
            x.pk: x for x in Room.objects.select_related("standard", "section")
        }
        self.staff = Staff.objects.in_bulk()
        self.subjects = Subject.objects.in_bulk()
        self.need = {}
        self.teacher = {}
        self.locks = {}
        self.off = set()
        self.exam = {}
        self.duty_day = Counter()
        self.duty_week = Counter()
        if week.weekday() != 0:
            self.errors.append("Choose a Monday.")
        if not self.rooms:
            self.errors.append("Add classes before generating.")
        slots = list(Slot.objects.all())
        if [s.period for s in slots if s.period] != list(PERIODS) or any(
            a.end > b.start for a, b in zip(slots, slots[1:])
        ):
            self.errors.append(
                "Set eight ordered periods and remove overlapping times."
            )
        for leave in Leave.objects.filter(
            status="Approved",
            staff__isnull=False,
            start__lte=week + timedelta(days=5),
            end__gte=week,
        ):
            for d in self.days:
                if leave.start <= week + timedelta(days=d) <= leave.end:
                    self.off.add((leave.staff_id, d))
        for e in Exam.objects.filter(date__range=(week, week + timedelta(days=5))):
            if e.date.weekday() in self.closed:
                self.errors.append(f"Move {e.title} off the holiday on {e.date}.")
                continue
            key = e.invigilator_id, e.date.weekday()
            self.exam[*key, e.period] = e.room_id
            self.duty_day[key] += 1
            self.duty_week[e.invigilator_id] += 1
            if key in self.off:
                self.errors.append(
                    f"{self.staff[e.invigilator_id]} is on leave on {e.date}. Reassign exam duty P{e.period}."
                )
        for (t, d), load in self.duty_day.items():
            if load > self.staff[t].daily or self.duty_week[t] > self.staff[t].weekly:
                self.errors.append(
                    f"{self.staff[t]} exceeds workload limits from invigilation alone. Review {WEEK[d]}."
                )
        requirements = defaultdict(list)
        for x in Requirement.objects.all():
            requirements[x.standard_id].append((x.subject_id, x.periods))
        assigned = {
            (x.room_id, x.subject_id): x.staff_id for x in Assignment.objects.all()
        }
        loads = Counter()
        for c, room in self.rooms.items():
            rules = requirements[room.standard_id]
            total = sum(n for _, n in rules)
            if total != 48:
                self.errors.append(f"{room} has {total} periods. Set exactly 48.")
            rules = targets(rules, len(self.days))
            self.summary[room.standard.number] = ", ".join(
                f"{self.subjects[s]} {n}" for s, n in rules
            )
            for s, n in rules:
                self.need[c, s] = n
                t = assigned.get((c, s))
                desc = f"{room} · {self.subjects[s]}"
                if not t or not self.staff[t].teaches(s):
                    self.errors.append(f"{desc} needs a qualified teacher.")
                    continue
                self.teacher[c, s] = t
                loads[t] += n
                available = sum(
                    min(
                        2,
                        max(0, self.staff[t].daily - self.duty_day[t, d]),
                        sum(self.available(c, t, d, p) for p in PERIODS),
                    )
                    for d in self.days
                )
                if n > available:
                    self.errors.append(
                        f"{desc} requires {n}. {self.staff[t]} can teach only {available} after leave, exam duty and the twice-daily rule. Reassign this class."
                    )
        for tid, n in loads.items():
            t = self.staff[tid]
            capacity = min(
                t.weekly - self.duty_week[tid],
                sum(
                    max(0, t.daily - self.duty_day[tid, d])
                    for d in self.days
                    if (tid, d) not in self.off
                ),
            )
            if n > capacity:
                self.errors.append(
                    f"{t} needs {n} periods but can teach {capacity} this week. Redistribute {n-capacity}."
                )
        if source:
            locked_counts = Counter()
            locked_staff = Counter()
            for x in source.lesson_set.filter(locked=True, day__in=self.days):
                self.locks[x.room_id, x.day, x.period] = (x.subject_id, x.staff_id)
                locked_counts[x.room_id, x.subject_id] += 1
                locked_staff[x.staff_id, x.day] += 1
                if self.teacher.get(
                    (x.room_id, x.subject_id)
                ) != x.staff_id or not self.available(
                    x.room_id, x.staff_id, x.day, x.period
                ):
                    self.errors.append(
                        f"Unlock {self.rooms[x.room_id]} {WEEK[x.day]} P{x.period}. Assignment, leave or exam duty conflicts."
                    )

            for (c, s), n in locked_counts.items():
                if n > self.need.get((c, s), 0):
                    self.errors.append(
                        f"{self.rooms[c]} · {self.subjects[s]} has {n} locked periods, above its target. Unlock some periods."
                    )
            for (t, d), n in locked_staff.items():
                if n + self.duty_day[t, d] > self.staff[t].daily:
                    self.errors.append(
                        f"{self.staff[t]} has too many locked lessons and duties on {WEEK[d]}. Unlock periods or reassign the exam."
                    )
        # Identify minimum loads forced onto a single day after other days fill up.
        forced = Counter()
        required = Counter()
        for (c, s), t in self.teacher.items():
            daily_cap = {
                d: min(
                    2,
                    max(0, self.staff[t].daily - self.duty_day[t, d]),
                    sum(
                        self.available(c, t, d, p)
                        and self.locks.get((c, d, p), (s, t)) == (s, t)
                        for p in PERIODS
                    ),
                )
                for d in self.days
            }
            if sum(daily_cap.values()) < self.need[c, s] and source:
                self.errors.append(
                    f"{self.rooms[c]} · {self.subjects[s]} needs {self.need[c,s]} periods but only {sum(daily_cap.values())} remain after locks and availability. Release locks or change the assignment."
                )
            for d in self.days:
                minimum = max(
                    0, self.need[c, s] - sum(daily_cap.values()) + daily_cap[d]
                )
                forced[t, d] += minimum
                required[c, d] += daily_cap[d]
        for (t, d), load in forced.items():
            if load + self.duty_day[t, d] > self.staff[t].daily:
                self.errors.append(
                    f"{self.staff[t]} needs at least {load} lessons plus {self.duty_day[t,d]} exam duties on {WEEK[d]}. Reassign a class or release locks."
                )
        for (c, d), capacity in required.items():
            if capacity < 8:
                self.errors.append(
                    f"{self.rooms[c]} has capacity for only {capacity} of 8 lessons on {WEEK[d]}. Review teacher leave, duties, locks and subject coverage."
                )

    def available(self, c, t, d, p):
        return (t, d) not in self.off and (t, d, p) not in self.exam

    def check(self, lessons):
        if self.errors:
            raise Conflict("\n".join(self.errors))
        classes = set()
        teachers = set()
        counts = Counter()
        frequency = Counter()
        loads = self.duty_day.copy()
        weekly = self.duty_week.copy()
        for x in lessons:
            c, s, t, d, p = x.room_id, x.subject_id, x.staff_id, x.day, x.period
            if d not in self.days:
                raise Conflict(
                    "Calendar changed. Regenerate this week with the current holidays."
                )
            if p not in PERIODS or self.teacher.get((c, s)) != t:
                raise Conflict("Teaching assignment changed. Generate a new draft.")
            detail = f"{WEEK[d]} P{p} · {self.rooms[c]} · {self.staff[t]}"
            if (c, d, p) in classes:
                raise Conflict(f"Class clash on {detail}")
            if (t, d, p) in teachers:
                raise Conflict(f"Teacher already teaching on {detail}")
            if not self.available(c, t, d, p):
                raise Conflict(f"Leave or exam conflict on {detail}")
            if self.locks.get((c, d, p), (s, t)) != (s, t):
                raise Conflict(f"Locked period on {detail}")
            classes.add((c, d, p))
            teachers.add((t, d, p))
            counts[c, s] += 1
            frequency[c, s, d] += 1
            loads[t, d] += 1
            weekly[t] += 1
            if frequency[c, s, d] > 2:
                raise Conflict(
                    f"{self.subjects[s]} would occur three times on {detail}"
                )
            if loads[t, d] > self.staff[t].daily or weekly[t] > self.staff[t].weekly:
                raise Conflict(f"Workload limit exceeded on {detail}")
        if counts != self.need or len(classes) != 8 * len(self.days) * len(self.rooms):
            raise Conflict("Incomplete timetable or changed weekly targets.")

    def groups(self):
        # Only separate components for which no teacher is shared.
        neighbors = defaultdict(set)
        for (c, s), t in self.teacher.items():
            neighbors[t].add(c)
        left = set(self.rooms)
        while left:
            found = {min(left)}
            while True:
                previous = len(found)
                for rooms in neighbors.values():
                    if found & rooms:
                        found.update(rooms)
                if len(found) == previous:
                    break
            left -= found
            yield sorted(found)

    def solve(self, rooms):
        model = cp_model.CpModel()
        classes = defaultdict(list)
        teachers = defaultdict(list)
        weeks = defaultdict(list)
        variables = {}
        cost = []
        for (c, s), n in self.need.items():
            if c not in rooms:
                continue
            t = self.teacher[c, s]
            subject = []
            for d in self.days:
                daily = []
                for p in PERIODS:
                    v = model.new_bool_var("")
                    variables[c, s, t, d, p] = v
                    if (c, s, d, p) in self.previous:
                        cost.append(10 * (1 - v))
                        model.add_hint(v, 1)
                    classes[c, d, p].append(v)
                    teachers[t, d, p].append(v)
                    daily.append(v)
                    if not self.available(c, t, d, p):
                        model.add(v == 0)
                    if self.locks.get((c, d, p)) == (s, t):
                        model.add(v == 1)
                    if self.subjects[s].morning and p > 5:
                        cost.append(v)
                model.add(sum(daily) <= 2)
                if n >= len(self.days):
                    missing = model.new_bool_var("")
                    model.add(sum(daily) + missing >= 1)
                    cost.append(5 * missing)
                else:
                    repeat = model.new_bool_var("")
                    model.add(sum(daily) <= 1 + repeat)
                    cost.append(4 * repeat)
                subject += daily
            model.add(sum(subject) == n)
            weeks[t] += subject
        for group in classes.values():
            model.add_exactly_one(group)
        for t, week in weeks.items():
            person = self.staff[t]
            model.add(sum(week) + self.duty_week[t] <= person.weekly)
            for d in self.days:
                busy = []
                for p in PERIODS:
                    group = teachers[t, d, p]
                    model.add_at_most_one(group)
                    busy.append(sum(group) + int((t, d, p) in self.exam))
                model.add(sum(busy) <= person.daily)
                excess = model.new_int_var(0, 8, "")
                model.add(sum(busy) <= 5 + excess)
                cost.append(excess)
                for i in range(6):
                    run = model.new_bool_var("")
                    model.add(sum(busy[i : i + 3]) <= 2 + run)
                    cost.append(2 * run)
        model.minimize(sum(cost))
        solver = cp_model.CpSolver()
        solver.parameters.num_search_workers = 4
        solver.parameters.max_time_in_seconds = max(0.42, len(rooms) * 0.07)
        status = solver.solve(model)
        if status == cp_model.UNKNOWN:
            solver.parameters.max_time_in_seconds = 40
            solver.parameters.stop_after_first_solution = True
            status = solver.solve(model)
        if status not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
            names = ", ".join(str(self.rooms[c]) for c in rooms)
            if status == cp_model.INFEASIBLE:
                raise Conflict(
                    f"{names} cannot share the assigned teachers within simultaneous slots and daily caps. Review locked periods, availability and shared staff in these classes."
                )
            raise Conflict(
                f"Search time expired for {names}. Feasibility is unknown. Retry or adjust locks."
            )
        return [
            Lesson(
                room_id=c,
                subject_id=s,
                staff_id=t,
                day=d,
                period=p,
                locked=(c, d, p) in self.locks,
            )
            for (c, s, t, d, p), v in variables.items()
            if solver.value(v)
        ]


def generate(week, source=None):
    plan = Plan(week, source)
    if plan.errors:
        raise Conflict("\n".join(plan.errors))
    rows = []
    for group in plan.groups():
        rows.extend(plan.solve(group))
    with transaction.atomic():
        School.objects.select_for_update().first()
        Plan(week, source).check(rows)
        version = Version.objects.create(monday=week)
        for x in rows:
            x.version = version
        Lesson.objects.bulk_create(rows)
        return version


@transaction.atomic
def publish(v, confirmed_covers=""):
    School.objects.select_for_update().first()
    v = Version.objects.select_for_update().get(pk=v.pk)
    Plan(v.monday).check(v.lesson_set.all())
    old = Version.objects.filter(monday=v.monday, live=True).exclude(pk=v.pk)
    covers = Cover.objects.filter(lesson__version__in=old).order_by("pk")
    cover_ids = ",".join(str(i) for i in covers.values_list("pk", flat=True))
    if cover_ids:
        if confirmed_covers != cover_ids:
            raise Conflict(
                "Review the current cover duties and confirm their removal before replacing this week."
            )
        covers.delete()
    old.update(live=False)
    v.published = timezone.now()
    v.live = True
    v.save()


@transaction.atomic
def modify(pk, a, b=None, preview=False):
    School.objects.select_for_update().first()
    v = Version.objects.select_for_update().get(pk=pk)
    if v.published:
        raise Conflict(
            "Published and archived versions are read-only. Copy to a draft first."
        )
    rows = list(v.lesson_set.all())
    byid = {x.pk: x for x in rows}
    if a not in byid or b is not None and b not in byid:
        raise Conflict("Choose periods in this version.")
    x = byid[a]
    if b is None:
        x.locked = not x.locked
        x.save(update_fields=["locked"])
        return
    y = byid[b]
    if x.room_id != y.room_id or x.locked or y.locked or a == b:
        raise Conflict("Choose two distinct unlocked periods in the same class.")
    x.day, y.day = y.day, x.day
    x.period, y.period = y.period, x.period
    Plan(v.monday, v).check(rows)
    if not preview:
        v.lesson_set.filter(pk__in=[a, b]).delete()
        Lesson.objects.bulk_create([x, y])
