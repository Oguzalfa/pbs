# PBS Projesi Otomatik Yedekleme Scripti (PowerShell)
# Kullanım: PowerShell'de .\yedekle.ps1 komutunu çalıştırın

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   PBS Projesi Otomatik Yedekleme" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Tarih formatı
$date = Get-Date -Format "yyyy-MM-dd_HHmmss"
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$backupDir = Join-Path $scriptPath "yedekler"

# Yedek klasörü oluştur
if (-not (Test-Path $backupDir)) {
    New-Item -ItemType Directory -Path $backupDir | Out-Null
    Write-Host "✅ Yedek klasörü oluşturuldu: $backupDir" -ForegroundColor Green
}

# ZIP dosya adı
$zipName = "pbs_backup_$date.zip"
$zipPath = Join-Path $backupDir $zipName

Write-Host "📦 Yedekleme başlatılıyor..." -ForegroundColor Yellow
Write-Host "Kaynak: $scriptPath" -ForegroundColor Gray
Write-Host "Hedef: $zipPath" -ForegroundColor Gray
Write-Host ""

# Hariç tutulacak klasörler ve dosyalar
$excludeItems = @(
    "yedekler",
    "node_modules",
    ".git",
    "*.zip",
    "dist",
    "*.log"
)

try {
    # Geçici dosya listesi oluştur
    $tempFile = [System.IO.Path]::GetTempFileName()
    Get-ChildItem -Path $scriptPath -Recurse -File | 
        Where-Object {
            $exclude = $false
            foreach ($pattern in $excludeItems) {
                if ($_.FullName -like "*$pattern*") {
                    $exclude = $true
                    break
                }
            }
            -not $exclude
        } | 
        Select-Object -ExpandProperty FullName | 
        Out-File $tempFile -Encoding UTF8

    # ZIP oluştur
    Compress-Archive -Path (Get-Content $tempFile) -DestinationPath $zipPath -Force
    
    Remove-Item $tempFile -ErrorAction SilentlyContinue

    # Dosya boyutu
    $fileSize = (Get-Item $zipPath).Length
    $fileSizeMB = [math]::Round($fileSize / 1MB, 2)

    Write-Host ""
    Write-Host "✅ Yedekleme başarılı!" -ForegroundColor Green
    Write-Host "📦 Dosya: $zipPath" -ForegroundColor Cyan
    Write-Host "📊 Boyut: $fileSizeMB MB" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "💡 İpucu: Bu ZIP dosyasını USB veya bulut depolamaya kopyalayın." -ForegroundColor Yellow
    Write-Host ""
    
    # Eski yedekleri temizle (30 günden eski)
    $cutoffDate = (Get-Date).AddDays(-30)
    Get-ChildItem -Path $backupDir -Filter "pbs_backup_*.zip" | 
        Where-Object { $_.LastWriteTime -lt $cutoffDate } | 
        ForEach-Object {
            Write-Host "🗑️  Eski yedek siliniyor: $($_.Name)" -ForegroundColor DarkGray
            Remove-Item $_.FullName -Force
        }
    
} catch {
    Write-Host ""
    Write-Host "❌ Hata: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    exit 1
}

Write-Host "Yedekleme tamamlandı. Herhangi bir tuşa basın..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")


