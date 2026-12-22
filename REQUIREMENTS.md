# What to check before using Daybook

| Requirement | Where to check | Evidence and boundaries |
| --- | --- | --- |
| Roles and privacy | Sign in as each demo user and try another role's pages | Ownership, CSRF, private images, denial of ineligible logins and direct access tested. Public pages include teacher names. |
| Teacher accounts | Staff → Login and Classes | 120 linked accounts. Seeded teachers have two active teaching subjects. The forms enforce a maximum of two. Existing custom passwords are preserved. |
| Classes and students | Setup, Students → Import, Promote | 60 classes, 180 demo students. Excel rollback, promotion and login restrictions tested. Promote senior classes first. |
| Weekly scheduling | Generate → Check first → Generate all classes | Solver and separate validator check every period, qualification, daily and weekly loads, leave, subject frequency, locks and invigilation. Preferences are soft. |
| Publication | Open a draft, lock, swap, publish, copy or restore | Archived versions must still meet current rules. A stale draft requires regeneration. Public users cannot open master data. |
| Files and printing | Timetable → Class, Teacher, Master | Nine combinations of PDF, Word and Excel tested. Use Print for paper copies. |
| Closures | Principal → Declare holiday or Calendar | Tested Saturday closure, exam movement, locked lessons, rollback, reopening and midweek generation. Attendance and cover close. The normal curriculum stays intact. |
| Leave and registers | Leave, Staff attendance, Student attendance | Teacher-only AM/PM student writing, principal-only staff writing, monthly reports, leave routing and half-day cover. Leave balances count calendar days. |
| Substitution | Substitutions and Workload | Subject match, workload, availability and confirmation checked. Recheck duties after calendar changes. |
| Learning and daily work | My day, Homework, Marks, Exams, Calendar, Notices | Role dashboards, report cards, exam conflicts, free staff and notices. The school selects an invigilator. Exam duty is separate from curriculum counts. |
| Password recovery | Username → Recovery email, then Forgot password | Expiry, five-attempt limit, resend, disabled accounts, session binding, changed password and replay tested. A real school mailbox is required for live delivery. |
| Recovery and audit | Setup → Activity log and database backup | Download a backup and save private uploads separately. Verify a restore on a second machine before rollout. |

## Decisions to confirm with the school

- A short week reduces actual lessons. It does not carry missed hours into another week. If the school requires 48 periods even during holidays, provide a make-up day or approve a different bell schedule first.
- Rebuilding affects the entire dated week, including earlier days. The previous timetable is archived. Declare closures ahead of time. Review changed duties, including exams, after saving.
- A leave approved after publication uses substitutions. Rebuilding can require a different teacher assignment if the approved absence makes the subject target impossible.
- Before real deployment, use a separate clean database, verified addresses, HTTPS, shared request throttling, tested backups, school-approved branding and a production server. The demo is local. Do not publish the demo credentials.

## Additional workflows

See the Family and learning features section of README.md. Run portal.test_extensions for linked-parent access, OTP enrolment, attendance mail deduplication and retry, quiz grading and permissions, support groups, overpayment checks and receipt ownership.

## Community edition checks

Run python manage.py test portal.test_community for account changes, complaint tracking, decision email, conversation access, role boundaries, teaching plans, reports, attachments and substitute suggestions. See README.md for scope and manual demonstration steps.
