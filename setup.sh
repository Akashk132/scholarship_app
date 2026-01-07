#!/bin/bash

echo "🚀 Scholarship Management App - Setup Guide"
echo "==========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend
echo "Installing backend dependencies..."
npm install

echo ""
echo "🌱 Seeding database with sample scholarships..."
echo "Make sure MongoDB is running on mongodb://localhost:27017"
echo ""
echo "To seed the database, run:"
echo "  node scripts/seedDatabase.js"
echo ""

cd ..

# Frontend Setup
echo "⚛️  Setting up Frontend..."
cd frontend
echo "Installing frontend dependencies..."
npm install
cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next Steps:"
echo "1. Make sure MongoDB is running"
echo "2. In backend folder: npm run dev"
echo "3. In frontend folder: npm start"
echo ""
echo "🌐 Access the app at http://localhost:3000"
