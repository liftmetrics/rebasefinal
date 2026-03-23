"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
} from "react";

type Theme = "dark" | "light";

interface ThemeCtx {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeCtx>({ theme: "dark", toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem("rb-theme") as Theme | null;
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* private mode / blocked storage */
  }
  return "dark";
}

/** Keep in sync with the inline script in `app/layout.tsx`. */
function applyThemeClass(next: Theme) {
  document.documentElement.classList.toggle("light", next === "light");
}

function notifyThemeListeners() {
  window.dispatchEvent(new Event("rb-theme"));
}

function subscribe(onStoreChange: () => void) {
  const onRbTheme = () => onStoreChange();

  const onStorage = (e: StorageEvent) => {
    if (e.key !== "rb-theme" || e.newValue == null) return;
    const t = e.newValue === "light" ? "light" : "dark";
    applyThemeClass(t);
    onStoreChange();
  };

  window.addEventListener("rb-theme", onRbTheme);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("rb-theme", onRbTheme);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerThemeSnapshot);

  /* Align DOM with localStorage once (head script already ran; this handles edge cases). */
  useLayoutEffect(() => {
    const stored = readStoredTheme();
    applyThemeClass(stored);
    notifyThemeListeners();
  }, []);

  const toggle = useCallback(() => {
    const current = getThemeSnapshot();
    const next = current === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("rb-theme", next);
    } catch {
      /* still flip DOM */
    }
    applyThemeClass(next);
    notifyThemeListeners();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
