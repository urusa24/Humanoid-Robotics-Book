@echo off
REM Deployment script for the Physical AI & Humanoid Robotics Book (Windows)

REM This script builds the Docusaurus site and prepares it for deployment

echo Starting deployment process for Physical AI & Humanoid Robotics Book...

REM Ensure we're in the correct directory
cd /d "%~dp0"

REM Install dependencies
echo Installing dependencies...
call npm install

REM Clean previous build
echo Cleaning previous build...
if exist build rmdir /s /q build

REM Build the site
echo Building the Docusaurus site...
call npm run build

REM Check if build was successful
if %ERRORLEVEL% EQU 0 (
    echo Build successful!
    echo The site has been built in the 'build' directory
    echo You can now deploy the contents of the 'build' directory to your web server
) else (
    echo Build failed!
    exit /b 1
)

echo Deployment preparation complete!
pause