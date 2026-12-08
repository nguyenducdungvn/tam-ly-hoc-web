@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === tamlyhoc.fyi - BAN CHAY KHONG CAN MANG ===
echo.
where node >nul 2>nul
if errorlevel 1 goto nonode
if not exist "dist\index.html" goto nodist
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process http://localhost:4321/"
node scripts\serve-offline.mjs 4321
pause
exit /b 0
:nonode
echo Chua cai Node.js. Tai ban LTS tai https://nodejs.org (can mang mot lan), cai xong chay lai file nay.
pause
exit /b 1
:nodist
echo Thieu thu muc dist (ban da dung san). Hay nho nguoi quan ly dong bo lai.
pause
exit /b 1
