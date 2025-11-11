# PowerShell script to generate all remaining component files
# Run this script from the compliance-demo directory

Write-Host "Generating all component files..." -ForegroundColor Green

# Create directories
$dirs = @(
    "src\components\layout",
    "src\components\ui",
    "src\components\dashboards"
)

foreach ($dir in $dirs) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force
        Write-Host "Created directory: $dir" -ForegroundColor Cyan
    }
}

Write-Host "`nAll directories created!" -ForegroundColor Green
Write-Host "`nNow creating component files..." -ForegroundColor Green
Write-Host "`nPlease wait while Claude creates the remaining files..." -ForegroundColor Yellow
