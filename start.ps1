# Tasnim Mahmud Portfolio Website
# PowerShell Quick Start Script

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Tasnim Mahmud Portfolio Website" -ForegroundColor Cyan
Write-Host "  Quick Start Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if npx is available
$npxAvailable = Get-Command npx -ErrorAction SilentlyContinue

if ($npxAvailable) {
    Write-Host "Starting local server with npx serve..." -ForegroundColor Green
    Write-Host ""
    Write-Host "Your portfolio will be available at:" -ForegroundColor Yellow
    Write-Host "http://localhost:3000" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
    Write-Host ""
    
    npx -y serve
} else {
    Write-Host "Node.js/npx not found. Opening portfolio directly in browser..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Note: For best results, install Node.js from https://nodejs.org" -ForegroundColor Gray
    Write-Host "Then run: npx serve" -ForegroundColor Gray
    Write-Host ""
    
    Start-Process "index.html"
}
