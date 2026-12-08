// Phase 1: one Redux store holds everything, server data, URL-like state,
// UI flags and form drafts, alongside the genuinely global cart and theme.

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import categoriesReducer from './slices/categoriesSlice';
import productDetailReducer from './slices/productDetailSlice';
import uiReducer from './slices/uiSlice';
import editReducer from './slices/editSlice';
import cartReducer from './slices/cartSlice';
import themeReducer from './slices/themeSlice';
import { loadPersistedState, savePersistedState } from './persist';

// Combine the reducers first, so RootState comes from the reducer itself.
// That lets TypeScript treat preloadedState as Partial<RootState>
// (only cart and theme are preloaded).
const rootReducer = combineReducers({
  // Server state (moves to TanStack Query in Phase 2)
  products: productsReducer,
  categories: categoriesReducer,
  productDetail: productDetailReducer,
  // UI state and form drafts (move to local useState / the URL in Phase 2)
  ui: uiReducer,
  edit: editReducer,
  // Global client state (stays global in Phase 2)
  cart: cartReducer,
  theme: themeReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadPersistedState(),
});

export type AppDispatch = typeof store.dispatch;

// ---------- Side effects: persist cart + theme, apply theme to <html> ----------

function applyTheme(theme: RootState['theme']['theme']) {
  document.documentElement.dataset.theme = theme;
}

let previousCart = store.getState().cart;
let previousTheme = store.getState().theme;
applyTheme(previousTheme.theme);

store.subscribe(() => {
  const { cart, theme } = store.getState();

  // Immer gives a new object reference only when something changed,
  // so this skips the save for every unrelated action.
  if (cart === previousCart && theme === previousTheme) return;

  if (theme !== previousTheme) applyTheme(theme.theme);
  previousCart = cart;
  previousTheme = theme;
  savePersistedState({ cart, theme });
});