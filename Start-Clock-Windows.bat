@echo off
echo Starting Analog Desktop Clock...

:: Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo NodeJS is not installed! Please install it from https://nodejs.org/
    pause
    exit /b
)

:: Check if node_modules exists, install dependencies if missing
IF NOT EXIST "node_modules\" (
    echo First time setup: Installing dependencies. This might take a minute...
    call npm install
)

:: Start the dev server and automatically open the default browser
echo Starting the clock...
call npm run dev -- --open
