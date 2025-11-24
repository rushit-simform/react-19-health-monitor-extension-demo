import {
  StorageSettings,
  DEFAULT_SETTINGS,
  StorageKeys,
  ChromeStorageResponse,
} from "../types/index";

/**
 * Storage utilities for chrome.storage.local
 */
export class StorageService {
  /**
   * Get settings from chrome.storage.local
   * Returns default settings if none exist
   */
  static async getSettings(): Promise<StorageSettings> {
    try {
      const result: ChromeStorageResponse = await chrome.storage.local.get([
        StorageKeys.SETTINGS,
      ]);
      return result[StorageKeys.SETTINGS] || DEFAULT_SETTINGS;
    } catch (error) {
      console.error("Error getting settings from storage:", error);
      return DEFAULT_SETTINGS;
    }
  }

  /**
   * Save settings to chrome.storage.local
   */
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

  /**
   * Update partial settings (merge with existing)
   */
  static async updateSettings(
    partialSettings: Partial<StorageSettings>
  ): Promise<StorageSettings> {
    try {
      const currentSettings = await this.getSettings();
      const updatedSettings = { ...currentSettings, ...partialSettings };
      await this.saveSettings(updatedSettings);
      return updatedSettings;
    } catch (error) {
      console.error("Error updating settings:", error);
      throw error;
    }
  }

  /**
   * Reset settings to defaults
   */
  static async resetSettings(): Promise<StorageSettings> {
    try {
      await this.saveSettings(DEFAULT_SETTINGS);
      return DEFAULT_SETTINGS;
    } catch (error) {
      console.error("Error resetting settings:", error);
      throw error;
    }
  }
}

/**
 * Notification utilities
 */
export class NotificationService {
  /**
   * Create a notification with proper Chrome extension format
   */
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

  /**
   * Clear a notification
   */
  static async clearNotification(id: string): Promise<void> {
    try {
      await chrome.notifications.clear(id);
    } catch (error) {
      console.error("Error clearing notification:", error);
    }
  }
}

/**
 * Alarm utilities for chrome.alarms API
 */
export class AlarmService {
  /**
   * Create a repeating alarm
   */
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

  /**
   * Clear an alarm by name
   */
  static async clearAlarm(name: string): Promise<void> {
    try {
      await chrome.alarms.clear(name);
      console.log(`Alarm cleared: ${name}`);
    } catch (error) {
      console.error(`Error clearing alarm ${name}:`, error);
    }
  }

  /**
   * Clear all alarms
   */
  static async clearAllAlarms(): Promise<void> {
    try {
      await chrome.alarms.clearAll();
      console.log("All alarms cleared");
    } catch (error) {
      console.error("Error clearing all alarms:", error);
    }
  }

  /**
   * Get all active alarms
   */
  static async getAllAlarms(): Promise<chrome.alarms.Alarm[]> {
    try {
      return await chrome.alarms.getAll();
    } catch (error) {
      console.error("Error getting alarms:", error);
      return [];
    }
  }
}
