# Development Guide

## Quick Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build the extension:**

   ```bash
   npm run build
   ```

3. **Load in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked" and select the `dist` folder

## Development Workflow

### For Popup UI Development

```bash
npm run dev
```

This starts the Vite dev server at http://localhost:5173 for faster popup development.
Note: You'll still need to reload the extension in Chrome to see background script changes.

### For Background Script Changes

1. Make changes to `src/background/background.ts`
2. Run `npm run build`
3. Click the refresh button on your extension in Chrome Extensions page

### Full Build

```bash
npm run build
```

Creates production-ready extension in `dist/` folder.

## File Structure Explained

```
src/
├── background/
│   └── background.ts        # Service worker - handles alarms & notifications
├── popup/
│   ├── popup.html          # HTML template for extension popup
│   ├── popup.tsx           # React app entry point
│   ├── popup.css          # Styles for popup UI
│   └── HealthMonitorPopup.tsx  # Main React component
├── types/
│   └── index.ts           # TypeScript type definitions
└── utils/
    └── index.ts           # Utility functions (storage, notifications, alarms)
```

## Key Concepts

### Chrome Extension Manifest V3

- Uses service workers instead of background pages
- Different permission model
- Enhanced security

### React + Vite Integration

- Fast development with Hot Module Replacement (HMR)
- TypeScript support out of the box
- Modern build tooling

### Chrome APIs Used

- `chrome.storage.local` - Persistent settings storage
- `chrome.alarms` - Scheduled notifications
- `chrome.notifications` - Desktop notifications
- `chrome.runtime` - Extension lifecycle and messaging

## Testing

1. **Load the extension** in Chrome (see Quick Setup)
2. **Click the extension icon** to open popup
3. **Adjust settings** and click "Save Settings"
4. **Wait for notifications** to appear at set intervals
5. **Check console** for any error messages:
   - Right-click extension icon > "Inspect popup" (for popup errors)
   - Go to chrome://extensions/ > click "service worker" link (for background errors)

## Troubleshooting

### Extension won't load

- Make sure you ran `npm run build`
- Check that `dist/manifest.json` exists
- Look for error messages in chrome://extensions/

### Notifications not showing

- Check Chrome notification settings
- Ensure notifications permission is granted
- Verify alarms are being created (check service worker console)

### Popup not working

- Right-click extension icon > "Inspect popup"
- Check browser console for React/JavaScript errors
- Verify popup.html exists in dist/

## Adding Features

### New Notification Type

1. Add enum to `src/types/index.ts`
2. Add handler in `src/background/background.ts`
3. Add UI controls in `src/popup/HealthMonitorPopup.tsx`

### New Storage Setting

1. Update `StorageSettings` interface in `src/types/index.ts`
2. Update `DEFAULT_SETTINGS` with new default value
3. Add UI in popup component
4. Update background script to use new setting

### Custom Styling

- Edit `src/popup/popup.css`
- Use CSS variables for consistent theming
- Test responsive design at different sizes
