import os
from pathlib import Path
from urllib.parse import urlparse
from django.conf import settings
from django.db import connection
from django.db.models import Q
from django.http import FileResponse, Http404, HttpResponseForbidden
from django.shortcuts import get_object_or_404, redirect
from django.urls import path
from django.views.decorators.cache import never_cache
from .core import *
from .models import CoverRequest, Evidence, FileUpload, Handin, LoginActivity, Resource

ALLOWED_EXTS = {".pdf", ".jpg", ".jpeg", ".png", ".docx", ".xlsx"}
MAX_SIZE = 10 * 1024 * 1024  # 10 MB

MAGIC_HEADERS = {
    ".pdf": (b"%PDF-",),
    ".jpg": (b"\xff\xd8\xff",),
    ".jpeg": (b"\xff\xd8\xff",),
    ".png": (b"\x89PNG\r\n\x1a\n",),
    ".docx": (b"PK\x03\x04",),
    ".xlsx": (b"PK\x03\x04",),
}


def _validate_upload(f):
    ext = Path(f.name).suffix.lower()
    if ext not in ALLOWED_EXTS:
        raise ValidationError("Allowed file types: PDF, JPG, PNG, DOCX, or XLSX.")
    if f.size > MAX_SIZE:
        raise ValidationError("Maximum file size is 10 MB.")
    head = f.read(8)
    f.seek(0)
    if not any(head.startswith(sig) for sig in MAGIC_HEADERS[ext]):
        raise ValidationError("File contents do not match the file extension.")


def _visible_uploads(r):
    qs = FileUpload.objects.select_related("room__standard", "room__section", "subject", "uploaded_by")
    if r.role == PUPIL:
        return qs.filter(Q(room__isnull=True) | Q(room=r.user.student.room))
    return qs


@allow(*ALL)
def uploads_hub(r):
    tab = r.GET.get("tab", "library")
    cat = r.GET.get("category", "").strip()
    room_id = r.GET.get("room", "").strip()
    q = r.GET.get("q", "").strip()

    if r.method == "POST":
        if r.role not in TEAM:
            return HttpResponseForbidden("Only Principal and Staff can upload shared files.")
        f = r.FILES.get("file")
        title = r.POST.get("title", "").strip()[:160]
        category = r.POST.get("category", "Study Material").strip()
        valid_cats = {c[0] for c in FileUpload.CATEGORIES}
        if category not in valid_cats:
            category = "Other"
        if not f:
            messages.error(r, "Select or drop a file to upload.")
            return redirect("/uploads/")
        try:
            _validate_upload(f)
        except ValidationError as exc:
            messages.error(r, exc.messages[0])
            return redirect("/uploads/")

        room = Room.objects.filter(pk=int(r.POST["room"])).first() if r.POST.get("room", "").isdigit() else None
        subject = Subject.objects.filter(pk=int(r.POST["subject"])).first() if r.POST.get("subject", "").isdigit() else None
        rec = FileUpload.objects.create(
            title=title or Path(f.name).stem[:160],
            category=category,
            file=f,
            original_name=Path(f.name).name[:200],
            size_bytes=f.size,
            room=room,
            subject=subject,
            uploaded_by=r.user,
        )
        log(r, f"Uploaded file '{rec.title}' ({rec.original_name})")
        messages.success(r, f"Uploaded '{rec.title}' and saved to database.")
        return redirect("/uploads/")

    files_qs = _visible_uploads(r)
    if cat:
        files_qs = files_qs.filter(category=cat)
    if room_id.isdigit():
        files_qs = files_qs.filter(room_id=int(room_id))
    if q:
        files_qs = files_qs.filter(Q(title__icontains=q) | Q(original_name__icontains=q))
    files = list(files_qs[:120])

    # Homework resources & submissions
    res_qs = Resource.objects.select_related("homework__room", "homework__subject")
    handin_qs = Handin.objects.select_related("homework__room", "homework__subject", "student")
    if r.role == PUPIL:
        res_qs = res_qs.filter(homework__room=r.user.student.room)
        handin_qs = handin_qs.filter(student=r.user.student)
    elif r.role == TEACHER:
        res_qs = res_qs.filter(
            Q(homework__room__tutor=r.user.staff)
            | Q(homework__room__assignment__staff=r.user.staff, homework__room__assignment__subject=m.F("homework__subject"))
        ).distinct()
        handin_qs = handin_qs.filter(
            Q(homework__room__tutor=r.user.staff)
            | Q(homework__room__assignment__staff=r.user.staff, homework__room__assignment__subject=m.F("homework__subject"))
        ).distinct()

    evidences = []
    if r.role in TEAM:
        ev_qs = Evidence.objects.select_related("leave__staff", "leave__student")
        if r.role == TEACHER:
            ev_qs = ev_qs.filter(Q(leave__staff=r.user.staff) | Q(leave__student__room__tutor=r.user.staff))
        evidences = list(ev_qs[:60])

    return page(
        r,
        "File uploads & library",
        "uploads",
        tab=tab,
        files=files,
        resources=list(res_qs[:60]),
        handins=list(handin_qs[:60]),
        evidences=evidences,
        categories=[c[0] for c in FileUpload.CATEGORIES],
        rooms=list(Room.objects.select_related("standard", "section").all()),
        subjects=list(Subject.objects.all()),
        cat=cat,
        room_id=room_id,
        q=q,
        counts={
            "library": _visible_uploads(r).count(),
            "homework": res_qs.count() + handin_qs.count(),
            "evidence": len(evidences),
        },
    )


@allow(*ALL)
@never_cache
def upload_download(r, pk):
    rec = get_object_or_404(_visible_uploads(r), pk=pk)
    inline = r.GET.get("inline") == "1" and (rec.is_image or rec.original_name.lower().endswith(".pdf"))
    try:
        resp = FileResponse(rec.file.open("rb"), as_attachment=not inline, filename=rec.original_name)
        return resp
    except FileNotFoundError:
        raise Http404


@allow(*TEAM)
@require_POST
def upload_delete(r, pk):
    rec = get_object_or_404(FileUpload, pk=pk)
    if r.role != ADMIN and rec.uploaded_by_id != r.user.pk:
        return HttpResponseForbidden("Only the uploader or Principal can delete this file.")
    title = rec.title
    storage = rec.file.storage
    name = rec.file.name
    rec.delete()
    if name and storage.exists(name):
        storage.delete(name)
    log(r, f"Deleted file '{title}'")
    messages.info(r, f"Removed '{title}'.")
    return redirect("/uploads/")


def _save_supabase_env(db_url, project_url=""):
    env_path = Path(settings.BASE_DIR) / ".env"
    existing = {}
    if env_path.is_file():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            existing[k.strip()] = v.strip()
    if db_url:
        existing["SUPABASE_DB_URL"] = db_url
        existing.setdefault("DB_SSLMODE", "require")
    if project_url:
        existing["SUPABASE_URL"] = project_url
    env_path.write_text("\n".join(f"{k}={v}" for k, v in existing.items()) + "\n", encoding="utf-8")


@allow(ADMIN)
def database_hub(r):
    engine = settings.DATABASES["default"]["ENGINE"]
    is_pg = "postgresql" in engine
    db_name = str(settings.DATABASES["default"]["NAME"])
    db_host = str(settings.DATABASES["default"].get("HOST", "local file"))

    test_status = None
    if r.method == "POST":
        action = r.POST.get("action")
        if action == "save_supabase":
            db_url = r.POST.get("supabase_db_url", "").strip()
            proj_url = r.POST.get("supabase_url", "").strip()
            if any("\n" in x or "\r" in x for x in (db_url, proj_url)):
                messages.error(r, "Invalid characters in connection string.")
                return redirect("/database/")
            parsed = urlparse(db_url)
            if parsed.scheme not in ("postgres", "postgresql") or not parsed.hostname:
                messages.error(r, "Enter a valid Supabase PostgreSQL URI starting with postgresql://")
                return redirect("/database/")
            # Verify live connectivity with psycopg BEFORE saving
            try:
                import psycopg
                with psycopg.connect(db_url, sslmode="require", connect_timeout=8) as conn:
                    with conn.cursor() as cur:
                        cur.execute("SELECT version();")
                        ver = cur.fetchone()[0].split(",")[0]
            except Exception as exc:
                messages.error(r, f"Could not connect to Supabase: {exc}")
                return redirect("/database/")
            _save_supabase_env(db_url, proj_url)
            log(r, f"Saved verified Supabase PostgreSQL URI ({parsed.hostname})")
            messages.success(r, f"Connected to Supabase ({ver})! Credentials saved to Daybook/.env. Restart the server and run migrate + loaddata.")
            return redirect("/database/")
        elif action == "disconnect_supabase":
            env_path = Path(settings.BASE_DIR) / ".env"
            if env_path.is_file():
                lines = [
                    ln for ln in env_path.read_text(encoding="utf-8").splitlines()
                    if not ln.strip().startswith(("SUPABASE_DB_URL=", "DATABASE_URL="))
                ]
                env_path.write_text("\n".join(lines) + ("\n" if lines else ""), encoding="utf-8")
            log(r, "Removed SUPABASE_DB_URL from .env")
            messages.info(r, "Supabase URL removed from Daybook/.env. Restart the server to use local SQLite.")
            return redirect("/database/")

    # Live DB health ping
    try:
        with connection.cursor() as cur:
            cur.execute("SELECT 1;")
            cur.fetchone()
        test_status = "Connected & healthy"
    except Exception as exc:
        test_status = f"Error: {exc}"

    table_counts = [
        ("Staff / Teachers", Staff.objects.count()),
        ("Students", Student.objects.count()),
        ("Classes / Rooms", Room.objects.count()),
        ("Timetable Lessons", Lesson.objects.count()),
        ("Attendance Rolls", Roll.objects.count()),
        ("Leave Requests", Leave.objects.count()),
        ("Cover Requests", CoverRequest.objects.count()),
        ("Login/Logout Records", LoginActivity.objects.count()),
        ("Shared File Uploads", FileUpload.objects.count()),
        ("Fee Charges", Charge.objects.count()),
        ("Fee Payments", Payment.objects.count()),
    ]
    return page(
        r,
        "Supabase & Database Hub",
        "database_hub",
        is_pg=is_pg,
        engine_label="Supabase PostgreSQL" if is_pg else "SQLite (WAL Mode)",
        db_name=db_name,
        db_host=db_host,
        test_status=test_status,
        table_counts=table_counts,
        supabase_configured=settings.SUPABASE_DB_URL_SET,
        supabase_url=settings.SUPABASE_URL,
    )


urls = [
    path("uploads/", uploads_hub),
    path("uploads/<int:pk>/download/", upload_download),
    path("uploads/<int:pk>/delete/", upload_delete),
    path("database/", database_hub),
]
