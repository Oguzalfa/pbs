@echo off
chcp 65001 >nul
echo ========================================
echo    PBS Projesi Otomatik Yedekleme
echo ========================================
echo.

REM Tarih formatı: YYYY-MM-DD
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /value') do set datetime=%%I
set YYYY=%datetime:~0,4%
set MM=%datetime:~4,2%
set DD=%datetime:~6,2%
set DATE=%YYYY%-%MM%-%DD%

REM Yedek klasörü oluştur
set BACKUP_DIR=%~dp0yedekler
if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"

REM ZIP dosya adı
set ZIP_NAME=pbs_backup_%DATE%_%time:~0,2%%time:~3,2%%time:~6,2%
set ZIP_NAME=%ZIP_NAME: =0%
set ZIP_PATH=%BACKUP_DIR%\%ZIP_NAME%.zip

echo Yedekleme başlatılıyor...
echo Kaynak: %~dp0
echo Hedef: %ZIP_PATH%
echo.

REM PowerShell ile ZIP oluştur
powershell -NoProfile -ExecutionPolicy Bypass -Command "Compress-Archive -Path '%~dp0*' -DestinationPath '%ZIP_PATH%' -Force -Exclude '*.zip','yedekler','node_modules','.git'"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Yedekleme başarılı!
    echo 📦 Dosya: %ZIP_PATH%
    echo.
    
    REM Dosya boyutunu göster
    for %%A in ("%ZIP_PATH%") do echo 📊 Boyut: %%~zA bytes
    
    echo.
    echo 💡 İpucu: Bu ZIP dosyasını USB veya bulut depolamaya kopyalayın.
) else (
    echo.
    echo ❌ Yedekleme başarısız!
    echo Lütfen PowerShell'in çalıştığından emin olun.
)

echo.
pause


