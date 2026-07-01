@echo off
chcp 65001 >nul
echo Starting Frontend Dev Server on port 2001...
cd /d "%~dp0frontend"
start "Frontend Dev Server" cmd /c "npm run dev"
echo.
echo Dev server is starting up, please wait...
echo Access URL: http://127.0.0.1:2001