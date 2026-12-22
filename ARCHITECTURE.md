# Project structure

| Location | Responsibility |
| --- | --- |
| config/ | Django settings, URLs, ASGI and WSGI entry points |
| portal/models.py and portal/migrations/ | Relational schema, changes and database constraints |
| portal/core.py, portal/auth.py and portal/recovery.py | Session role checks and authentication |
| portal/records.py | Profiles, school settings, academic records and imports |
| portal/engine.py and portal/calendar_service.py | CP-SAT constraints and independent timetable verification |
| portal/timetable.py and portal/exports.py | Drafts, locks, publication, public lookups and downloads |
| portal/daily.py and portal/extras.py | Attendance, leave, substitutions, reports and dashboards |
| portal/management/commands/ | Demo installation and verification |
| portal/templates/registration/ | Login, password change and recovery |
| portal/templates/ and portal/static/ | User interfaces, locally hosted Bootstrap, CSS and JavaScript |
| portal/tests.py and portal/test_acceptance.py | Django tests |
| verification/ | Test evidence and browser smoke checks |

See DATABASE.md for the table-by-table schema. The public pages use only the live version, public announcements, school identity, events and scheduling fields. Each authenticated request resolves an active account and enforces object ownership or an authorised role.

## Access matrix

| Operation | Principal | Teacher | Student | Public |
| --- | --- | --- | --- | --- |
| Public notices and published timetable | View | View | Own class on login | View |
| Change configuration, staff, assignments, staff accounts | Yes | No | No | No |
| Manage students and eligible logins | Yes | Yes | No | No |
| Student register | Reports | Mark and report | Own report | No |
| Staff register | Mark and report | No | No | No |
| Apply for leave | No | Self | Self | No |
| Decide staff leave | Yes | No | No | No |
| Decide student leave | Yes | Own class as tutor | No | No |
| Drafts, master schedule, publication and cover | Yes | Yes | No | No |
| Homework, marks and exams | Manage | Manage | Own or assigned class | No |
| Notices and calendar | Manage, including holidays | Manage ordinary events and notices | View | Public entries |
| Private staff photos | Yes | No | No | No |
| Private student photos | Yes | Yes | No | No |
| Activity log and database backup | Yes | No | No | No |

## Family and learning extension

portal/family.py implements parent-only monitoring, principal-only parent administration, absence delivery after attendance commit and role-scoped fee records. portal/learning.py handles quizzes, server grading and support analytics. Parents are outside the legacy staff/student access group. Their timetable is restricted to their child's class. Dashboard navigation, workload filters and formset controls are served locally.

## Community edition

community.py handles account editing, feedback, notifications and parent messages. study.py serves the role-scoped private attachments, lesson plans, progress charts and reports. tools.py handles the offline school guide, search, question paper generator and teaching calendar. daily.py uses CP-SAT for coordinated cover recommendations. The bundled plus.js provides polling, language and colour preferences, password visibility and attendance shortcuts.
