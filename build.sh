#!/bin/bash

# Health Monitor Extension Build Script
# Builds the extension and copies necessary files to dist folder

echo "🏥 Building Health Monitor Chrome Extension..."

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf dist/

# Run TypeScript compilation and Vite build
echo "⚡ Running Vite build..."
npm run build

# Copy manifest.json to dist
echo "📋 Copying manifest.json..."
cp public/manifest.json dist/

# Create icons directory in dist and copy icons
echo "🎨 Copying icons..."
mkdir -p dist/icons/
cp public/icons/* dist/icons/ 2>/dev/null || echo "⚠️  No icons found in public/icons/"

# Copy popup.html to dist root (Vite should handle this, but ensure it's there)
echo "🖥️  Ensuring popup.html is in dist..."
if [ -f "src/popup/popup.html" ]; then
    cp src/popup/popup.html dist/
fi

echo "✅ Build completed successfully!"
echo ""
echo "📁 Extension files are in the 'dist' folder"
echo "🔧 To load in Chrome:"
echo "   1. Open chrome://extensions/"
echo "   2. Enable Developer mode"
echo "   3. Click 'Load unpacked' and select the 'dist' folder"
echo ""
echo "🎉 Happy coding!"
