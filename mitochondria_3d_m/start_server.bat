@echo off
REM Server launcher script for 3D Mitochondria Visualization
REM This script will start a local web server to serve the application

echo.
echo ========================================
echo   3D Mitochondria Visualization Server
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo.
    echo Please install Python from https://www.python.org
    echo Or manually run: python -m http.server 8000
    pause
    exit /b 1
)

REM Determine Python version and start server
python --version | findstr /R "3\." >nul 2>&1
if errorlevel 1 (
    echo Starting server with Python 2...
    python -m SimpleHTTPServer 8000
) else (
    echo Starting server with Python 3...
    echo.
    echo Server is running at: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
)

pause
