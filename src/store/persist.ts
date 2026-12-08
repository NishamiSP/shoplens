// Saves the cart and theme to localStorage and reads them back on startup.
// Only these two are persisted: everything else is either server data
// (fetched fresh) or short-lived UI state.

import type { CartState } from './slices/cartSlice';
import type { ThemeState } from './slices/themeSlice';

const STORAGE_KEY = 'shoplens:phase1';

export interface PersistedState {
  cart?: CartState;
  theme?: ThemeState;
}

export function loadPersistedState(): PersistedState | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as PersistedState;
  } catch {
    // Storage blocked or data corrupted: fall through to the defaults below.
  }

  // No saved theme yet: start from the operating system's preference.
  try {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return { theme: { theme: 'dark' } };
    }
  } catch {
    // matchMedia unavailable: use the slice defaults.
  }
  return undefined;
}

export function savePersistedState(state: Required<PersistedState>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: losing the cart on reload is acceptable here.
  }
}
