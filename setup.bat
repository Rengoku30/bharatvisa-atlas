@echo off
setlocal
title BharatVisa Atlas - Setup
cd /d "%~dp0"

echo ========================================================
echo   BharatVisa Atlas - Dependency Setup
echo ========================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js LTS from https://nodejs.org/ and re-run setup.bat.
    pause
    exit /b 1
)

echo Node version:
node -v
echo.
echo Installing npm packages...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo.
echo Running verification build...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Verification build failed.
    pause
    exit /b 1
)

echo.
echo ========================================================
echo   Setup complete! Run start.bat to launch the website.
echo ========================================================
pause
