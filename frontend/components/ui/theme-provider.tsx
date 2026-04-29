"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
} from "react";

type Theme = "dark";

interface ThemeCtx {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeCtx>({ theme: "dark", toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

function readStoredTheme(): Theme {
  return "dark";
}

/** Keep in sync with the inline script in `app/layout.tsx`. */
function applyThemeClass() {
  document.documentElement.classList.remove("light");
}

function notifyThemeListeners() {
  window.dispatchEvent(new Event("rb-theme"));
}

function subscribe(onStoreChange: () => void) {
  const onRbTheme = () => onStoreChange();

  const onStorage = (e: StorageEvent) => {
    if (e.key !== "rb-theme" || e.newValue == null) return;
    applyThemeClass();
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
  return "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerThemeSnapshot);

  /* Align DOM with localStorage once (head script already ran; this handles edge cases). */
  useLayoutEffect(() => {
    readStoredTheme();
    applyThemeClass();
    notifyThemeListeners();
  }, []);

  const toggle = useCallback(() => {
    try {
      localStorage.setItem("rb-theme", "dark");
    } catch {
      /* still enforce DOM */
    }
    applyThemeClass();
    notifyThemeListeners();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
