export const THEME_STORAGE_KEY = "devsphere-theme";

export const THEMES = ["dark", "light", "system"] as const;

export type Theme = (typeof THEMES)[number];

export type ResolvedTheme = "dark" | "light";

/**
 * Dark-first: the marketing surface is designed for dark, so a first-time
 * visitor gets dark until they choose otherwise (`light` or `system`).
 */
export const DEFAULT_THEME: Theme = "dark";

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEMES as readonly string[]).includes(value);
}

export function resolveTheme(theme: Theme, prefersDark: boolean): ResolvedTheme {
  if (theme === "system") return prefersDark ? "dark" : "light";
  return theme;
}

/** Reads the stored preference. Safe on the server (returns null). */
export function readStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage disabled: the in-memory state still applies.
  }
}

/* ------------------------------------------------------------------ *
 * External store: the stored preference is the source of truth.
 * Read through `useSyncExternalStore` (see theme-provider) so there is no
 * state-to-DOM effect loop and no hydration mismatch.
 * ------------------------------------------------------------------ */

const themeListeners = new Set<() => void>();

function emitThemeChange(): void {
  for (const listener of themeListeners) listener();
}

/** Subscribe to preference changes, including other tabs. */
export function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    themeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Client snapshot. Returns a primitive, so it is referentially stable. */
export function getThemeSnapshot(): Theme {
  return readStoredTheme() ?? DEFAULT_THEME;
}

/** Server/hydration snapshot: must match what the server rendered. */
export function getThemeServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

/** Persists the choice and notifies subscribers. */
export function setStoredTheme(theme: Theme): void {
  writeStoredTheme(theme);
  emitThemeChange();
}

let darkMediaQuery: MediaQueryList | null = null;

function getDarkMediaQuery(): MediaQueryList {
  darkMediaQuery ??= window.matchMedia("(prefers-color-scheme: dark)");
  return darkMediaQuery;
}

/** Subscribe to OS colour-scheme changes. */
export function subscribeSystemTheme(listener: () => void): () => void {
  const media = getDarkMediaQuery();
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function getSystemThemeSnapshot(): ResolvedTheme {
  return getDarkMediaQuery().matches ? "dark" : "light";
}

export function getSystemThemeServerSnapshot(): ResolvedTheme {
  return "dark";
}

/**
 * Runs before first paint in `app/layout.tsx` so the correct theme is on
 * `<html>` and there is no flash of the wrong theme. Kept as a string because
 * it must execute synchronously in the document, ahead of React hydration.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}",s=localStorage.getItem(k),t=(s==="light"||s==="dark"||s==="system")?s:"${DEFAULT_THEME}",m=window.matchMedia("(prefers-color-scheme: dark)").matches,d=t==="system"?(m?"dark":"light"):t,e=document.documentElement;e.dataset.theme=d;e.style.colorScheme=d;}catch(_){var e=document.documentElement;e.dataset.theme="dark";e.style.colorScheme="dark";}})();`;
