# Script de Deploy Automático via FTPS para Produção Oficial (Hostinger)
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

$FtpHost   = $env:ICENV_PROD_FTP_HOST
$FtpUser   = $env:ICENV_PROD_FTP_USER
$FtpPass   = $env:ICENV_PROD_FTP_PASS
$RemoteDir = if ($env:ICENV_PROD_REMOTE_DIR) { $env:ICENV_PROD_REMOTE_DIR } else { "domains/icenvsp.com.br/public_html" }

if (-not $FtpHost -or -not $FtpUser -or -not $FtpPass) {
    Write-Error "Defina ICENV_PROD_FTP_HOST, ICENV_PROD_FTP_USER e ICENV_PROD_FTP_PASS em $EnvFile ou no ambiente."
    exit 1
}

Write-Host 'Gerando build de producao - Modo Limitado...' -ForegroundColor Cyan
docker compose exec web npm run build:limited

if ($LASTEXITCODE -ne 0) {
    Write-Error 'Falha ao gerar o build de producao!'
    exit 1
}

$user = "$($FtpUser):$($FtpPass)"
$ftpBase = "ftp://$FtpHost/$RemoteDir"
$distPath = (Get-Item "dist").FullName
$failed = 0

Write-Host "Enviando arquivos para Producao na Hostinger via FTPS ($RemoteDir)..." -ForegroundColor Cyan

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
    Write-Error "Deploy de PRODUÇÃO falhou em $failed arquivo(s)."
    exit 1
}

Write-Host "Deploy de PRODUÇÃO concluído com sucesso!" -ForegroundColor Green
Write-Host "Acesse o site oficial: https://icenvsp.com.br" -ForegroundColor Yellow
