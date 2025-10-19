#!/bin/bash

# SaluLink Chronic Treatment App - Development Setup Script

echo "🏥 SaluLink Chronic Treatment App Setup"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env.local file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating environment file..."
    cat > .env.local << EOF
# SaluLink Chronic Treatment App Environment Variables
NEXT_PUBLIC_APP_NAME=SaluLink Chronic Treatment App
NEXT_PUBLIC_APP_VERSION=1.0.0
EOF
    echo "✅ Environment file created"
fi

echo ""
echo "🚀 Setup complete! You can now run the development server:"
echo "   npm run dev"
echo ""
echo "📱 The app will be available at: http://localhost:3000"
echo ""
echo "📚 For more information, see README.md"
