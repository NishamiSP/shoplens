// Plain functions for talking to DummyJSON.
// No React, no Redux, no TanStack Query in here: both phases call these
// exact functions, so any difference between the phases comes from state
// management, not from the network code.

import type {
  Category,
  Product,
  ProductListResponse,
  ProductQuery,
  ProductUpdate,
} from './types';

const BASE_URL = 'https://dummyjson.com';

/** Thrown for any non-2xx response, so callers can show the status. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Shared fetch wrapper.
 * fetch() does NOT reject on 404/500, so we check res.ok and throw.
 * Redux Toolkit's createAsyncThunk and TanStack Query both treat a
 * rejected promise as an error, so both phases get error handling for free.
 */
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, init);

  if (!res.ok) {
    throw new ApiError(res.status, `Request to ${path} failed with status ${res.status}`);
  }

  return (await res.json()) as T;
}

/**
 * Fetch one page of products.
 *
 * DummyJSON has separate endpoints for search and for a category, and
 * it cannot combine them. Rule used here: a search term takes priority and
 * the category is ignored while searching. The UI should make this clear
 * (for example, by clearing or disabling the category filter during a search).
 *
 * @param signal Optional AbortSignal. TanStack Query passes one automatically
 *               and cancels outdated requests; typical Phase 1 code does not.
 */
export function fetchProducts(
  query: ProductQuery,
  signal?: AbortSignal
): Promise<ProductListResponse> {
  const { page, pageSize, q, category, sortBy, order } = query;

  const params = new URLSearchParams({
    limit: String(pageSize),
    skip: String((page - 1) * pageSize),
  });

  if (sortBy) {
    params.set('sortBy', sortBy);
    params.set('order', order ?? 'asc');
  }

  let path: string;
  const term = q?.trim();

  if (term) {
    params.set('q', term);
    path = '/products/search';
  } else if (category) {
    path = `/products/category/${encodeURIComponent(category)}`;
  } else {
    path = '/products';
  }

  return request<ProductListResponse>(`${path}?${params.toString()}`, { signal });
}

/** Fetch the full category list for the filter. Changes rarely. */
export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  // DummyJSON also returns a `url` per category; we keep only slug and name.
  const categories = await request<Array<Category & { url?: string }>>('/products/categories', {
    signal,
  });
  return categories.map(({ slug, name }) => ({ slug, name }));
}

/** Fetch one product for the detail modal. */
export function fetchProduct(id: number, signal?: AbortSignal): Promise<Product> {
  return request<Product>(`/products/${id}`, { signal });
}

/**
 * Update a product (used by the inline title edit).
 *
 * NOTE: DummyJSON only simulates updates. The response contains your
 * changes, but nothing is saved, so the next fetch returns the original
 * data. That is useful for demonstrating optimistic updates and cache
 * invalidation, but mention it in the blog post so readers aren't confused.
 */
export function updateProduct(id: number, changes: ProductUpdate): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });
}
