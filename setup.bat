@echo off
REM Scholarship Management App - Setup Guide for Windows

echo.
echo 🚀 Scholarship Management App - Setup Guide
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo ✅ npm version:
npm --version
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd backend
echo Installing backend dependencies...
call npm install

echo.
echo 🌱 Seeding database with sample scholarships...
echo Make sure MongoDB is running on mongodb://localhost:27017
echo.
echo To seed the database, run:
echo   node scripts\seedDatabase.js
echo.

cd ..

REM Frontend Setup
echo ⚛️  Setting up Frontend...
cd frontend
echo Installing frontend dependencies...
call npm install
cd ..

echo.
echo ✅ Setup Complete!
echo.
echo 📝 Next Steps:
echo 1. Make sure MongoDB is running
echo 2. Open terminal in backend folder and run: npm run dev
echo 3. Open another terminal in frontend folder and run: npm start
echo.
echo 🌐 Access the app at http://localhost:3000
echo.
pause
