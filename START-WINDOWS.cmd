@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Please install Node.js 22 LTS from https://nodejs.org/ first.
 pause
 exit /b 1
)
if not exist node_modules\pdfjs-dist\legacy\build\pdf.mjs (
 call npm install --ignore-scripts --no-audit --no-fund
 if errorlevel 1 goto fail
)
call npm run build
if errorlevel 1 goto fail
start "" http://localhost:8080
call npm start
pause
exit /b
:fail
echo Setup failed. Check your internet connection and npm error above.
pause
