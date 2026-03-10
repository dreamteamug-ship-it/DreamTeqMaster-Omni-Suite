# ============================================================================
# DREAMTEQMASTER OMNI-SUITE · LAUNCH SCRIPT
# ============================================================================

Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     DREAMTEQMASTER · SOVEREIGN INTELLIGENCE HUB               ║" -ForegroundColor Cyan
Write-Host "║     Version: 2.4.1 · 29 AI Agents · Amanda AI Active         ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Navigate to project directory
cd C:\DreamTeqMaster

# Check if Python is installed
$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "❌ Python not found. Please install Python." -ForegroundColor Red
    exit
}

# Kill any existing Python servers
Get-Process -Name python* -ErrorAction SilentlyContinue | 
    Where-Object { $_.CommandLine -like "*http.server*" } | 
    Stop-Process -Force 2>$null

# Start the server
Write-Host "🚀 Starting DreamTeqMaster server..." -ForegroundColor Yellow
$job = Start-Job -ScriptBlock {
    param($dir)
    Set-Location $dir
    python -m http.server 8080
} -ArgumentList "C:\DreamTeqMaster"

if ($job.State -eq "Running") {
    Write-Host "✅ Server started on http://localhost:8080" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to start server" -ForegroundColor Red
}

Start-Sleep -Seconds 2

# Open the login page
Start-Process "http://localhost:8080/index.html"

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║     ✅ DREAMTEQMASTER IS READY                                 ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║  🔐 Login: http://localhost:8080                               ║" -ForegroundColor White
Write-Host "║  👤 Username: DREAMTEQMASTER                                   ║" -ForegroundColor White
Write-Host "║  🔑 Password: 2026                                             ║" -ForegroundColor White
Write-Host "║                                                                ║" -ForegroundColor White
Write-Host "║  🤖 Amanda AI is active and scanning                          ║" -ForegroundColor Green
Write-Host "║  🛰️ Radar scanning 47 sources                                  ║" -ForegroundColor Green
Write-Host "║  📊 Hot Business folder has top 10 opportunities              ║" -ForegroundColor Green
Write-Host "║  📱 PWA ready - install on phone                              ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Green

Write-Host ""
Write-Host "Press any key to stop server and exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Cleanup
Get-Process -Name python* -ErrorAction SilentlyContinue | 
    Where-Object { $_.CommandLine -like "*http.server*" } | 
    Stop-Process -Force 2>$null
Write-Host "👋 Server stopped" -ForegroundColor Yellow