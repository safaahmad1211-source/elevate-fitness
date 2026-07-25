$projectRoot = "C:\Users\user\OneDrive\Desktop\Work\My website\elevate-fitness"
$backendPath = Join-Path $projectRoot "Backend"
$frontendPath = Join-Path $projectRoot "Frontend\elevate-fitness-hub"

$frontendUrl = "http://localhost:8080"
$backendUrl = "http://127.0.0.1:8000"

Write-Host "Starting Elevate Fitness..." -ForegroundColor Cyan

# Open React frontend in a new tab in the same Windows Terminal window
wt.exe -w 0 new-tab `
    --title "Elevate Frontend" `
    --startingDirectory "$frontendPath" `
    pwsh.exe -NoExit -Command "npm run dev"

# Wait briefly for Vite to start
Start-Sleep -Seconds 3

# Open the frontend in the default browser
Start-Process $frontendUrl

# Run Laravel backend in the current terminal tab
Set-Location "$backendPath"
$Host.UI.RawUI.WindowTitle = "Elevate Backend"

Write-Host "Frontend opened at $frontendUrl" -ForegroundColor Green
Write-Host "Backend starting at $backendUrl" -ForegroundColor Green

php artisan serve