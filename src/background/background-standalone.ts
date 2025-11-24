/**
 * Standalone Background Service Worker for Health Monitor Chrome Extension
 * Self-contained with no imports to avoid ES module issues in Chrome extensions
 */

// Types and constants - inline definitions to avoid import issues
enum AlarmNames {
  HYDRATION = "hydration-reminder",
  BREAK = "break-reminder",
}

enum NotificationTypes {
  HYDRATION = "hydration",
  BREAK = "break",
}

enum StorageKeys {
  SETTINGS = "health-monitor-settings",
}

interface StorageSettings {
  hydrationEnabled: boolean;
  breakEnabled: boolean;
  hydrationInterval: number; // in minutes
  breakInterval: number; // in minutes
}

const DEFAULT_SETTINGS: StorageSettings = {
  hydrationEnabled: true,
  breakEnabled: true,
  hydrationInterval: 15, // 15 minutes
  breakInterval: 30, // 30 minutes
};

// Storage utilities - inline to avoid imports
class StorageService {
  static async getSettings(): Promise<StorageSettings> {
    try {
      const result = await chrome.storage.local.get([StorageKeys.SETTINGS]);
      return result[StorageKeys.SETTINGS] || DEFAULT_SETTINGS;
    } catch (error) {
      console.error("Error getting settings from storage:", error);
      return DEFAULT_SETTINGS;
    }
  }

  static async saveSettings(settings: StorageSettings): Promise<void> {
    try {
      await chrome.storage.local.set({
        [StorageKeys.SETTINGS]: settings,
      });
      console.log("Settings saved successfully:", settings);
    } catch (error) {
      console.error("Error saving settings to storage:", error);
      throw error;
    }
  }
}

// Notification utilities - inline to avoid imports
class NotificationService {
  static async createNotification(
    id: string,
    title: string,
    message: string,
    iconUrl?: string
  ): Promise<void> {
    try {
      await chrome.notifications.create(id, {
        type: "basic",
        iconUrl: iconUrl || "icons/icon-48.png",
        title,
        message,
        priority: 1,
      });
      console.log(`Notification created: ${title}`);
    } catch (error) {
      console.error("Error creating notification:", error);
    }
  }

  static async clearNotification(id: string): Promise<void> {
    try {
      await chrome.notifications.clear(id);
    } catch (error) {
      console.error("Error clearing notification:", error);
    }
  }
}

// Alarm utilities - inline to avoid imports
class AlarmService {
  static async createAlarm(
    name: string,
    intervalInMinutes: number
  ): Promise<void> {
    try {
      await chrome.alarms.create(name, {
        delayInMinutes: intervalInMinutes,
        periodInMinutes: intervalInMinutes,
      });
      console.log(
        `Alarm created: ${name} (${intervalInMinutes} min intervals)`
      );
    } catch (error) {
      console.error(`Error creating alarm ${name}:`, error);
    }
  }

  static async clearAlarm(name: string): Promise<void> {
    try {
      await chrome.alarms.clear(name);
      console.log(`Alarm cleared: ${name}`);
    } catch (error) {
      console.error(`Error clearing alarm ${name}:`, error);
    }
  }

  static async clearAllAlarms(): Promise<void> {
    try {
      await chrome.alarms.clearAll();
      console.log("All alarms cleared");
    } catch (error) {
      console.error("Error clearing all alarms:", error);
    }
  }
}

/**
 * Extension installation and startup handler
 * Sets up initial alarms based on stored settings
 */
async function setupAlarms(): Promise<void> {
  try {
    console.log("Setting up health monitor alarms...");

    // Get current settings from storage
    const settings: StorageSettings = await StorageService.getSettings();

    // Clear any existing alarms first
    await AlarmService.clearAllAlarms();

    // Create hydration alarm if enabled
    if (settings.hydrationEnabled) {
      await AlarmService.createAlarm(
        AlarmNames.HYDRATION,
        settings.hydrationInterval
      );
    }

    // Create break alarm if enabled
    if (settings.breakEnabled) {
      await AlarmService.createAlarm(AlarmNames.BREAK, settings.breakInterval);
    }

    console.log("Alarms setup completed successfully");
  } catch (error) {
    console.error("Error setting up alarms:", error);
  }
}

/**
 * Handle alarm triggers and show appropriate notifications
 */
async function handleAlarm(alarm: chrome.alarms.Alarm): Promise<void> {
  try {
    console.log("Alarm triggered:", alarm.name);

    switch (alarm.name) {
      case AlarmNames.HYDRATION:
        await NotificationService.createNotification(
          NotificationTypes.HYDRATION,
          "💧 Time to drink water!",
          "Stay hydrated for better health and productivity. Drink a glass of water now!",
          "icons/icon-48.png"
        );
        break;

      case AlarmNames.BREAK:
        await NotificationService.createNotification(
          NotificationTypes.BREAK,
          "🧘 Take a short break!",
          "Time to stretch, rest your eyes, and move around. Take a 2-3 minute break!",
          "icons/icon-48.png"
        );
        break;

      default:
        console.log("Unknown alarm:", alarm.name);
    }
  } catch (error) {
    console.error("Error handling alarm:", error);
  }
}

/**
 * Handle storage changes and update alarms accordingly
 */
async function handleStorageChanges(
  changes: { [key: string]: chrome.storage.StorageChange },
  areaName: string
): Promise<void> {
  // Only handle changes to local storage
  if (areaName !== "local") return;

  try {
    // Check if our settings were updated
    const settingsChange = changes["health-monitor-settings"];
    if (settingsChange) {
      console.log("Settings updated, refreshing alarms...");

      // Re-setup alarms with new settings
      await setupAlarms();
    }
  } catch (error) {
    console.error("Error handling storage changes:", error);
  }
}

/**
 * Handle notification clicks (optional - for future enhancements)
 */
function handleNotificationClick(notificationId: string): void {
  console.log("Notification clicked:", notificationId);

  // Clear the notification when clicked
  NotificationService.clearNotification(notificationId);

  // Optional: Open popup or perform other actions
  // chrome.action.openPopup();
}

// Event Listeners Setup

/**
 * Extension startup - set up alarms when extension is installed or starts
 */
chrome.runtime.onStartup.addListener(() => {
  console.log("Health Monitor extension started");
  setupAlarms();
});

/**
 * Extension installation - set up alarms when extension is first installed
 */
chrome.runtime.onInstalled.addListener((details) => {
  console.log("Health Monitor extension installed:", details.reason);

  if (details.reason === "install") {
    // First time installation - ensure default settings are saved
    StorageService.getSettings().then((settings) => {
      console.log("Default settings initialized:", settings);
    });
  }

  // Set up alarms on install/update
  setupAlarms();
});

/**
 * Alarm event listener - handle alarm triggers
 */
chrome.alarms.onAlarm.addListener(handleAlarm);

/**
 * Storage change listener - update alarms when settings change
 */
chrome.storage.onChanged.addListener(handleStorageChanges);

/**
 * Notification click listener - handle notification interactions
 */
chrome.notifications.onClicked.addListener(handleNotificationClick);

/**
 * Keep service worker alive by handling messages
 * This helps prevent the service worker from being terminated
 */
chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  console.log("Background received message:", request);

  // Handle different message types if needed
  switch (request.type) {
    case "GET_SETTINGS":
      StorageService.getSettings()
        .then((settings) => sendResponse({ success: true, settings }))
        .catch((error) =>
          sendResponse({ success: false, error: error.message })
        );
      return true; // Indicates async response

    case "UPDATE_ALARMS":
      setupAlarms()
        .then(() => sendResponse({ success: true }))
        .catch((error) =>
          sendResponse({ success: false, error: error.message })
        );
      return true; // Indicates async response

    default:
      sendResponse({ success: false, error: "Unknown message type" });
  }
});

console.log("Health Monitor background service worker loaded successfully");
