
@echo off
title Flavour Mind AI Launcher
set "ROOT=%~dp0"

echo Starting Flavour Mind AI...

echo Starting Backend...
start "Backend" /D "%ROOT%backend" cmd.exe /k node server.js

echo Starting Python ML...
start "Python ML" /D "%ROOT%ml-service" cmd.exe /k py app.py

echo Starting React...
start "React" /D "%ROOT%frontend" cmd.exe /k npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort

echo Waiting for React Dashboard...

powershell.exe -NoProfile -Command "$ready=$false; for($i=0;$i -lt 30;$i++){try{$r=Invoke-WebRequest 'http://127.0.0.1:5173/' -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){$ready=$true;break}}catch{};Start-Sleep -Seconds 2};if($ready){Start-Process 'http://127.0.0.1:5173/dashboard'}else{Write-Host 'Dashboard not ready. Check server windows.'}"

pause
