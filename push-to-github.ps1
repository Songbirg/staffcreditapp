# Push to GitHub Script
# Run this in PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Push to GitHub for Netlify Deployment" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if remote exists
$remote = git remote -v 2>&1
if ($remote -match "origin") {
    Write-Host "✅ GitHub remote already configured!" -ForegroundColor Green
    Write-Host "Remote: $remote" -ForegroundColor Gray
    Write-Host ""
    
    $push = Read-Host "Push to GitHub now? (y/n)"
    if ($push -eq "y") {
        Write-Host ""
        Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
        git push origin main
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Next steps:" -ForegroundColor Cyan
            Write-Host "1. Go to your Netlify dashboard" -ForegroundColor White
            Write-Host "2. If auto-deploy is on, wait for deployment" -ForegroundColor White
            Write-Host "3. OR click 'Trigger deploy' > 'Clear cache and deploy site'" -ForegroundColor White
            Write-Host "4. Set environment variables (see DEPLOY_TO_NETLIFY_NOW.md)" -ForegroundColor White
        } else {
            Write-Host ""
            Write-Host "❌ Push failed! Check the error above." -ForegroundColor Red
            Write-Host "Common fixes:" -ForegroundColor Yellow
            Write-Host "- Run: git pull origin main" -ForegroundColor White
            Write-Host "- Or: git push -f origin main (force push)" -ForegroundColor White
        }
    }
} else {
    Write-Host "⚠️  No GitHub remote configured" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "STEP 1: Create GitHub Repository" -ForegroundColor Cyan
    Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
    Write-Host "2. Repository name: staff-credit-loans" -ForegroundColor White
    Write-Host "3. Choose Public or Private" -ForegroundColor White
    Write-Host "4. DO NOT check 'Initialize with README'" -ForegroundColor White
    Write-Host "5. Click 'Create repository'" -ForegroundColor White
    Write-Host ""
    
    $repoUrl = Read-Host "Paste your GitHub repository URL (e.g., https://github.com/username/staff-credit-loans.git)"
    
    if ($repoUrl) {
        Write-Host ""
        Write-Host "Adding remote..." -ForegroundColor Yellow
        git remote add origin $repoUrl
        
        Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
        git push -u origin main
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Next steps:" -ForegroundColor Cyan
            Write-Host "1. Go to Netlify dashboard" -ForegroundColor White
            Write-Host "2. Connect your GitHub repository (if not already)" -ForegroundColor White
            Write-Host "3. Set environment variables (see DEPLOY_TO_NETLIFY_NOW.md)" -ForegroundColor White
            Write-Host "4. Deploy!" -ForegroundColor White
        } else {
            Write-Host ""
            Write-Host "❌ Push failed! Check the error above." -ForegroundColor Red
        }
    } else {
        Write-Host ""
        Write-Host "❌ No URL provided. Exiting." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
