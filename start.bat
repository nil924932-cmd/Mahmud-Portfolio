@echo off
echo ========================================
echo   Tasnim Mahmud Portfolio Website
echo   Quick Start Script
echo ========================================
echo.

REM Check if npx is available
where npx >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting local server with npx serve...
    echo.
    echo Your portfolio will be available at:
    echo http://localhost:3000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    npx -y serve
) else (
    REM Fallback to opening directly in browser
    echo Node.js/npx not found. Opening portfolio directly in browser...
    echo.
    echo Note: For best results, install Node.js and run 'npx serve'
    echo.
    start index.html
)
