@echo off
chcp 65001 >nul
echo Stopping Frontend Dev Server on port 2001...

powershell -NoProfile -Command ^
"$c = Get-NetTCPConnection -LocalPort 2001 -ErrorAction SilentlyContinue ^| Where-Object { $_.State -eq 'Listen' }; ^
 if ($c) { Stop-Process -Id $c.OwningProcess -Force; Write-Host 'Frontend server stopped.' } ^
 else { Write-Host 'No process found listening on port 2001.' }"

if %errorlevel% neq 0 (
    echo PowerShell method failed, falling back to netstat...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr /C:":2001 " ^| findstr /C:"LISTENING"') do (
        taskkill /F /PID %%a >nul 2>&1 && echo Frontend server stopped.
    )
)

pause