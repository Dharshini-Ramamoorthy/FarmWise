@echo off
taskkill /F /IM java.exe /T 2>nul
taskkill /F /IM python.exe /T 2>nul
echo All KisanMind backend services stopped.
