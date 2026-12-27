## Repository & Live Deployment

- **GitHub Repository**: [https://github.com/manish-cloud-n/project-School-management-system](https://github.com/manish-cloud-n/project-School-management-system)
- **Live Render Demo**: [https://project-school-management-system.onrender.com](https://project-school-management-system.onrender.com) *(free tier may take ~30–60s to wake up)*

## Latest Features
- Redesigned interactive homepage with dark/light mode, live database metrics, Bento grid timetable finder, live preview tabs, role carousel, timeline, and FAQ accordion.
- Aligned single-row internal dropdown navigation with mobile drawer and Tamil/English toggle.
- Role-aware floating 3D robot chatbot (`/api/assistant/`) for Principal, Teachers/Staff, Students, and Guests.
- Separate teacher usernames & passwords (`/staff-logins/`, `manage.py set_teacher_logins`) with Parent login disabled.
- Principal login/logout activity monitor (`/staff-activity/`) with SQLite WAL persistence and repeated failed-login security alerts.
- Campus analytics (`/analytics/`), Principal morning brief (`/morning-brief/`), Substitute cover requests (`/cover-requests/`), Drag-and-drop File Uploads Hub (`/uploads/`), and WAL-safe SQLite backups (`/db-backup/`).
- Supabase Auth + RLS protected routes (`/supabase/login/`, `/supabase/signup/`, `/supabase/callback/`, `/supabase/protected/`, `/api/supabase/me/`) and Database Hub (`/database/`).

## One-Click Render Deployment
1. Push this repo to GitHub (includes `render.yaml`, `Procfile`, and `build.sh`).
2. In Render, choose **New → Blueprint** and select this repository.
3. Add `SUPABASE_DB_URL`, `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY` in Render's Environment tab (optional: `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`).

# Daybook | School management for Windows

This is a single-school Django application. The demo builds a fictional school roster using the supplied Green Field School branding in your own database. The demo has 12 standards, 5 sections each, 120 teachers, 180 students and 2,880 lessons in a published Monday–Saturday week. Sample morning attendance, a staff absence, pending leave, an exam and marks are included. Every demo teacher has two subjects and assignments in both. A real teacher may have one or two subjects. A third teaching subject is rejected.

## Quick start on Windows 10 or 11

1. Install 64-bit Python 3.12 for Windows from [python.org](https://www.python.org/downloads/windows/). Include the Python launcher and pip. In Command Prompt, run `py -3.12 --version`.
2. Extract the complete ZIP to a writable location such as Documents. Open the folder containing `manage.py`. Do not run the scripts inside the ZIP.
3. Double-click `setup_demo.bat`. The first run needs internet for Python packages. It creates an isolated environment, applies migrations, seeds an empty local database, solves the full timetable and starts Django. Keep this window open.
4. Visit [https://daybook-manish-school.onrender.com/](https://daybook-manish-school.onrender.com/) in Edge or Chrome. Choose Standard 10 and Section A to see a timetable. Select **Sign in** to use the portal.
5. Press Ctrl+C to stop. On later visits, double-click `start_school.bat`. Your data remains in the project folder.

| Demo role | Username | Password | Recovery email |
| --- | --- | --- | --- |
| Principal | principal | Campus!2026P | principal@example.org |
| Teacher and 10A class teacher | teacher | Campus!2026T | t91@example.org |
| 10A student | student | Campus!2026S | S10A1@example.org |
| Parent of S10A1 | parent | Campus!2026G | parent@example.org |

These are public demo passwords. Keep this instance on localhost. For a real school, start with an empty database and skip the seed command.

### All teacher logins

Use uppercase IDs T001 through T120 as usernames except T091 (Kayalvizhi), who signs in as teacher. The principal can set an individual password under Staff → Login. The ZIP contains no plaintext staff password list.

For an existing demo, copy the entire TeacherAccess folder beside manage.py in the original project. Stop the server and double-click TeacherAccess/Apply_Logins.bat. It creates a local backup before adding missing demo accounts. The installer preserves existing usernames, changed passwords and disabled accounts. It aborts the entire operation on conflicting usernames or missing or mismatched unlinked demo records. Resume with start_school.bat. The installer is only for the fictional SQLite roster. Do not use these supplied accounts in a real school. For a fresh demo, setup_demo.bat handles the accounts already.

### Manual setup in Command Prompt

Open the extracted folder in Explorer, type `cmd` in the address bar and press Enter. Run these commands one by one.

```bat
py -3.12 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe manage.py migrate
.venv\Scripts\python.exe manage.py seed
.venv\Scripts\python.exe manage.py verify_week
.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

The seed command is atomic and refuses to run over existing users or school data. It creates the week containing the local date at installation. If a new week has begun, use **Generate** and publish the next Monday's week. All 120 demo teachers receive separate logins, along with one principal, one parent and one student. Use the **Login** action for additional staff or eligible students. If Python cannot be found, reinstall the launcher or use the full path to the Python 3.12 executable in the first command. A missing DLL when importing OR-Tools may require Microsoft's x64 Visual C++ runtime. For a busy port use `runserver 127.0.0.1:8001` and open that port instead.

### First run for a real school

Use a fresh extraction and run the manual commands through migrate. Instead of seed, run `.venv\Scripts\python.exe manage.py createsuperuser`, then start Django. Configure the school profile, standards, sections, subjects, weekly targets, timings, staff, classes, class teachers and teaching assignments in that order. Each class uses one standard and section. Create eight numbered teaching slots with separate unnumbered breaks in display order. Each standard must total 48 periods. Mark your preferred morning subjects. Add students after creating classes.

The default time zone is Asia/Kolkata. Edit TIME_ZONE in config/settings.py if required. Each installation has one school profile. The six teaching days and eight daily periods are fixed. Start/end times, break rows and the curriculum are editable.

## Five-minute demo

1. Visit the public page, choose 10 and A and download the PDF. Check the six teaching days.
2. Sign in as the principal. Open Substitutions to view the sample absence and assign an available teacher. On Sunday choose the preceding Saturday. Review two requests on Leave.
3. From Generate, select next Monday and use **Generate all classes**. Open a class, lock a lesson, try a swap and regenerate using that version as a lock source. Publish to change the homepage. Confirmed substitutions on the current week stay with that week.
4. Sign out via your username. Sign in as teacher, open the student register for 10A and load PM. Mark all present, adjust any absences and save. Select a teaching day.
5. Sign in as student and check the updated monthly report, homework and printable marks card. The staff directory and other students' cards are private.

## Walk through the application

- **Principal** can edit setup, manage staff, set teacher workload limits and teaching qualifications, issue logins and write staff attendance. Open **Setup** for all configuration tables, the activity log and backup. Search the assignment list by name or filter by class. Edit a row to change its teacher. Use **Staff → Classes** to select multiple classes for a teacher, review the assigned hours and explicitly confirm transfers. The same teacher may appear in many classes. Reassign affected rows before removing a qualification. Linked records with history are protected against destructive deletion.
- **Students** opens a searchable class directory for staff and the principal. Use **Import Excel** for the workbook template. Keep dates in YYYY-MM-DD and format admission and phone values as text. The entire import is cancelled if a row fails. Filter to one class to promote all active members, including students outside a name search. Promote Standard 12 first and work downwards to prevent double promotions. Standard 12 graduates retain history and lose login access. Set logins individually for Standards 10–12.
- **Generate** opens the timetable studio. Choose a Monday, check resources and generate all classes. The solver works on the server. Wait for the draft before closing the page. Use **Lock** on cells to keep them during regeneration. Choose two unlocked periods in one class to preview a swap. The server rechecks on save. Publish to update the public page. Copy a published week into a draft to edit it. Select an archived version to restore that week if it still satisfies the current rules. If a week has confirmed cover, the draft lists those duties before publication. Confirm removal only if you intend to replace and reassign them. A changed list blocks the update until reviewed again.
- **Timetable** opens the most recently published version. Select a class, teacher or internal master view. Choose PDF, XLSX, DOCX or Print. The master workbook has a sheet per class. The public home supports teacher name and class filters. Do not put personal data in notices, event titles, logos, subject labels or other public text. For non-Latin text that the standard PDF fonts cannot display, use browser Print to PDF with a suitable installed font, or use the Word or Excel export.
- **Student attendance** allows teachers to record AM and PM separately. Choose the day and class and press Load. Mark everyone present and adjust absences before saving. The monthly percentage is present sessions divided by recorded sessions. Missing registers are excluded. Use All classes and Below 75% for the school-wide list. Only the principal writes the staff register. The staff report counts each attendance status per month.
- **Leave** accepts requests with inclusive dates within one calendar year. Staff balances are calendar days including weekends within the request, initially 12 Casual and 10 Sick. The principal can edit both allowances. A class teacher can decide only their own class's student requests. The principal decides staff and student requests. Reassign a conflicting exam duty before approving leave. Approval after publication creates a daily cover need, preserving the published base week.
- **Substitutions** lists periods affected by Absent, Leave or approved full-day staff leave. For Half-day select the absent session. AM covers P1–5 and PM covers P6–8. PM is initially selected. The finder excludes teachers already busy or at their limits. Same-subject matches come first, then daily and weekly workload. A different-subject substitute supervises for one date only. This does not change the teaching assignment or add a third subject. Confirm or remove a cover and print the daily sheet. The workload report counts planned lessons, invigilation and confirmed covers.
- **Exams** schedules one period per entry with a manually selected invigilator. Invigilation reserves a separate teacher slot, including in the teacher’s own class. The application checks clashes and workload caps. The exam schedule is separate from the standard 48 weekly lessons. **Calendar** holidays rebuild published weeks and close attendance and cover. **Marks** stores score, maximum, subject and exam. Open **Card** in Students or the student's dashboard for a printable report. **Homework** and **Notices** support posting and editing.
- **Forgot password** sends a six-digit code to the unique active account matching the saved address. In local demo mode, read the code in the server terminal. To send actual mail configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and FROM_EMAIL in the server environment. Port 587 with STARTTLS is the default for SMTP. Use a verified email for each account. The username menu also provides password change and sign-out.

## Calendar and short weeks

Only the principal can add, change or remove holidays. Teachers can post ordinary events. Choose **Declare holiday**, select the date, enter a title and save. A published week is recalculated and republished as one transaction. If the solver fails, the edit is rolled back. For an unpublished week use **Generate**, choose its Monday, check the adjusted totals and publish a draft. A new holiday does not automatically publish unfinished work.

Each working day has eight periods. The engine multiplies each standard's normal subject totals by working days divided by six, rounds down and gives leftover periods to the largest fractional remainders, breaking ties by subject ID. The 48-period curriculum stays saved. Five days give 40 periods per class and 2,400 lessons across 60 classes. No automatic make-up days are created. Older drafts are retained and rechecked before publication. The solver keeps open-day locks and favours previous placements. An entire week may change.

Exams on a closure move to a nearby available date with the same invigilator, using the following week as a fallback. An infeasible change is blocked. Reopening restores lesson targets but does not reverse exam moves. Compatible covers are retained, released duties are reported, and the principal should review the substitution sheet. Holiday attendance history is retained and excluded from monthly totals. On upgrade, setup runs `manage.py sync_holidays` to reconcile older calendars. If a conflict prevents upgrade, resolve the reported issue in the copied installation and rerun setup. Keep the original backup.

## Gmail in Windows

1. Finish setup. Stop the server with Ctrl+C. In the school sender's Google account, enable 2-Step Verification. If permitted, create an [app password](https://myaccount.google.com/apppasswords). See [Google's help](https://support.google.com/accounts/answer/185833). A school administrator may disable this option.
2. Run `start_with_gmail.bat`. Enter the school sender Gmail address and its Google app password at the hidden prompt. Keep this private. The launcher authenticates over STARTTLS and keeps the credentials in this process. Repeat each time Gmail delivery is wanted. The regular local launcher defaults to console delivery.
3. While you still know your school password, sign in as principal, teacher, parent or eligible student. Click your username → **Recovery email**. Enter your individual mailbox and current school password. Type the emailed code to confirm. Demo addresses ending in example.org are fictional. Linked users verify changes in My account. Use unique verified addresses.
4. After confirming the address, sign out. Choose **Forgot password?** and enter the registered address. Enter the code in the same browser with your new password twice. It expires after ten minutes or five incorrect code attempts. Wait one minute before resending. The latest successful issue replaces the previous code. Check spam, the sender configuration and the activity log if delivery fails. Unknown and disabled accounts do not receive a code.
5. If the principal is already locked out before registering an address, the authorised server owner can stop the demo and run `.venv\Scripts\python.exe manage.py changepassword principal` from the application folder. Then register a recovery address.

Local tests use Django's test mailbox. Real deployment requires SMTP settings, secure cookies over HTTPS and a private shared rate limiter for multi-worker installations. The shipped request throttle uses Django's per-process cache.

## Tests and verification

```bat
.venv\Scripts\python.exe manage.py check
.venv\Scripts\python.exe manage.py test -v 2
.venv\Scripts\python.exe manage.py verify_week
.venv\Scripts\python.exe manage.py verify_week --id 1
```

Tests create a separate test database. The last command checks a specific version against current settings and approved leave. The independent checker will flag a previously published week if a new leave conflicts with its base lessons. The daily cover sheet handles that date separately.

The CP-SAT solver creates Boolean teaching decisions for class, subject, assigned teacher, day and period. It separates connected groups only when no teacher is shared. Every group must succeed before the application saves a single school-wide draft. The validator rechecks coverage, qualifications, conflicts, limits, weekly targets, leave and locks. A small time budget prioritises usable schedules. There is a longer retry for unknown feasibility. Preferences are best effort and optimality is not guaranteed. A teacher assigned 12 periods of a subject in one class must teach it twice on all six days. If that teacher takes a day of leave before generation, reassign that subject for the week or revise the curriculum. The application never silently drops a required lesson.

## PostgreSQL and deployment

Create an empty PostgreSQL database and a dedicated owner. In the same Command Prompt used for Django set PGDATABASE, PGUSER, PGPASSWORD, PGHOST and PGPORT. For example, use `set PGDATABASE=school`, `set PGUSER=school_owner`, `set PGHOST=127.0.0.1` and `set PGPORT=5432`. Provide the password privately in the environment. Run migrate and create the principal as described above. Changing these variables selects the database. It does not copy SQLite data. The PostgreSQL test user requires permission to create a separate test database.

Before any internet deployment, remove demo data, use a protected random SECRET_KEY, set DEBUG=0 and ALLOWED_HOSTS to a comma-separated host list, configure HTTPS and a production WSGI/ASGI service, collect static files, restrict private uploads, verify email delivery and apply login rate limiting at the edge. Review permissions, school privacy obligations, retention and restore procedures. Run `manage.py check --deploy` under the intended configuration. The bundled development server and console mailer are for local use.

### Backups

The principal's **Setup → Back up database** streams a SQLite snapshot or a Django JSON logical export on PostgreSQL. The JSON export excludes sessions and generated permissions. Treat all backups as sensitive. Copy private_uploads separately for photos and logos. Test recovery on a separate installation. For SQLite stop the target server and restore a copy as db.sqlite3. For PostgreSQL migrate a new empty target database and run `manage.py loaddata school-YYYY-MM-DD.json` with the downloaded filename. Use native PostgreSQL backup procedures for disaster recovery.

## Source map

| Location | Responsibility |
| --- | --- |
| config/ | Environment settings, routes, WSGI and ASGI |
| portal/models.py and portal/migrations/ | Tables, relationships and constraints |
| portal/core.py and portal/records.py | Role checks, setup, directories, import and promotion |
| portal/engine.py and portal/timetable.py | Preflight, optimisation, independent checks, editing and publication |
| portal/exports.py | PDF, Excel and Word rendering |
| portal/daily.py and portal/extras.py | Registers, leave, cover, exams, dashboards, workload, cards and backup |
| portal/templates/ and portal/static/ | Templates, local Bootstrap with MIT licence, school styling and JavaScript |
| portal/management/commands/ | Demo seed and timetable verifier |
| portal/tests.py | Automated acceptance tests |

See ARCHITECTURE.md for the folder structure and access matrix, DATABASE.md for relational design and verification/RESULTS.md for test evidence and platform limits.

## Updated dashboard

On an open school day, go to My day. Use the class or tutor search and select AM pending, PM pending or Both complete. Counts include both present and absent students. The principal can inspect each session. Teachers get quick links for taught classes and their tutor class first. Refresh after another user saves attendance. Existing attendance permissions still apply. Student accounts remain limited to active students in standards 10–12 with assigned logins.

The demo has 120 distinct fictional staff names. For a database upgrade, follow START_HERE.txt first. Existing school data stays local. Use the optional refresh_demo_names command only on a copied demo database.

## Optional frontend development

The two React builds are included. Python serves them without Node. To rebuild with Node 24, run these commands in the project folder.

    npm ci
    npm run build
    npm run build:home

Django handles the forms, user roles and data. The React components add a role guide and recovery progress. The dashboard filters run locally in the browser.

## Family and learning features

### Parent access and email

In a new demo, parent and student are linked to S10A1. With an existing database, run setup_demo.bat to migrate. As principal, use Parents to create a separate account for each child, including children below Standard 10. Confirm the guardian's identity before giving them their login. Each child has one parent account. Use a distinct email for each account. Disable a link on Parents if access should end.

For a copy of the original fictional demo only, stop the server after setup and optionally run the following once to add the sample parent, invoice, payment, quiz and marks. This adds fictional records. Skip this step for school data.

    .\.venv\Scripts\python.exe manage.py family_demo

Start with Gmail and have the parent verify their mailbox through Recovery email. The family dashboard shows the last 30 attendance sessions, totals across recorded history, marks, quiz results, upcoming homework and access to fees. The alert checkbox is on initially. A teacher saving a new absence for today or an earlier school day triggers one message per pupil, date and AM/PM session after the register is saved. Future sessions do not trigger scheduled emails. Re-saving the same absence does not send a second copy. Correcting attendance does not retract an email already sent. Unverified, inactive or opted-out recipients are skipped. No historical messages are sent just by enrolling.

Parents under the principal menu shows delivery status. Console means output in the local terminal. Sent means the mail backend accepted the message. Inbox delivery still depends on the provider. Retry failed messages there after fixing SMTP. The local demo sends synchronously after commit, so a large group can take time. For production, move delivery to a monitored background worker, enforce a private login policy, review role permissions and replace all demo accounts.

### Academic tools

- Quizzes supports active student logins in Standards 10–12. A teacher can publish 1–30 four-choice questions to an assigned class and subject and see results for their own quizzes. The principal can manage all quizzes. A quiz closes at the end of its due date or when closed manually. One final attempt is graded on the server with one point per correct answer. Parent results and support analytics include quiz scores. Official marks remain separate.
- Student support uses two-cluster k-means on all recorded assessment percentages and attendance rates in one standard. Every quiz and saved mark has equal weight. Missing measures are excluded from clustering. At least three complete records and a ten-point difference in the average of the two cluster measures are required to flag a lower group. Independent checks flag marks under 50% or attendance under 75%. This is a descriptive comparison for teacher review. It has no validated predictive accuracy. Avoid using it to make automatic decisions about students.
- Workload uses the published week. Filter by staff or load status. A daily or weekly cap breach takes priority, then 90% weekly utilisation, then below 75% of the staff mean. Counts reflect assignments and cover obligations, including original lessons when another teacher covers them.

### Fee ledger

Only the principal assigns fees and records payments. Enter amounts in rupees and use a different transaction or cash voucher reference for each payment. The system supports instalments, rejects overpayments and computes balances and overdue totals. Open each receipt to print or save as PDF in the browser. The school collects money separately. This project has no payment gateway, refund or accounting integration. Keep the demo on localhost.

## Community edition

Both RUN_GMAIL.bat and RUN_DAYBOOK.bat work from either extraction level. For an upgrade, stop the old server and copy its database, .local-key and private_uploads into the new inner Daybook folder before running setup. Keep a separate untouched backup. Migration 0006 adds new tables without changing existing credentials. The developer demo contains fictional records only.

### Account checks

Change email from My account. Enter a unique address and the current Daybook password. Confirm the six-digit code before leaving the browser. One verification and one password reset may be requested back to back. Repeat requests of the same kind have a 60-second cooldown. Changing a password clears outstanding codes. Login accepts an existing username or unique registered email. Existing staff and student records with a login show a read-only recovery email in the directory. Account edits synchronise the linked record. If a demo login is changed, any previous spreadsheet of passwords is a historical snapshot.

### Daily use

| Area | How to use it |
| --- | --- |
| School overview | Principal sees recorded attendance, balances, free teachers and the approval centre. Choose a month and download four Excel tabs. Reports are computed when opened. The activity sheet counts scheduled lessons, attendance, exams, substitutions and completed topics. |
| Feedback | Students, parents and staff submit requests. Staff can also submit teaching and timetable requests. The principal reviews status, priority and reply. Record approval here, then make any schedule changes in the studio. |
| Anonymous feedback | Save the private code shown once. Daybook stores a digest instead of an account link and sends no email. Sign in and enter the code to read the response. Avoid identifying details. Login and server access logs still exist. Named requests can receive decision emails at real account addresses. |
| Notifications | The bell polls for new messages, notices and feedback every 30 seconds while a page is visible. Open it for deadlines, low attendance, events and outstanding balances. Mark read clears dated updates. Ongoing reminders remain. |
| Messages | A linked parent and the current class tutor can exchange private messages. Refresh the thread to read replies. The principal manages links on Parents. |
| Substitutions | A constrained optimiser considers available teachers across uncovered periods, preferring subject matches and spreading additional load. A teacher or principal confirms each selection. Availability is checked again before saving. |
| Attendance | Save all present writes the current register immediately. Existing non-present entries require confirmation. Approved leave remains protected. |
| Teaching calendar | Teachers can view assigned lessons, covers, invigilation, events and planned topics for the selected week. Lesson plans groups completion by teacher, subject and class. |
| Homework files | Assign homework first. Teachers covering the class or assigned subject and the principal can attach a worksheet and review work. Students with logins upload work through the deadline. Parents see their child’s submissions. PDF/JPEG/PNG files up to 5 MB. The same formats work with leave requests. Back up private_uploads. |
| Student progress | Compare marks, quiz results and recorded monthly attendance. Guidance is based on score and attendance thresholds. Student support retains the grade-level clustering view. |
| Question papers | Add questions through Quizzes. Generate a printable random selection from the authorised bank. The separate on-screen answer key is hidden in print. No external model writes new questions. |
| ID cards | Students, parents and teachers can print their own applicable cards. The principal can choose any active student or staff member. Hall tickets list upcoming exam slots. |
| Search and assistant | Search tools and recent notices. Staff and principal can search directories. The offline assistant ranks help topics by keyword relevance. It does not send school data to an AI service. |
| Appearance | Choose dark mode or Tamil for key navigation, account controls and common headings. Detailed forms, documentation and school content retain their original language. Preferences stay in this browser. |

### Deployment limits

Use demo accounts only on localhost. Production deployment requires independent permission review, HTTPS, protected backups, a private SMTP account, shared rate limits and a proper production server. Upload checks validate size, extension and file signature only. Add malware scanning and a retention policy before admitting live school documents. Use the user-facing controls only with fictional data for demonstrations.


