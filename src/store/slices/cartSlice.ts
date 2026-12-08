// Real global client state: many components read the cart, and it
// should survive a reload. This slice stays in Phase 2 (as a Zustand store).

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../../features/cart/types';
import type { Product } from '../../features/products/types';

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const { id, title, price, thumbnail } = action.payload;
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ id, title, price, thumbnail, quantity: 1 });
      }
    },
    incrementQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart } =
  cartSlice.actions;
export default cartSlice.reducer;

// ---------- Selectors ----------

interface WithCart {
  cart: CartState;
}

export const selectCartItems = (state: WithCart) => state.cart.items;
export const selectCartCount = (state: WithCart) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
