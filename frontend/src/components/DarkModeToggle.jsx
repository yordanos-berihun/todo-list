import React from "react";
import "../styles/DarkModeToggle.css";
export function DarkModeToggle({ darkMode, onToggle }) {
  return (
    <div className={darkMode ? "dark-mode dark-mode--enabled" : "dark-mode dark-mode--disabled"}>
      <div className="dark-mode__icon"></div>
      <button onClick={onToggle} className="dark-mode-toggle">
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}
