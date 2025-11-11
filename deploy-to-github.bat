@echo off
echo ========================================
echo ComplianceCorner - GitHub Deployment
echo ========================================
echo.

echo [Step 1/5] Checking if Git is installed...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)
echo ✓ Git is installed
echo.

echo [Step 2/5] Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo Git repository already exists, continuing...
)
echo.

echo [Step 3/5] Adding all files to Git...
git add .
echo.

echo [Step 4/5] Creating initial commit...
git commit -m "Initial commit - ComplianceCorner demo"
if %errorlevel% neq 0 (
    echo Note: Files may already be committed
)
echo.

echo ========================================
echo [Step 5/5] Ready to push to GitHub!
echo ========================================
echo.
echo NEXT STEPS:
echo.
echo 1. Go to https://github.com/NeliswaNcama
echo 2. Click "New" to create a new repository
echo 3. Name it: compliancecorner-demo
echo 4. Make it PUBLIC
echo 5. DO NOT initialize with README
echo 6. Click "Create repository"
echo.
echo 7. Copy and run these commands from GitHub:
echo.
echo    git remote add origin https://github.com/NeliswaNcama/compliancecorner-demo.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 8. Then deploy on Vercel:
echo    - Go to https://vercel.com
echo    - Sign in with GitHub
echo    - Import your repository
echo    - Click Deploy!
echo.
echo ========================================
pause
