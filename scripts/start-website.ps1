$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$Port = 3000
$Url = "http://localhost:$Port/"
$PidFile = Join-Path $PSScriptRoot "website.pid"
$OutputLogFile = Join-Path $PSScriptRoot "website.out.log"
$ErrorLogFile = Join-Path $PSScriptRoot "website.err.log"

Set-Location $Root

function Test-Website {
  try {
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 3
    return $response.StatusCode -ge 200 -and $response.StatusCode -lt 500
  } catch {
    return $false
  }
}

function Open-Website {
  Start-Process $Url | Out-Null
}

if (Test-Website) {
  Write-Host "Website dang chay tai $Url"
  Open-Website
  exit 0
}

if (-not (Test-Path ".next\standalone\server.js")) {
  Write-Host "Chua co ban build production. Dang build website..."
  & node_modules\.bin\next.cmd build
  if ($LASTEXITCODE -ne 0) {
    throw "Build that bai. Xem loi phia tren."
  }
  & node scripts\prepare-standalone.js
}

Write-Host "Dang khoi dong website..."
$process = Start-Process `
  -FilePath "C:\Program Files\nodejs\node.exe" `
  -ArgumentList "node_modules\next\dist\bin\next", "start", "-p", "$Port" `
  -WorkingDirectory $Root `
  -RedirectStandardOutput $OutputLogFile `
  -RedirectStandardError $ErrorLogFile `
  -WindowStyle Hidden `
  -PassThru

Set-Content -Path $PidFile -Value $process.Id

for ($i = 0; $i -lt 20; $i++) {
  Start-Sleep -Milliseconds 500
  if (Test-Website) {
    Write-Host "Website da bat: $Url"
    Open-Website
    exit 0
  }
}

Write-Host "Website chua phan hoi. Log:"
if (Test-Path $OutputLogFile) {
  Get-Content $OutputLogFile -Tail 40
}
if (Test-Path $ErrorLogFile) {
  Get-Content $ErrorLogFile -Tail 40
}
exit 1
