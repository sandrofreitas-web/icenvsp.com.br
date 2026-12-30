# Script de Deploy Automático via FTPS para Hostinger (Dev Web)
# Credenciais lidas de variáveis de ambiente ou .env.deploy.local (nunca hardcoded).
param (
    [string]$EnvFile = ".env.deploy.local"
)

if (Test-Path -LiteralPath $EnvFile) {
    Get-Content -LiteralPath $EnvFile | ForEach-Object {
        $line = $_.Trim()
        if (-not $line -or $line.StartsWith("#")) { return }
        $idx = $line.IndexOf("=")
        if ($idx -gt 0) {
            $k = $line.Substring(0, $idx).Trim()
            $v = $line.Substring($idx + 1).Trim().Trim('"').Trim("'")
            if (-not [Environment]::GetEnvironmentVariable($k)) {
                [Environment]::SetEnvironmentVariable($k, $v, "Process")
            }
        }
    }
}

$FtpHost = $env:ICENV_DEV_FTP_HOST
$FtpUser = $env:ICENV_DEV_FTP_USER
$FtpPass = $env:ICENV_DEV_FTP_PASS

if (-not $FtpHost -or -not $FtpUser -or -not $FtpPass) {
    Write-Error "Defina ICENV_DEV_FTP_HOST, ICENV_DEV_FTP_USER e ICENV_DEV_FTP_PASS em $EnvFile ou no ambiente."
    exit 1
}

Write-Host "Gerando build de produção..." -ForegroundColor Cyan
docker compose exec web npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Error "Falha ao gerar o build!"
    exit 1
}

$user = "$($FtpUser):$($FtpPass)"
$ftpBase = "ftp://$FtpHost"
$distPath = (Get-Item "dist").FullName
$failed = 0

Write-Host "Enviando arquivos para Hostinger via FTPS..." -ForegroundColor Cyan

Get-ChildItem -Path $distPath -Recurse -File | ForEach-Object {
    $relative = $_.FullName.Substring($distPath.Length).Replace("\", "/").TrimStart("/")
    $encodedRelative = [System.Uri]::EscapeUriString($relative)
    $url = "$ftpBase/$encodedRelative"
    Write-Host "  -> Uploading: $relative"
    curl.exe --fail --show-error --silent --ssl-reqd --ftp-create-dirs --user $user -T $_.FullName $url
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Falha no upload de: $relative (exit $LASTEXITCODE)"
        $failed++
    }
}

if ($failed -gt 0) {
    Write-Error "Deploy falhou em $failed arquivo(s)."
    exit 1
}

Write-Host "Deploy concluído com sucesso!" -ForegroundColor Green
Write-Host "Acesse: https://limegreen-salamander-658473.hostingersite.com" -ForegroundColor Yellow
