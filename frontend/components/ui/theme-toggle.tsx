"use client";

import { useTheme } from "./theme-provider";

const APPLE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      className="relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer text-text-secondary hover:text-text-primary hover:bg-surface-hover"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      style={{ transition: `color 520ms ${APPLE}, background-color 520ms ${APPLE}` }}
    >
      {/* Sun icon — shown in dark mode to switch to light */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{
          position: "absolute",
          opacity: isDark ? 1 : 0,
          transform: isDark ? "rotate(0deg) scale(1)" : "rotate(60deg) scale(0.6)",
          transition: `opacity 520ms ${APPLE}, transform 520ms ${APPLE}`,
        }}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>

      {/* Moon icon — shown in light mode to switch to dark */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{
          position: "absolute",
          opacity: isDark ? 0 : 1,
          transform: isDark ? "rotate(-60deg) scale(0.6)" : "rotate(0deg) scale(1)",
          transition: `opacity 520ms ${APPLE}, transform 520ms ${APPLE}`,
        }}
      >
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>
    </button>
  );
}
