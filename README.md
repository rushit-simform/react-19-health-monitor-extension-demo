# Health Monitor Chrome Extension

A Chrome Extension built with React 19, Vite, and TypeScript that provides automated hydration and break reminders to improve your health and productivity.

## 🌟 Features

- **Hydration Reminders**: Get notified every 15 minutes (customizable) to drink water
- **Break Reminders**: Get notified every 30 minutes (customizable) to take a stretch break
- **Customizable Settings**: Adjust reminder intervals and enable/disable specific reminders
- **Modern UI**: Beautiful React-based popup interface with smooth animations
- **Persistent Storage**: Settings saved in chrome.storage.local
- **Background Service Worker**: Runs continuously using Manifest V3
- **Smart Notifications**: Non-intrusive desktop notifications with Chrome's native API

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Chrome browser

### Installation & Development

1. **Clone and setup:**

   ```bash
   cd react-19-health-monitor-extension-demo
   npm install
   ```

2. **Build the extension:**

   ```bash
   npm run build
   ```

3. **Load in Chrome:**

   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)
   - Click "Load unpacked" and select the `dist` folder
   - The extension icon should appear in your toolbar

4. **Development mode:**
   ```bash
   npm run dev
   # This starts Vite dev server for popup development
   # You'll still need to reload the extension in Chrome after changes
   ```

## 📁 Project Structure

```
src/
├── background/           # Service worker scripts
│   └── background.ts    # Main background service worker
├── popup/               # React popup UI
│   ├── popup.html      # Popup HTML template
│   ├── popup.tsx       # Main popup entry point
│   ├── popup.css       # Popup styles
│   └── HealthMonitorPopup.tsx  # Main popup component
├── types/               # TypeScript definitions
│   └── index.ts        # Extension type definitions
└── utils/               # Utility functions
    └── index.ts        # Storage, notification, and alarm utilities

public/
├── manifest.json       # Chrome Extension Manifest V3
└── icons/             # Extension icons (16x16, 32x32, 48x48, 128x128)
```

## ⚙️ Configuration

### Extension Permissions

- `alarms` - For setting up periodic reminders
- `notifications` - For showing desktop notifications
- `storage` - For saving user preferences

### Default Settings

- Hydration reminders: Every 15 minutes
- Break reminders: Every 30 minutes
- Both reminder types: Enabled by default

## 🔧 Technical Details

### Architecture

**Manifest V3 Service Worker**: Uses the latest Chrome Extension API with a background service worker that handles:

- Setting up and managing chrome.alarms
- Showing notifications when alarms trigger
- Responding to settings changes from the popup

**React Popup Interface**: Modern React 18+ application with:

- TypeScript for type safety
- Vite for fast development and building
- Custom CSS with smooth animations
- Responsive design for different screen sizes

**Storage Management**: Utilizes chrome.storage.local for:

- Persistent user settings
- Automatic sync between popup and background script
- Default value handling

### Key Components

1. **Background Service Worker** (`background.ts`)

   - Listens for chrome.alarms.onAlarm events
   - Creates notifications using chrome.notifications API
   - Manages alarm creation/deletion based on settings
   - Responds to extension lifecycle events (install, startup)

2. **Storage Service** (`utils/index.ts`)

   - Provides async methods for reading/writing settings
   - Handles default values and error cases
   - Merges partial setting updates

3. **Popup Component** (`HealthMonitorPopup.tsx`)
   - React functional component with hooks
   - Real-time settings management
   - Validation and error handling
   - Accessible form controls

## 📱 Usage

1. **Access Settings**: Click the extension icon in Chrome toolbar
2. **Toggle Reminders**: Use the switches to enable/disable hydration or break reminders
3. **Adjust Intervals**: Change the time intervals (1-240 minutes)
4. **Save Settings**: Click "Save Settings" to apply changes
5. **Reset**: Click "Reset to Defaults" to restore original settings

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start Vite development server for popup
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking

### Building for Production

```bash
npm run build
```

This creates a `dist` folder with:

- `manifest.json` - Extension manifest
- `background.js` - Compiled service worker
- `popup.html` - Popup HTML with bundled React app
- `assets/` - CSS and JS assets with content hashing

### Loading in Chrome

1. Build the extension: `npm run build`
2. Open Chrome Extensions: `chrome://extensions/`
3. Enable Developer mode
4. Click "Load unpacked" and select the `dist` folder

## 🎨 Customization

### Changing Notification Messages

Edit the notification text in `src/background/background.ts`:

```typescript
// Hydration notification
await NotificationService.createNotification(
  NotificationTypes.HYDRATION,
  "💧 Your custom hydration message!",
  "Your custom hydration description..."
);

// Break notification
await NotificationService.createNotification(
  NotificationTypes.BREAK,
  "🧘 Your custom break message!",
  "Your custom break description..."
);
```

### Modifying Default Intervals

Update `src/types/index.ts`:

```typescript
export const DEFAULT_SETTINGS: StorageSettings = {
  hydrationEnabled: true,
  breakEnabled: true,
  hydrationInterval: 20, // Change to 20 minutes
  breakInterval: 45, // Change to 45 minutes
};
```

### Styling the Popup

Modify `src/popup/popup.css` for visual customizations:

- Colors and gradients
- Typography and spacing
- Animations and transitions
- Responsive breakpoints

## 🐛 Troubleshooting

### Extension Not Loading

- Ensure you built the project: `npm run build`
- Check that `dist/manifest.json` exists
- Verify Chrome Developer mode is enabled
- Check the Chrome Extensions page for error messages

### Notifications Not Working

- Verify Chrome notification permissions are granted
- Check if "Do Not Disturb" is enabled on your system
- Ensure the extension has the `notifications` permission in manifest.json

### Popup Not Opening

- Check for JavaScript console errors in the popup
- Try right-clicking the extension icon and selecting "Inspect popup"
- Verify `popup.html` is correctly built in the `dist` folder

### Alarms Not Triggering

- Check that the extension has the `alarms` permission
- Verify settings are saved correctly (check chrome://extensions/ > Storage)
- Ensure Chrome is running (service workers pause when Chrome is closed)

## 📋 Roadmap

- [ ] Add sound notifications option
- [ ] Implement notification history
- [ ] Add daily/weekly statistics tracking
- [ ] Create custom notification sounds
- [ ] Add snooze functionality
- [ ] Implement focus mode (pause during meetings)
- [ ] Add integration with fitness trackers
- [ ] Create themes and customization options

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Commit with clear messages: `git commit -m "Add feature description"`
5. Push and create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Chrome Extensions API documentation
- React and Vite communities
- TypeScript team for excellent tooling
- Contributors and testers

---

**Stay healthy and productive!** 🌟
