import { useSyncExternalStore } from "react";

/* ─────────────────────────────────────────────────────────────
   Site theme: the usual "inferno" (dark and ember) or "doom"
   (marble and gold). The theme lives on <html data-theme>, so CSS
   does the recolouring; components subscribe for copy changes.
───────────────────────────────────────────────────────────── */
export type Theme = "inferno" | "doom";

const KEY = "infernos-theme";
const EVENT = "infernos:theme";
const REQUEST = "infernos:theme-request";

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "doom" ? "doom" : "inferno");

/** Switches instantly. The takeover animation calls this at its midpoint. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "doom") root.dataset.theme = "doom";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: theme }));
}

/** Restores the last choice before the first paint. */
export function restoreTheme() {
  try {
    if (localStorage.getItem(KEY) === "doom") document.documentElement.dataset.theme = "doom";
  } catch {
    /* ignore */
  }
}

/** Asks for a switch with the full takeover animation (see DoomTakeover). */
export const requestTheme = (theme: Theme) => window.dispatchEvent(new CustomEvent<Theme>(REQUEST, { detail: theme }));

export const onThemeRequest = (fn: (t: Theme) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<Theme>).detail);
  window.addEventListener(REQUEST, h);
  return () => window.removeEventListener(REQUEST, h);
};

export const onThemeChange = (fn: (t: Theme) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<Theme>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
};

export const useTheme = (): Theme => useSyncExternalStore(onThemeChange, getTheme, () => "inferno");
