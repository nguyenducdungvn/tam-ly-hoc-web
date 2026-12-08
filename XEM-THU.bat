@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === XEM THU tamlyhoc.fyi tren may ===
echo.
where node >nul 2>nul
if errorlevel 1 goto nonode
for /f "tokens=1,2 delims=." %%a in ('node -v') do (
  set NMAJ=%%a
  set NMIN=%%b
)
set NMAJ=%NMAJ:v=%
node -v
set OLD=0
if %NMAJ% LSS 22 set OLD=1
if %NMAJ% EQU 22 if %NMIN% LSS 23 set OLD=1
if "%OLD%"=="1" goto oldnode
goto hasnode
:oldnode
echo Node.js tren may qua cu (can ban 22.23 tro len).
echo Hay tai Node.js ban LTS moi nhat tai:
echo     https://nodejs.org
echo Cai dat xong, dong cua so nay va bam dup XEM-THU.bat lai.
echo.
pause
exit /b 1
:nonode
echo Chua cai Node.js.
echo Hay tai Node.js ban LTS moi nhat (phien ban 22.23.4 tro len) tai:
echo     https://nodejs.org
echo Cai xong, dong cua so nay va bam dup XEM-THU.bat lai.
echo.
pause
exit /b 1
:hasnode
set NEED=0
if not exist node_modules set NEED=1
if exist node_modules if exist package-lock.json (
  powershell -NoProfile -Command "if ((Get-Item 'package-lock.json').LastWriteTime -gt (Get-Item 'node_modules').LastWriteTime) { exit 1 } else { exit 0 }"
  if errorlevel 1 set NEED=1
)
if "%NEED%"=="0" goto build
echo Dang cai thu vien (lan dau co the mat vai phut)...
call npm ci
if errorlevel 1 (
  echo npm ci loi, thu npm install...
  call npm install
  if errorlevel 1 goto fail
)
:build
echo.
echo Dang build...
call npm run build
if errorlevel 1 goto fail
echo.
echo Build xong. Trinh duyet se mo sau vai giay tai http://localhost:4321/
echo DONG CUA SO NAY DE TAT.
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 4; Start-Process http://localhost:4321/"
call npx astro preview --port 4321
pause
exit /b 0
:fail
echo.
echo CO LOI. Xem thong bao phia tren, roi chup man hinh gui cho nguoi quan ly.
pause
exit /b 1
