/**
 * Popup Entry Point for Health Monitor Extension
 * Initializes React app and renders the main popup component
 */

import React from "react";
import { createRoot } from "react-dom/client";
import HealthMonitorPopup from "./HealthMonitorPopup";

// Ensure the DOM is ready
function initializePopup(): void {
  const container = document.getElementById("root");

  if (!container) {
    console.error("Could not find root container for popup");
    return;
  }

  // Create React root and render the app
  const root = createRoot(container);

  root.render(
    <React.StrictMode>
      <HealthMonitorPopup />
    </React.StrictMode>
  );

  console.log("Health Monitor popup initialized successfully");
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePopup);
} else {
  initializePopup();
}
