# ============================================================================
# COMPLETE RESOURCE LIBRARY & CTO VAULT CREATION
# ============================================================================

Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║     COMPLETE RESOURCE LIBRARY & CTO VAULT CREATION             ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Magenta
Write-Host ""

$basePath = "C:\DreamTeqSovereign\ResourceCentre"

# Create base directory
New-Item -ItemType Directory -Path $basePath -Force | Out-Null

# ============================================================================
# 1. LMS LIBRARY (Audio, Video, Print)
# ============================================================================
Write-Host "📚 Creating LMS Library..." -ForegroundColor Cyan

$lmsFolders = @(
    "lms_library\audio\training",
    "lms_library\audio\research",
    "lms_library\audio\brandkits",
    "lms_library\video\training",
    "lms_library\video\research",
    "lms_library\video\brandkits",
    "lms_library\video\youtube_content",
    "lms_library\print\training",
    "lms_library\print\research",
    "lms_library\print\brandkits",
    "lms_library\print\pdf_library"
)

foreach ($folder in $lmsFolders) {
    New-Item -ItemType Directory -Path "$basePath\$folder" -Force | Out-Null
}
Write-Host "   ✅ LMS Library created with $($lmsFolders.Count) folders" -ForegroundColor Green

# ============================================================================
# 2. MARKETING HUB
# ============================================================================
Write-Host "📊 Creating Marketing Hub..." -ForegroundColor Cyan

$marketingFolders = @(
    "marketing_hub\seo_documents",
    "marketing_hub\crm_documents",
    "marketing_hub\smm_documents",
    "marketing_hub\blogs",
    "marketing_hub\podcasts"
)

foreach ($folder in $marketingFolders) {
    New-Item -ItemType Directory -Path "$basePath\$folder" -Force | Out-Null
}
Write-Host "   ✅ Marketing Hub created with $($marketingFolders.Count) folders" -ForegroundColor Green

# ============================================================================
# 3. TENDER MANAGEMENT
# ============================================================================
Write-Host "📋 Creating Tender Management..." -ForegroundColor Cyan

$tenderFolders = @(
    "tender_management\prospective",
    "tender_management\pending",
    "tender_management\actioned",
    "tender_management\done"
)

foreach ($folder in $tenderFolders) {
    New-Item -ItemType Directory -Path "$basePath\$folder" -Force | Out-Null
}
Write-Host "   ✅ Tender Management created with $($tenderFolders.Count) folders" -ForegroundColor Green

# ============================================================================
# 4. FUNDING MANAGEMENT
# ============================================================================
Write-Host "💰 Creating Funding Management..." -ForegroundColor Cyan

$fundingFolders = @(
    "funding_management\prospective",
    "funding_management\pending",
    "funding_management\actioned",
    "funding_management\done"
)

foreach ($folder in $fundingFolders) {
    New-Item -ItemType Directory -Path "$basePath\$folder" -Force | Out-Null
}
Write-Host "   ✅ Funding Management created with $($fundingFolders.Count) folders" -ForegroundColor Green

# ============================================================================
# 5. CTO VAULT (🔒 SENSITIVE - ADMIN ONLY)
# ============================================================================
Write-Host "🔒 Creating CTO Vault (Sensitive - Admin Only)..." -ForegroundColor Red

$vaultFolders = @(
    "cto_vault🔒\source_code\dreamteq_360",
    "cto_vault🔒\source_code\titanium_erp",
    "cto_vault🔒\source_code\altovex",
    "cto_vault🔒\source_code\sinoafriq",
    "cto_vault🔒\source_code\smart_park",
    "cto_vault🔒\source_code\urban_edge",
    "cto_vault🔒\source_code\digital_den",
    "cto_vault🔒\api_keys\production",
    "cto_vault🔒\api_keys\staging",
    "cto_vault🔒\api_keys\development",
    "cto_vault🔒\legal_documents\contracts",
    "cto_vault🔒\legal_documents\agreements",
    "cto_vault🔒\legal_documents\ndas",
    "cto_vault🔒\legal_documents\compliance",
    "cto_vault🔒\financial_documents\funding",
    "cto_vault🔒\financial_documents\investor_reports",
    "cto_vault🔒\financial_documents\audited_accounts",
    "cto_vault🔒\financial_documents\tax_records",
    "cto_vault🔒\sensitive_company\board_minutes",
    "cto_vault🔒\sensitive_company\strategic_plans",
    "cto_vault🔒\sensitive_company\IP_patents",
    "cto_vault🔒\sensitive_company\disaster_recovery"
)

foreach ($folder in $vaultFolders) {
    New-Item -ItemType Directory -Path "$basePath\$folder" -Force | Out-Null
    
    # Create .htaccess or web.config to restrict access
    $protectFile = "$basePath\$folder\.htaccess"
    @"
# Restrict access to CTO Vault
AuthType Basic
AuthName "CTO VAULT - ADMIN ACCESS ONLY"
AuthUserFile C:\xampp\security\.htpasswd
Require user cto_sande
"@ | Out-File -FilePath $protectFile -Encoding UTF8 -ErrorAction SilentlyContinue
}
Write-Host "   ✅ CTO Vault created with $($vaultFolders.Count) secure folders" -ForegroundColor Green

# ============================================================================
# 6. BRANDKITS FOR ALL COMPANIES
# ============================================================================
Write-Host "🎨 Creating Brandkits for all companies..." -ForegroundColor Cyan

$brandCompanies = @(
    "dreamteq_360",
    "altovex",
    "sinoafriq",
    "smart_park",
    "urban_edge",
    "digital_den"
)

foreach ($company in $brandCompanies) {
    New-Item -ItemType Directory -Path "$basePath\brandkits_all_companies\$company\audio" -Force | Out-Null
    New-Item -ItemType Directory -Path "$basePath\brandkits_all_companies\$company\video" -Force | Out-Null
    New-Item -ItemType Directory -Path "$basePath\brandkits_all_companies\$company\print" -Force | Out-Null
    New-Item -ItemType Directory -Path "$basePath\brandkits_all_companies\$company\logos" -Force | Out-Null
}
Write-Host "   ✅ Brandkits created for $($brandCompanies.Count) companies" -ForegroundColor Green

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║     ✅ COMPLETE RESOURCE LIBRARY CREATED                        ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════════╣" -ForegroundColor Green
$totalFolders = $lmsFolders.Count + $marketingFolders.Count + $tenderFolders.Count + $fundingFolders.Count + $vaultFolders.Count + ($brandCompanies.Count * 4)
Write-Host "║  Total Folders Created: $totalFolders                                      ║" -ForegroundColor White
Write-Host "║  CTO Vault Folders: $($vaultFolders.Count) (🔒 Protected)                    ║" -ForegroundColor White
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Green