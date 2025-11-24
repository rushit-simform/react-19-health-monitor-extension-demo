#!/bin/bash

# Development Watch Script for Health Monitor Extension
# Automatically rebuilds the extension when source files change

echo "🔄 Health Monitor Extension - Development Mode"
echo "=============================================="
echo ""
echo "👀 Watching for changes in src/ directory..."
echo "💡 When changes are detected, the extension will be rebuilt automatically"
echo "🔃 Remember to click the reload button in chrome://extensions/ after each build"
echo ""
echo "Press Ctrl+C to stop watching"
echo ""

# Function to build extension
build_extension() {
    echo "🔨 Changes detected! Rebuilding extension..."
    npm run build:extension > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo "✅ Build successful! $(date '+%H:%M:%S')"
        echo "🔃 Reload the extension in Chrome to see changes"
    else
        echo "❌ Build failed! Check the code for errors"
        npm run build:extension
    fi
    echo "---"
}

# Initial build
echo "🏁 Building extension for the first time..."
npm run build:extension

# Check if inotifywait is available (for Linux file watching)
if command -v inotifywait >/dev/null 2>&1; then
    echo "📁 Using inotifywait for file watching..."
    while true; do
        # Watch for file changes in src directory
        inotifywait -q -r -e modify,create,delete,move src/ --timeout 2 >/dev/null 2>&1
        if [ $? -eq 0 ]; then
            build_extension
        fi
    done
elif command -v fswatch >/dev/null 2>&1; then
    echo "📁 Using fswatch for file watching..."
    fswatch -o src/ | while read f; do
        build_extension
    done
else
    echo "⚠️  File watching tools not available."
    echo "📝 Manual development mode:"
    echo "   1. Make changes to files in src/"
    echo "   2. Run: npm run build:extension"
    echo "   3. Reload extension in chrome://extensions/"
    echo ""
    echo "💡 To enable automatic rebuilding, install a file watcher:"
    echo "   - Linux: sudo apt install inotify-tools"
    echo "   - macOS: brew install fswatch"
    echo ""
    
    # Fallback: manual rebuild loop
    while true; do
        echo "Press Enter to rebuild extension (Ctrl+C to exit)..."
        read
        build_extension
    done
fi
