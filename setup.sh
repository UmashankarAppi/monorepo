#!/bin/bash

# ThemeShare Monorepo Development Setup Script

echo "🚀 Starting ThemeShare Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18.0.0 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d 'v' -f 2)
MIN_VERSION="18.0.0"

if [ "$(printf '%s\n' "$MIN_VERSION" "$NODE_VERSION" | sort -V | head -n1)" = "$MIN_VERSION" ]; then 
    echo "✅ Node.js version $NODE_VERSION is compatible"
else
    echo "❌ Node.js version $NODE_VERSION is too old. Please install Node.js 18.0.0 or higher."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check for available ports
echo "🔍 Checking available ports..."
PORT_3000=$(netstat -an | grep :3000 | wc -l)
PORT_3001=$(netstat -an | grep :3001 | wc -l)

if [ $PORT_3000 -gt 0 ]; then
    echo "⚠️  Port 3000 is already in use. Web app may not start properly."
fi

if [ $PORT_3001 -gt 0 ]; then
    echo "⚠️  Port 3001 is already in use. Admin app may not start properly."
fi

echo "🎉 Setup complete!"
echo ""
echo "Available commands:"
echo "  npm run dev          - Start both applications"
echo "  npm run dev:web      - Start web app only (port 3000)"
echo "  npm run dev:admin    - Start admin app only (port 3001)"
echo "  npm run build        - Build both applications"
echo "  npm run start        - Start both applications in production"
echo ""
echo "Applications will be available at:"
echo "  Web App:    http://localhost:3000"
echo "  Admin App:  http://localhost:3001"
echo ""
echo "Happy coding! 🎯"