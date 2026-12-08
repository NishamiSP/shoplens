// All async logic for Phase 1, written the way a typical Redux Toolkit app does it:
// createAsyncThunk around the shared API functions.
//
// Deliberately "normal" choices (these are what the bug checklist measures):
// - No AbortSignal: a slow, outdated request can still finish and overwrite newer data.
// - No caching: every call goes to the network, even for data we fetched seconds ago.
//
// The thunks live in their own file so slices can listen to each other's
// thunks without circular imports between slice files.

import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCategories, fetchProduct, fetchProducts, updateProduct } from '../features/products/api';
import type {
  Category,
  Product,
  ProductListResponse,
  ProductQuery,
} from '../features/products/types';

/** Load one page of products for the given query. */
export const loadProducts = createAsyncThunk<ProductListResponse, ProductQuery>(
  'products/load',
  (query) => fetchProducts(query)
);

/** Load the category list for the filter. */
export const loadCategories = createAsyncThunk<Category[], void>('categories/load', () =>
  fetchCategories()
);

/** Load one product for the detail modal. */
export const loadProduct = createAsyncThunk<Product, number>('productDetail/load', (id) =>
  fetchProduct(id)
);

/** Save an edited product title (DummyJSON only simulates the save). */
export const saveTitle = createAsyncThunk<Product, { id: number; title: string }>(
  'edit/saveTitle',
  ({ id, title }) => updateProduct(id, { title })
);
