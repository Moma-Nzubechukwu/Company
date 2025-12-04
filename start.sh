#!/bin/bash

# TechFlow Project - Quick Start Script
# This script helps you start both frontend and backend servers

echo "🚀 TechFlow - E-Commerce Demo for HubSpot Testing"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Install backend dependencies if needed
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend
    npm install
    cd ..
    echo "✅ Backend dependencies installed"
    echo ""
fi

# Show instructions
echo "🎯 Starting TechFlow..."
echo ""
echo "To run the application:"
echo ""
echo "1️⃣  Start the Backend Server (Terminal 1):"
echo "   cd backend"
echo "   npm start"
echo ""
echo "2️⃣  Start the Frontend Server (Terminal 2):"
echo "   python -m http.server 8000"
echo "   OR"
echo "   npx http-server"
echo ""
echo "3️⃣  Open in Browser:"
echo "   http://localhost:8000"
echo ""
echo "4️⃣  Backend will run on:"
echo "   http://localhost:5000"
echo ""
echo "📚 Documentation:"
echo "   - SETUP.md - Complete setup guide"
echo "   - README.md - Frontend documentation"
echo "   - backend/README.md - Backend documentation"
echo "   - hubspot-setup.md - HubSpot integration guide"
echo ""
echo "💡 Tips:"
echo "   - Press Ctrl+C to stop a server"
echo "   - Check browser console (F12) for API calls"
echo "   - Check backend console for request logs"
echo "   - Verify backend is running before using frontend"
echo ""
echo "🧪 Test the connection:"
echo "   curl http://localhost:5000/api/health"
echo ""
