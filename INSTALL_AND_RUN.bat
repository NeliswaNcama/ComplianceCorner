@echo off
echo ========================================
echo Employee Compliance System Demo
echo Quick Install and Run Script
echo ========================================
echo.

echo [1/3] Installing dependencies...
echo This may take a few minutes...
echo.
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: npm install failed!
    echo Make sure Node.js is installed: https://nodejs.org
    pause
    exit /b 1
)

echo.
echo ========================================
echo [2/3] Dependencies installed successfully!
echo ========================================
echo.

echo [3/3] Starting development server...
echo.
echo The demo will open at: http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.
call npm run dev
