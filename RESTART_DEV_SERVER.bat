@echo off
echo Stopping any running dev servers...
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo Cleaning build cache...
if exist .output rmdir /s /q .output
if exist node_modules\.vite rmdir /s /q node_modules\.vite
if exist dist rmdir /s /q dist

echo Starting dev server...
npm run dev
