// Chrome Extension Storage Types
export interface StorageSettings {
  hydrationEnabled: boolean;
  breakEnabled: boolean;
  hydrationInterval: number; // in minutes
  breakInterval: number; // in minutes
}

// Default settings
export const DEFAULT_SETTINGS: StorageSettings = {
  hydrationEnabled: true,
  breakEnabled: true,
  hydrationInterval: 15, // 15 minutes
  breakInterval: 30, // 30 minutes
};

// Alarm names for chrome.alarms API
export enum AlarmNames {
  HYDRATION = "hydration-reminder",
  BREAK = "break-reminder",
}

// Notification types
export enum NotificationTypes {
  HYDRATION = "hydration",
  BREAK = "break",
}

// Storage keys
export enum StorageKeys {
  SETTINGS = "health-monitor-settings",
}

// Chrome API response types
export interface ChromeStorageResponse {
  [StorageKeys.SETTINGS]?: StorageSettings;
}
