@echo off
setlocal
set PYTHONUTF8=1
cd /d "%~dp0"
if defined PGDATABASE (
 echo This demo installer uses a local SQLite database. Use the PostgreSQL guide for PGDATABASE.
 goto fail
)
if not exist ".venv\Scripts\python.exe" (
 py -3.12 -m venv .venv
 if errorlevel 1 (
  python -c "import sys; sys.exit(sys.version_info[:2] != (3,12))" || goto needpython
  python -m venv .venv || goto fail
 )
)
set "PY=.venv\Scripts\python.exe"
"%PY%" -c "import sys,struct; sys.exit(0 if sys.version_info[:2]==(3,12) and struct.calcsize('P')==8 else 1)"
if errorlevel 1 (
 echo This setup expects 64-bit Python 3.12.
 goto fail
)
"%PY%" -m pip install -r requirements.txt || goto fail
"%PY%" manage.py migrate || goto fail
"%PY%" manage.py shell -c "from django.contrib.auth.models import User; from portal.models import School; from django.core.management import call_command; call_command('seed') if not User.objects.exists() and not School.objects.exists() else print('Keeping existing school data.')" || goto fail
"%PY%" manage.py sync_holidays || goto fail
"%PY%" manage.py check || goto fail
if /I "%~1"=="gmail" (
 call start_with_gmail.bat
) else (
 call start_school.bat
)
exit /b
:needpython
echo Install Python 3.12 x64 from python.org with the Windows launcher and pip.
echo Reopen Command Prompt and check py -3.12 --version before retrying.
:fail
echo Setup stopped. Review the message above and see README.md.
pause
exit /b 1
