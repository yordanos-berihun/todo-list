export function DarkModeToggle({ darkMode, toggleDarkMode }) {
  return (
    <div className={darkMode ? "dark-mode dark-mode--enabled" : "dark-mode dark-mode--disabled"}>
      <div className="dark-mode__icon"></div>
      <button onClick={toggleDarkMode} className="dark-mode-toggle">
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}
