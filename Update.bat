@echo off
title Dao Division - Update index.html
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Please install it from https://nodejs.org
  pause
  exit /b 1
)

node inline.cjs
if errorlevel 1 (
  echo Build failed - see messages above.
  pause
  exit /b 1
)

echo.
echo Done. Refresh the browser to see your changes.
pause
