@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0unir-dependencias.ps1" %*
echo.
pause
