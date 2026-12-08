@echo off
setlocal
cd /d "%~dp0" || goto failed

set "APP_PORT=3000"
if defined PORT set "APP_PORT=%PORT%"
set "APP_URL=http://localhost:%APP_PORT%"
curl.exe --fail --silent --max-time 2 "%APP_URL%/" | findstr /L /C:"<title>Bradsmart Phils Co</title>" >nul
if not errorlevel 1 (
  echo Bradsmart is already running. Opening %APP_URL%
  start "" "%APP_URL%"
  if errorlevel 1 goto failed
  exit /b 0
)

echo Starting Bradsmart at %APP_URL%
where node >nul 2>nul
if not errorlevel 1 (
  node server.js
  goto server_stopped
)
if exist "%ProgramFiles%\nodejs\node.exe" (
  "%ProgramFiles%\nodejs\node.exe" server.js
  goto server_stopped
)

set "ELECTRON_RUN_AS_NODE=1"
if exist "%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe" (
  start "" /b /wait "%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe" server.js
  goto server_stopped
)

echo Install Node.js 22.13 or newer to run Bradsmart.
goto failed

:server_stopped
if not errorlevel 1 exit /b 0

:failed
echo.
echo Bradsmart could not start or stopped with an error. See the message above.
pause
exit /b 1
