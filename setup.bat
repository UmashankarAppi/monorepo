@echo off
REM ThemeShare Monorepo Development Setup Script for Windows

echo 🚀 Starting ThemeShare Development Environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18.0.0 or higher.
    pause
    exit /b 1
)

REM Get Node.js version
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version %NODE_VERSION% detected

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo 🎉 Setup complete!
echo.
echo Available commands:
echo   npm run dev          - Start both applications
echo   npm run dev:web      - Start web app only (port 3000)
echo   npm run dev:admin    - Start admin app only (port 3001)
echo   npm run build        - Build both applications
echo   npm run start        - Start both applications in production
echo.
echo Applications will be available at:
echo   Web App:    http://localhost:3000
echo   Admin App:  http://localhost:3001
echo.
echo Happy coding! 🎯
pause