import { createSlice } from '@reduxjs/toolkit';
import type { Category } from '../../features/products/types';
import { loadCategories } from '../thunks';
import type { Status } from '../types';

interface CategoriesState {
  items: Category[];
  status: Status;
  error: string | null;
}

const initialState: CategoriesState = {
  items: [],
  status: 'idle',
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export default categoriesSlice.reducer;

// ---------- Selectors ----------

interface WithCategories {
  categories: CategoriesState;
}

export const selectCategories = (state: WithCategories) => state.categories.items;
export const selectCategoriesStatus = (state: WithCategories) => state.categories.status;
