# 🛠️ Development Workflow Guide

## The Issue with `npm run dev`

The `npm run dev` command is designed for traditional web applications, but Chrome extensions work differently. Here's why and how to develop your extension effectively:

### Why `npm run dev` Shows "No webpage found"

1. **Chrome extensions don't run as standalone web pages** - they run within the Chrome extension context
2. **The popup needs Chrome APIs** (`chrome.storage`, `chrome.runtime`, etc.) which aren't available in a regular browser tab
3. **Vite dev server** expects a traditional web app structure, not an extension

## ✅ **Recommended Development Workflow**

### **Method 1: Extension Development (Recommended)**

This is the best way to develop and test your extension:

1. **Make your changes** to files in `src/`
2. **Build the extension**:
   ```bash
   npm run build
   # OR use the automated script
   ./setup.sh
   ```
3. **Reload in Chrome**:
   - Go to `chrome://extensions/`
   - Find your Health Monitor extension
   - Click the refresh/reload button
4. **Test the changes** by clicking the extension icon

### **Method 2: Component Development (Optional)**

If you want to develop the React components in isolation:

1. **Create a standalone test page**:
   ```bash
   # Create a simple test HTML file
   cat > test-popup.html << 'EOF'
   <!DOCTYPE html>
   <html>
   <head>
       <title>Popup Test</title>
       <style>
           body { margin: 20px; font-family: Arial, sans-serif; }
           .container { width: 350px; margin: 0 auto; }
       </style>
   </head>
   <body>
       <div class="container">
           <h3>Testing Popup Component</h3>
           <div id="root"></div>
       </div>
       <script>
           // Mock Chrome APIs
           window.chrome = {
               storage: { local: { get: () => Promise.resolve({}), set: () => Promise.resolve() } },
               runtime: { sendMessage: () => Promise.resolve({ success: true }) }
           };
       </script>
       <script type="module" src="./src/popup/popup.tsx"></script>
   </body>
   </html>
   EOF
   ```

2. **Serve with a simple HTTP server**:
   ```bash
   # Using Python (if available)
   python3 -m http.server 8000
   # OR using Node.js
   npx serve .
   # Then open http://localhost:8000/test-popup.html
   ```

## 🔄 **Quick Development Loop**

Here's the fastest way to develop your extension:

```bash
# 1. Make changes to your code
# 2. Rebuild
npm run build

# 3. Reload extension in Chrome (or use the automated script)
./setup.sh
```

### **Automated Development Script**

Create a development script that watches for changes:

```bash
# Create a watch script
cat > dev-watch.sh << 'EOF'
#!/bin/bash
echo "🔄 Watching for changes... Press Ctrl+C to stop"
while true; do
    # Watch for file changes
    inotifywait -q -r -e modify,create,delete src/ --timeout 2
    if [ $? -eq 0 ]; then
        echo "🔨 Changes detected, rebuilding..."
        npm run build
        echo "✅ Build complete! Reload extension in Chrome."
        echo "---"
    fi
done
EOF

chmod +x dev-watch.sh
./dev-watch.sh
```

## 🐛 **Debugging Your Extension**

### **Popup Debugging**
- Right-click extension icon → "Inspect popup"
- This opens Chrome DevTools for the popup
- You can see React components, console logs, etc.

### **Background Script Debugging**
- Go to `chrome://extensions/`
- Find your extension
- Click "service worker" link
- This opens DevTools for the background script

### **Console Logging**
Add debug logs in your code:
```typescript
// In popup components
console.log('Popup state:', state);

// In background script
console.log('Alarm triggered:', alarm.name);
```

## 📝 **Development Tips**

1. **Use Chrome DevTools** - The extension inspector is your best friend
2. **Test incrementally** - Make small changes and test frequently
3. **Check permissions** - Ensure manifest.json has required permissions
4. **Monitor storage** - Use Chrome DevTools to inspect chrome.storage.local
5. **Test notifications** - Check if browser notifications are enabled

## 🚀 **Production Build**

When you're ready to package your extension:

```bash
# Full build with all assets
./setup.sh

# Verify the dist/ folder contains:
# - manifest.json
# - popup.html  
# - background.js
# - assets/ (CSS and JS)
# - icons/ (extension icons)
```

## 💡 **Why This Approach Works Better**

- **Real Chrome APIs** - Test with actual Chrome extension APIs
- **Accurate behavior** - See how it really works for users
- **No mocking needed** - Chrome provides the real environment
- **Faster feedback** - Direct testing in the target environment
- **Better debugging** - Use Chrome's extension debugging tools

---

**The key insight**: Chrome extensions are not web pages - they're special applications that run within Chrome's extension system. Develop them in their native environment for the best experience! 🎯
