$runKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
Remove-ItemProperty -Path $runKey -Name "NovaActivityTracker" -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName "NovaActivityTracker" -Confirm:$false -ErrorAction SilentlyContinue
Get-Process -Name "NovaActivityTracker" -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "NovaActivityTracker stopped and removed from Windows startup."
