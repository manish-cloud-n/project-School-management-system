@echo off
setlocal
cd /d "%~dp0"
if exist "Daybook\manage.py" cd Daybook
if not exist "manage.py" (
 echo Please extract the complete ZIP before launching Daybook.
 pause
 exit /b 1
)
call setup_demo.bat gmail
