# ============================================================================
# DREAMTEQ MEDIA GENERATION LAUNCHER
# ============================================================================

Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     🚀 DREAMTEQ MEDIA GENERATION LAUNCHER                      ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check Python
$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "❌ Python not found!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Python: $(python --version)" -ForegroundColor Green

# Create directories
Write-Host ""
Write-Host "📁 Creating media directories..." -ForegroundColor Yellow

$dirs = @(
    "C:/DreamTeqSovereign/media_content",
    "C:/DreamTeqSovereign/media_content/urban_edge",
    "C:/DreamTeqSovereign/media_content/digital_den",
    "C:/DreamTeqSovereign/media_content/videos",
    "C:/DreamTeqSovereign/media_content/images",
    "C:/DreamTeqSovereign/media_content/thumbnails",
    "C:/DreamTeqSovereign/media_content/catalogs",
    "C:/DreamTeqSovereign/media_content/social_media",
    "C:/DreamTeqSovereign/media_content/lifestyle",
    "C:/DreamTeqSovereign/media_content/product_360",
    "C:/DreamTeqSovereign/media_content/promotional"
)

foreach ($dir in $dirs) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        Write-Host "   ✅ Created: $dir" -ForegroundColor Green
    } else {
        Write-Host "   ✅ Already exists: $dir" -ForegroundColor Green
    }
}

# Run media generation
Write-Host ""
Write-Host "🎬 Starting media generation..." -ForegroundColor Yellow
Write-Host "   This will generate 8K images and 4K videos for all products" -ForegroundColor White
Write-Host "   Estimated time: 2-3 minutes" -ForegroundColor White
Write-Host ""

python C:/DreamTeqMaster/media_generation_agent.py

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║     ✅ MEDIA GENERATION COMPLETE                               ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Check: C:/DreamTeqSovereign/media_content/" -ForegroundColor Cyan
Write-Host "🌐 Dashboard: http://localhost:8000/../DreamTeqSovereign/media_dashboard.html" -ForegroundColor Cyan
