$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$projPath = Join-Path $scriptDir "NovaActivityTracker\NovaActivityTracker.csproj"
$exePath = Join-Path $scriptDir "NovaActivityTracker\bin\Release\net8.0-windows\NovaActivityTracker.exe"

Write-Host "Building NovaActivityTracker..."
dotnet build $projPath -c Release --nologo
if ($LASTEXITCODE -ne 0) { throw "Build failed." }

if (-not (Test-Path $exePath)) {
  throw "Executable not found at $exePath"
}

# 1. Registry Run key fallback
$runKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
Set-ItemProperty -Path $runKey -Name "NovaActivityTracker" -Value "`"$exePath`""
Write-Host "Registered auto-startup in $runKey"

# 2. Windows Scheduled Task (runs detached in background on logon and immediately)
$taskName = "NovaActivityTracker"
$action = New-ScheduledTaskAction -Execute $exePath
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -ExecutionTimeLimit ([TimeSpan]::Zero) `
  -MultipleInstances IgnoreNew

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null
Write-Host "Registered Windows Scheduled Task '$taskName' (AtLogOn)."

$running = Get-Process -Name "NovaActivityTracker" -ErrorAction SilentlyContinue
if (-not $running) {
  Start-ScheduledTask -TaskName $taskName
  Write-Host "Started NovaActivityTracker via Scheduled Task."
} else {
  Write-Host "NovaActivityTracker is already running."
}
