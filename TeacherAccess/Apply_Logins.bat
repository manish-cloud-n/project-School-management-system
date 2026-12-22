@echo off
setlocal
set PYTHONUTF8=1
cd /d "%~dp0.."
if not exist "manage.py" (
 echo Copy the entire TeacherAccess folder into Daybook beside manage.py.
 pause
 exit /b 1
)
if not exist ".venv\Scripts\python.exe" (
 echo Run setup_demo.bat first, then run this update.
 pause
 exit /b 1
)
".venv\Scripts\python.exe" "TeacherAccess\apply.py"
set "result=%errorlevel%"
pause
exit /b %result%
