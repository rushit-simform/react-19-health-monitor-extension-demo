/**
 * Main Popup React Component for Health Monitor Extension
 * Provides UI for managing hydration and break reminder settings
 */

import React, {
  useState,
  useEffect,
  useTransition,
  useDeferredValue,
} from "react";
import { StorageSettings } from "../types/index";
import { StorageService } from "../utils/index";
import "./popup.css";

interface PopupState extends StorageSettings {
  isLoading: boolean;
  isSaving: boolean;
  lastSaved?: Date;
}

const HealthMonitorPopup: React.FC = () => {
  const [state, setState] = useState<PopupState>({
    hydrationEnabled: true,
    breakEnabled: true,
    hydrationInterval: 15,
    breakInterval: 30,
    isLoading: true,
    isSaving: false,
  });

  const [isPending, startTransition] = useTransition();
  const deferredHydrationInterval = useDeferredValue(state.hydrationInterval);
  const deferredBreakInterval = useDeferredValue(state.breakInterval);

  // Load settings on component mount
  useEffect(() => {
    loadSettings();
  }, []);

  /**
   * Load settings from chrome.storage.local
   */
  const loadSettings = async (): Promise<void> => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));

      const settings = await StorageService.getSettings();

      setState((prev) => ({
        ...prev,
        ...settings,
        isLoading: false,
      }));
    } catch (error) {
      console.error("Error loading settings:", error);
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  /**
   * Save current settings to chrome.storage.local
   */
  const saveSettings = async (): Promise<void> => {
    startTransition(() => {
      setState((prev) => ({ ...prev, isSaving: true }));
    });

    try {
      const settingsToSave: StorageSettings = {
        hydrationEnabled: state.hydrationEnabled,
        breakEnabled: state.breakEnabled,
        hydrationInterval: deferredHydrationInterval,
        breakInterval: deferredBreakInterval,
      };

      await StorageService.saveSettings(settingsToSave);
      // Send message to background script to update alarms
      chrome.runtime.sendMessage({ type: "UPDATE_ALARMS" });

      setState((prev) => ({
        ...prev,
        isSaving: false,
        lastSaved: new Date(),
      }));
    } catch (error) {
      console.error("Error saving settings:", error);
      setState((prev) => ({ ...prev, isSaving: false }));
    }
  };

  /**
   * Reset settings to defaults
   */
  const resetSettings = async (): Promise<void> => {
    try {
      setState((prev) => ({ ...prev, isSaving: true }));

      const defaultSettings = await StorageService.resetSettings();

      // Send message to background script to update alarms
      chrome.runtime.sendMessage({ type: "UPDATE_ALARMS" });

      setState((prev) => ({
        ...prev,
        ...defaultSettings,
        isSaving: false,
        lastSaved: new Date(),
      }));
    } catch (error) {
      console.error("Error resetting settings:", error);
      setState((prev) => ({ ...prev, isSaving: false }));
    }
  };

  /**
   * Handle toggle changes
   */
  const handleToggle = (key: "hydrationEnabled" | "breakEnabled") => {
    setState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  /**
   * Handle interval changes
   */
  const handleIntervalChange = (
    key: "hydrationInterval" | "breakInterval",
    value: number
  ) => {
    // Ensure value is within reasonable bounds (1-240 minutes = 4 hours)
    const clampedValue = Math.max(1, Math.min(240, value));

    setState((prev) => ({
      ...prev,
      [key]: clampedValue,
    }));
  };

  /**
   * Format last saved time
   */
  const formatLastSaved = (): string => {
    if (!state.lastSaved) return "";
    return `Saved at ${state.lastSaved.toLocaleTimeString()}`;
  };

  // Show loading state
  if (state.isLoading) {
    return (
      <div className="popup-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="popup-container">
      {/* Header */}
      <div className="header">
        <h1 className="title">
          <span className="icon">🏥</span>
          Health Monitor
        </h1>
        <p className="subtitle">Stay healthy with regular reminders</p>
      </div>

      {/* Settings Form */}
      <div className="settings-form">
        {/* Hydration Settings */}
        <div className="setting-group">
          <div className="setting-header">
            <span className="setting-icon">💧</span>
            <h3 className="setting-title">Hydration Reminders</h3>
          </div>

          <div className="toggle-container">
            <label className="toggle">
              <input
                type="checkbox"
                checked={state.hydrationEnabled}
                onChange={() => handleToggle("hydrationEnabled")}
              />
              <span className="toggle-slider"></span>
            </label>
            <span className="toggle-label">
              {state.hydrationEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>

          {state.hydrationEnabled && (
            <div className="interval-container">
              <label className="interval-label">Remind me every:</label>
              <div className="interval-input-group">
                <input
                  type="number"
                  min="1"
                  max="240"
                  value={deferredHydrationInterval}
                  onChange={(e) =>
                    handleIntervalChange(
                      "hydrationInterval",
                      Number.parseInt(e.target.value) || 15
                    )
                  }
                  className="interval-input"
                />
                <span className="interval-unit">minutes</span>
              </div>
            </div>
          )}
        </div>

        {/* Break Settings */}
        <div className="setting-group">
          <div className="setting-header">
            <span className="setting-icon">🧘</span>
            <h3 className="setting-title">Break Reminders</h3>
          </div>

          <div className="toggle-container">
            <label className="toggle">
              <input
                type="checkbox"
                checked={state.breakEnabled}
                onChange={() => handleToggle("breakEnabled")}
              />
              <span className="toggle-slider"></span>
            </label>
            <span className="toggle-label">
              {state.breakEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>

          {state.breakEnabled && (
            <div className="interval-container">
              <label className="interval-label">Remind me every:</label>
              <div className="interval-input-group">
                <input
                  type="number"
                  min="1"
                  max="240"
                  value={deferredBreakInterval}
                  onChange={(e) =>
                    handleIntervalChange(
                      "breakInterval",
                      Number.parseInt(e.target.value) || 30
                    )
                  }
                  className="interval-input"
                />
                <span className="interval-unit">minutes</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button
          onClick={saveSettings}
          disabled={isPending}
          className="save-button"
        >
          {isPending ? (
            <>
              <span className="button-spinner"></span>
              Saving...
            </>
          ) : (
            <>
              <span className="button-icon">💾</span>
              Save Settings
            </>
          )}
        </button>

        <button
          onClick={resetSettings}
          disabled={state.isSaving}
          className="reset-button"
        >
          <span className="button-icon">🔄</span>
          Reset to Defaults
        </button>
      </div>

      {/* Status Message */}
      {state.lastSaved && (
        <div className="status-message">
          <span className="status-icon">✅</span>
          {formatLastSaved()}
        </div>
      )}

      {/* Footer Info */}
      <div className="footer">
        <p className="footer-text">
          Stay healthy and productive with regular hydration and movement
          breaks!
        </p>
      </div>
    </div>
  );
};

export default HealthMonitorPopup;
