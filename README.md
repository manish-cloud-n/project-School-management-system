# Green Field School Management System (Daybook)

## Quick Start (Localhost)
```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```
Then open **[http://127.0.0.1:8000/](http://127.0.0.1:8000/)** in your browser.
*(On Windows you can also run `.\RUN_DAYBOOK.bat`.)*

## Key Routes
| Page | URL |
| :--- | :--- |
| Home | [http://127.0.0.1:8000/](http://127.0.0.1:8000/) |
| Sign in | [http://127.0.0.1:8000/accounts/login/](http://127.0.0.1:8000/accounts/login/) |
| Weekly timetable | [http://127.0.0.1:8000/table/](http://127.0.0.1:8000/table/) |
| Teacher logins (Principal) | [http://127.0.0.1:8000/staff-logins/](http://127.0.0.1:8000/staff-logins/) |
| Login & logout activity (Principal) | [http://127.0.0.1:8000/staff-activity/](http://127.0.0.1:8000/staff-activity/) |
| Analytics dashboard | [http://127.0.0.1:8000/analytics/](http://127.0.0.1:8000/analytics/) |
| Principal morning brief | [http://127.0.0.1:8000/morning-brief/](http://127.0.0.1:8000/morning-brief/) |
| Substitute cover requests | [http://127.0.0.1:8000/cover-requests/](http://127.0.0.1:8000/cover-requests/) |
| File uploads & library | [http://127.0.0.1:8000/uploads/](http://127.0.0.1:8000/uploads/) |
| Supabase & Database Hub | [http://127.0.0.1:8000/database/](http://127.0.0.1:8000/database/) |
| SQLite backups | [http://127.0.0.1:8000/db-backup/](http://127.0.0.1:8000/db-backup/) |
| Supabase Auth sign-in | [http://127.0.0.1:8000/supabase/login/](http://127.0.0.1:8000/supabase/login/) |
| Supabase protected route | [http://127.0.0.1:8000/supabase/protected/](http://127.0.0.1:8000/supabase/protected/) |
