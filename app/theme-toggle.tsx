"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const currentTheme = root.dataset.theme;
    const isDark = currentTheme
      ? currentTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = isDark ? "light" : "dark";

    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("gapsdev-theme", nextTheme);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}>
      <span className="sr-only theme-light">Switch to dark mode</span>
      <span className="sr-only theme-dark">Switch to light mode</span>
      <svg className="theme-light" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M20.5 15.2A8.7 8.7 0 0 1 8.8 3.5a8.8 8.8 0 1 0 11.7 11.7Z" />
      </svg>
      <svg className="theme-dark" aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19" />
      </svg>
    </button>
  );
}
