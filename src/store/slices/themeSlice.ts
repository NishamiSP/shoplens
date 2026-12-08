// Real global client state, persisted across reloads.
// Stays global in Phase 2 as well.

import { createSlice } from '@reduxjs/toolkit';
import type { Theme } from '../../shared/ui';

export interface ThemeState {
  theme: Theme;
}

const initialState: ThemeState = {
  theme: 'light',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

// ---------- Selectors ----------

interface WithTheme {
  theme: ThemeState;
}

export const selectTheme = (state: WithTheme) => state.theme.theme;
