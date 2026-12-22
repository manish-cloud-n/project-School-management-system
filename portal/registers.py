from collections import Counter
from django.db.models import F
from .models import Room, Student, Roll, Assignment


def daily_registers(date, teacher=None):
    rooms = Room.objects.select_related("standard", "section", "tutor").order_by(
        "standard__number", "section__name"
    )
    if teacher:
        assigned = set(Assignment.objects.filter(staff=teacher).values_list("room_id", flat=True))
        rooms = [room for room in rooms if room.tutor_id == teacher.pk or room.pk in assigned]
        rooms.sort(key=lambda room: room.tutor_id != teacher.pk)
    sizes = Counter(Student.objects.filter(passed=False).values_list("room_id", flat=True))
    marks = Counter(Roll.objects.filter(
        date=date, student__passed=False, student__room_id=F("room_id")
    ).values_list("room_id", "session"))
    rows = []
    for room in rooms:
        size = sizes[room.pk]
        if size:
            progress = [(session, marks[room.pk, session]) for session in ("AM", "PM")]
            rows.append((room, size, progress, all(n == size for _, n in progress)))
    return rows
