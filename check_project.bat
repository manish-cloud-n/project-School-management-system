@echo off
setlocal
cd /d "%~dp0"
set PYTHONUTF8=1
if not exist ".venv\Scripts\python.exe" (
 echo Run setup_demo.bat first.
 pause
 exit /b 1
)
if defined PGDATABASE (
 echo This shortcut checks only the local SQLite demo. See README.md for PostgreSQL.
 pause
 exit /b 1
)
set "PY=.venv\Scripts\python.exe"
"%PY%" manage.py check > check_results.txt 2>&1 || goto fail
"%PY%" manage.py migrate --check >> check_results.txt 2>&1 || goto fail
"%PY%" manage.py verify_week >> check_results.txt 2>&1 || goto fail
echo Running automated tests. Please wait.
"%PY%" manage.py test --noinput -v 2 >> check_results.txt 2>&1 || goto fail
echo ALL AUTOMATED CHECKS PASSED >> check_results.txt
type check_results.txt
pause
exit /b 0
:fail
type check_results.txt
echo Review check_results.txt for details.
pause
exit /b 1
