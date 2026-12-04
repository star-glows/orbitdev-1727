"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  getSystemThemeServerSnapshot,
  getSystemThemeSnapshot,
  getThemeServerSnapshot,
  getThemeSnapshot,
  resolveTheme,
  setStoredTheme,
  subscribeSystemTheme,
  subscribeTheme,
  type ResolvedTheme,
  type Theme,
} from "@/lib/theme";

interface ThemeContextValue {
  /** The user's choice, including `system`. */
  theme: Theme;
  /** The theme actually painted right now. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Owns the theme preference.
 *
 * - Both the stored preference and the OS colour scheme are read as external
 *   stores (`useSyncExternalStore`), so there is no state/effect loop and no
 *   hydration mismatch: the server snapshot always renders `DEFAULT_THEME`.
 * - The inline script in `app/layout.tsx` paints the right theme before first
 *   paint; the effect below only keeps `<html>` in sync with later changes.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getSystemThemeServerSnapshot,
  );

  const resolvedTheme = resolveTheme(theme, systemTheme === "dark");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const setTheme = useCallback((next: Theme) => setStoredTheme(next), []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}
