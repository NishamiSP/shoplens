// Real global client state: the cart. Read by the header and the drawer,
// changed from product cards and the modal, and kept across reloads.
// Replaces Phase 1's cart slice (same behaviour, smaller setup).

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../products/types';
import type { CartItem } from './types';

interface CartStore {
  items: CartItem[];
  addToCart: (product: Product) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  remove: (id: number) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addToCart: ({ id, title, price, thumbnail }) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === id);
          return {
            items: existing
              ? state.items.map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                )
              : [...state.items, { id, title, price, thumbnail, quantity: 1 }],
          };
        }),

      increment: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decrement: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
          ),
        })),

      remove: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
    }),
    {
      name: 'shoplens:phase2:cart',
      // Save only the data, not the functions.
      partialize: (state) => ({ items: state.items }),
    }
  )
);

/** Total number of items, for the header button. */
export const selectCartCount = (state: CartStore) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
