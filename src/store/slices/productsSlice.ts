import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductQuery, SortField, SortOrder } from '../../features/products/types';
import { loadProducts, saveTitle } from '../thunks';
import type { Status } from '../types';

export const PAGE_SIZE = 12;

interface ProductsState {
  /** Which products to show. In Phase 2 this moves to the URL. */
  query: ProductQuery;
  items: Product[];
  total: number;
  status: Status;
  error: string | null;
}

const initialState: ProductsState = {
  query: { page: 1, pageSize: PAGE_SIZE },
  items: [],
  total: 0,
  status: 'idle',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      const q = action.payload || undefined;
      // Skip if nothing changed. Without this, the debounce effect's first run
      // writes `q: undefined` onto a query that has no `q` key yet. Immer counts
      // a new key as a change, so `query` gets a new reference and the products
      // effect fetches page 1 a second time on initial load.
      if (state.query.q === q) return;
      state.query.q = q;
      state.query.page = 1;
    },
    setCategory(state, action: PayloadAction<string | undefined>) {
      state.query.category = action.payload;
      state.query.page = 1;
    },
    setSort(state, action: PayloadAction<{ sortBy?: SortField; order?: SortOrder }>) {
      state.query.sortBy = action.payload.sortBy;
      state.query.order = action.payload.order;
      state.query.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.query.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        // Whichever request finishes last wins, even if it is an outdated one.
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      // The edited title has to be patched into every slice that holds a copy
      // of the product. Here is one copy...
      .addCase(saveTitle.fulfilled, (state, action) => {
        const item = state.items.find((p) => p.id === action.payload.id);
        if (item) item.title = action.payload.title;
      });
  },
});

export const { setSearch, setCategory, setSort, setPage } = productsSlice.actions;
export default productsSlice.reducer;

// ---------- Selectors ----------

interface WithProducts {
  products: ProductsState;
}

export const selectProductQuery = (state: WithProducts) => state.products.query;
export const selectProducts = (state: WithProducts) => state.products.items;
export const selectProductsStatus = (state: WithProducts) => state.products.status;
export const selectProductsError = (state: WithProducts) => state.products.error;
export const selectTotalPages = (state: WithProducts) =>
  Math.max(1, Math.ceil(state.products.total / state.products.query.pageSize));