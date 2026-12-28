@echo off
setlocal
title BharatVisa Atlas - Dev Server
cd /d "%~dp0"

if not exist "node_modules" (
    echo [INFO] Dependencies not found. Running setup.bat first...
    call "%~dp0setup.bat"
    if %errorlevel% neq 0 exit /b 1
)

echo ========================================================
echo   Launching BharatVisa Atlas on http://localhost:5173
echo   Press Ctrl+C to stop the server.
echo ========================================================
echo.

start "" "http://localhost:5173"
call npm run dev
