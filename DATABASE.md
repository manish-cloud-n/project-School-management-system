# Database design

Django creates the schema using the three migrations under portal/migrations/ and its built-in authentication, session and content-type migrations. All school tables have an integer primary key. Prefix each school model below with portal_ and lowercase it for its database name.

| Model | Data and relationships |
| --- | --- |
| School | One profile in the portal, with public logo and annual allowances |
| Standard, Section, Subject | Unique standard number or name, including a subject morning preference |
| Slot | Unique display order, start and end, unique nullable period number for teaching slots |
| Staff | Unique staff code and email, optional login, daily and weekly limits, two distinct subject references |
| Room | Unique standard and section pair, optional unique class teacher |
| Requirement | Unique standard and subject pair with required weekly count |
| Assignment | One eligible staff member per room and subject pair |
| Student | Unique admission number, room, optional login, personal fields, graduation status |
| Version | Monday date, creation and publication timestamps, one live version per Monday |
| Lesson | Version, room, staff, subject, zero-based day, one-based period and lock. Unique by version, room, day and period and separately by version, staff, day and period |
| Leave | Staff or student owner, dates, type, reason, decision, reviewer and remarks |
| Roll | Student, historical room, date, AM or PM and presence. Unique by student, day and session |
| Register | One attendance status per teacher and date, with AM or PM for half-day absences |
| Cover | Date-specific replacement linked to a lesson. Unique by date and lesson and by date, period and substitute |
| EmailCode | One challenge per account and purpose, unique browser token, keyed digest, email, creation time and failed attempts. Deleted on success. |
| Notice, Event | Public notices and announcements, calendar entries with holiday flag |
| Homework | Room, subject, task and due date |
| Mark | Score and maximum, unique per student, subject and exam |
| Exam | Timed exam for one room and subject. Room and invigilator cannot each be booked twice in the same date and period |
| Audit | Timestamped actor and action descriptions |

Principal accounts use Django superuser status. Staff and students use separate one-to-one links to auth_user. Student eligibility is rechecked from the current standard and graduation status. Passwords are stored by Django's password hashers. The portal provides no public registration or general database editor.

School settings and people are shared reference records. A version preserves lesson assignments, day, period and locks. Renaming a teacher or changing bell times affects displayed labels in earlier versions. Publication and restoration recheck the current curriculum, assignments and leave. The database enforces the two slot uniqueness constraints even if an application check is bypassed. The solver and validator enforce aggregates across rows.


Migration 0002 enforces one leave owner, ordered leave dates, valid lesson coordinates and valid attendance sessions at database level. Migration 0003 stores the session of a half-day staff absence. Run migrate on a backed-up existing database before using this version. The new account backend rechecks eligibility, so users of an earlier version should sign in again.

## Migration 0005

Guardian links one user to one child with a verified address and alert preference. AbsenceMail stores a single dispatch state per Roll. Quiz owns four-option Question rows. Attempt is unique by quiz and student. Charge stores the amount and due date per student. Payment references a charge and cashier, with a unique transaction reference. Balances are calculated from saved payments.

## Migration 0006

Profile stores preferences, avatar and last notification visit. Ticket stores questions and decisions. Anonymous tickets have no owner. Conversation is scoped to the guardian and tutor. Topic tracks class, teacher, date and completion. Resource stores the homework attachment, Handin the individual submission and Evidence the leave attachment.
