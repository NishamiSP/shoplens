// Real global client state: the theme, kept across reloads.
// Replaces Phase 1's theme slice and the store subscriber that applied it.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme } from '../../shared/ui';

interface ThemeStore {
  theme: Theme;
  toggleTheme: () => void;
}

/** First visit: follow the operating system's light/dark setting. */
function systemTheme(): Theme {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: systemTheme(),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'shoplens:phase2:theme',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);

// Apply the theme to <html> now and whenever it changes.
// localStorage is synchronous, so the saved theme is already loaded here.
function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

applyTheme(useThemeStore.getState().theme);
useThemeStore.subscribe((state) => applyTheme(state.theme));
