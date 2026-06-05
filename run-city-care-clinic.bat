@echo off
cd /d "%~dp0"
echo Starting City Care Clinic website...
echo.
echo Keep this window open while viewing the website.
echo Open this URL in browser:
echo http://127.0.0.1:5264/
echo.
"C:\Program Files\nodejs\node.exe" serve.js
pause
