// UI flags that only one or two components care about.
// A typical "one big store" app keeps these in Redux too;
// Phase 2 moves them back into local useState.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isSidebarOpen: boolean;
  isCartOpen: boolean;
  /** What the user is typing, before it is debounced into products.query.q. */
  searchInput: string;
}

const initialState: UiState = {
  isSidebarOpen: true,
  isCartOpen: false,
  searchInput: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    openCart(state) {
      state.isCartOpen = true;
    },
    closeCart(state) {
      state.isCartOpen = false;
    },
    setSearchInput(state, action: PayloadAction<string>) {
      state.searchInput = action.payload;
    },
  },
});

export const { toggleSidebar, openCart, closeCart, setSearchInput } = uiSlice.actions;
export default uiSlice.reducer;

// ---------- Selectors ----------

interface WithUi {
  ui: UiState;
}

export const selectIsSidebarOpen = (state: WithUi) => state.ui.isSidebarOpen;
export const selectIsCartOpen = (state: WithUi) => state.ui.isCartOpen;
export const selectSearchInput = (state: WithUi) => state.ui.searchInput;
