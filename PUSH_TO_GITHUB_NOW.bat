@echo off
echo ========================================
echo Push to GitHub and Deploy to Netlify
echo ========================================
echo.
echo This script will help you push your code to GitHub
echo.
echo STEP 1: Create GitHub Repository
echo ---------------------------------
echo 1. Go to https://github.com/new
echo 2. Repository name: staff-credit-loans
echo 3. Leave it PUBLIC or choose PRIVATE
echo 4. DO NOT check "Initialize with README"
echo 5. Click "Create repository"
echo.
pause
echo.
echo STEP 2: Copy Your Repository URL
echo ---------------------------------
echo After creating, GitHub shows commands like:
echo   git remote add origin https://github.com/YOUR_USERNAME/staff-credit-loans.git
echo.
echo Copy the URL that looks like:
echo   https://github.com/YOUR_USERNAME/staff-credit-loans.git
echo.
set /p REPO_URL="Paste your GitHub repository URL here: "
echo.
echo Adding remote repository...
git remote add origin %REPO_URL%
echo.
echo Pushing to GitHub...
git push -u origin main
echo.
echo ========================================
echo Done! Your code is now on GitHub
echo ========================================
echo.
echo NEXT: Configure Netlify
echo ---------------------------------
echo 1. Go to your Netlify dashboard
echo 2. If not connected, link this GitHub repo
echo 3. Set environment variables (see DEPLOYMENT_CHECKLIST.md)
echo 4. Trigger a new deploy
echo.
pause
