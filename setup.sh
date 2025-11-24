#!/bin/bash

# Health Monitor Extension - Final Setup Script
# This script ensures the extension is properly built and ready to load

echo "🏥 Health Monitor Chrome Extension - Final Setup"
echo "=============================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the extension
echo "🔨 Building extension..."
npm run build

# Copy manifest and icons
echo "📋 Copying manifest and assets..."
cp public/manifest.json dist/
cp public/popup.html dist/
mkdir -p dist/icons
cp public/icons/*.png dist/icons/ 2>/dev/null || echo "⚠️  No icons found, you may need to create them"

echo "🔨 Compiling standalone background script..."
npx tsc src/background/background-standalone.ts --target es2022 --outDir dist --skipLibCheck --lib es2022,dom
mv dist/background-standalone.js dist/background.js 2>/dev/null || echo "Background script compiled directly"

# Clean up unnecessary files
echo "🧹 Cleaning up build artifacts..."
rm -rf dist/src 2>/dev/null

# Verify extension structure
echo "✅ Verifying extension structure..."
if [ -f "dist/manifest.json" ] && [ -f "dist/popup.html" ] && [ -f "dist/background.js" ]; then
    echo "✅ Extension structure looks good!"
    
    echo ""
    echo "🎉 Extension is ready to load!"
    echo ""
    echo "📌 Next steps:"
    echo "1. Open Chrome and navigate to chrome://extensions/"
    echo "2. Enable 'Developer mode' (toggle in top right)"
    echo "3. Click 'Load unpacked' and select the 'dist' folder"
    echo "4. The Health Monitor extension should appear in your toolbar"
    echo ""
    echo "📁 Extension files:"
    ls -la dist/
    echo ""
    echo "🔧 For development:"
    echo "- Edit files in src/ directory"
    echo "- Run 'npm run build' to rebuild"
    echo "- Click refresh button on extension in chrome://extensions/"
    echo ""
    echo "💡 Tip: Right-click extension icon > 'Inspect popup' to debug the UI"
    
else
    echo "❌ Error: Extension structure is incomplete"
    echo "Missing files in dist/ directory"
    ls -la dist/
    exit 1
fi
