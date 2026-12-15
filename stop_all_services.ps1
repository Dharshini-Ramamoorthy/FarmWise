Get-Process -Name "java", "python" -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Output "All KisanMind services stopped."
