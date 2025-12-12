#!/bin/bash

# Build and deploy script for KonnectPackers

echo "🚀 Building KonnectPackers React Application..."

# Clean previous build
rm -rf dist/

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Type check
echo "🔍 Running type check..."
npm run type-check

# Lint code
echo "🔧 Linting code..."
npm run lint

# Build for production
echo "🏗️ Building for production..."
npm run build

# Check bundle size
echo "📊 Checking bundle size..."
if [ -f "dist/assets/index-*.js" ]; then
    BUNDLE_SIZE=$(wc -c < dist/assets/index-*.js)
    BUNDLE_SIZE_KB=$((BUNDLE_SIZE / 1024))
    echo "📦 Main bundle size: ${BUNDLE_SIZE_KB}KB"
    
    if [ $BUNDLE_SIZE_KB -lt 200 ]; then
        echo "✅ Bundle size target achieved (< 200KB)"
    else
        echo "⚠️  Bundle size exceeds target (200KB)"
    fi
fi

# Start preview server
echo "🌐 Starting preview server..."
npm run serve &

sleep 3

echo "✅ Build completed successfully!"
echo "🌐 Application is running at http://localhost:3000"
echo "📊 Run 'npm run analyze' to see detailed bundle analysis"
echo "🚀 Ready for deployment!"