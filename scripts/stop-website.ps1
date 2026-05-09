$ErrorActionPreference = "Continue"

$PidFile = Join-Path $PSScriptRoot "website.pid"
$Port = 3000

function Stop-ByPidFile {
  if (-not (Test-Path $PidFile)) {
    return $false
  }

  $processId = (Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1).Trim()
  if (-not $processId) {
    Remove-Item $PidFile -ErrorAction SilentlyContinue
    return $false
  }

  $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
  if ($process) {
    Stop-Process -Id $process.Id -Force
    Write-Host "Da tat website. PID: $($process.Id)"
  }

  Remove-Item $PidFile -ErrorAction SilentlyContinue
  return $true
}

function Stop-ByPort {
  $connections = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
  $processIds = $connections | Select-Object -ExpandProperty OwningProcess -Unique

  foreach ($processId in $processIds) {
    $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
    if ($process -and $process.ProcessName -eq "node") {
      Stop-Process -Id $process.Id -Force
      Write-Host "Da tat website tren port $Port. PID: $($process.Id)"
      return $true
    }
  }

  return $false
}

$stopped = Stop-ByPidFile
if (-not $stopped) {
  $stopped = Stop-ByPort
}

if (-not $stopped) {
  Write-Host "Khong thay website dang chay tren port $Port."
}
