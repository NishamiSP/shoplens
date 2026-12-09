// Server state for products, handled by TanStack Query.
// Replaces Phase 1's products, categories, productDetail and edit slices,
// their thunks, and every status/error flag.

import { useCallback } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchCategories, fetchProduct, fetchProducts, updateProduct } from './api';
import type { Product, ProductListResponse, ProductQuery } from './types';

// ---------- Query keys ----------
// One place that defines every cache key, so reads, prefetches and
// invalidations always agree on the shape.
export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (query: ProductQuery) => [...productKeys.lists(), query] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
  categories: ['categories'] as const,
};

// ---------- Reads ----------

/**
 * One page of products for the given query.
 * - The query object is part of the key, so each page/filter combination
 *   is cached separately (page 1 -> 2 -> 1 reads page 1 from the cache).
 * - `signal` lets TanStack Query cancel a request that is no longer needed,
 *   and only the response for the current key is ever shown: no race.
 * - keepPreviousData keeps the old page on screen while the next one loads.
 */
export function useProducts(query: ProductQuery) {
  return useQuery({
    queryKey: productKeys.list(query),
    queryFn: ({ signal }) => fetchProducts(query, signal),
    placeholderData: keepPreviousData,
  });
}

/** The category list changes rarely, so it stays fresh for an hour. */
export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories,
    queryFn: ({ signal }) => fetchCategories(signal),
    staleTime: 60 * 60 * 1000,
  });
}

/** One product for the detail modal. */
export function useProduct(id: number) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: ({ signal }) => fetchProduct(id, signal),
  });
}

/**
 * Returns a function that loads a product into the cache ahead of time.
 * Called when the pointer moves over a product card, so the modal usually
 * opens with the data already there. Respects staleTime, so hovering the
 * same card again within 30 seconds sends nothing.
 */
export function usePrefetchProduct() {
  const queryClient = useQueryClient();

  return useCallback(
    (id: number) => {
      void queryClient.prefetchQuery({
        queryKey: productKeys.detail(id),
        queryFn: ({ signal }) => fetchProduct(id, signal),
      });
    },
    [queryClient]
  );
}

// ---------- Write: edit a product title ----------

interface UpdateTitleVariables {
  id: number;
  title: string;
}

interface UpdateTitleContext {
  previousDetail: Product | undefined;
  previousLists: Array<[readonly unknown[], ProductListResponse | undefined]>;
}

/**
 * Optimistic title update.
 * 1. onMutate: show the new title everywhere in the cache immediately.
 * 2. onError: put the old values back if the save fails.
 * 3. onSettled: refetch the affected queries so the cache matches the server.
 *
 * DummyJSON caveat: it doesn't really save edits, so step 3 brings the
 * original title back. On a real backend, step 3 confirms the change.
 */
export function useUpdateTitle() {
  const queryClient = useQueryClient();

  return useMutation<Product, Error, UpdateTitleVariables, UpdateTitleContext>({
    mutationFn: ({ id, title }) => updateProduct(id, { title }),

    onMutate: async ({ id, title }) => {
      // Stop in-flight fetches from overwriting the optimistic value.
      await queryClient.cancelQueries({ queryKey: productKeys.detail(id) });
      await queryClient.cancelQueries({ queryKey: productKeys.lists() });

      const previousDetail = queryClient.getQueryData<Product>(productKeys.detail(id));
      const previousLists = queryClient.getQueriesData<ProductListResponse>({
        queryKey: productKeys.lists(),
      });

      // One cache, so one update covers the modal and every cached page.
      queryClient.setQueryData<Product>(productKeys.detail(id), (old) =>
        old ? { ...old, title } : old
      );
      queryClient.setQueriesData<ProductListResponse>({ queryKey: productKeys.lists() }, (old) =>
        old
          ? { ...old, products: old.products.map((p) => (p.id === id ? { ...p, title } : p)) }
          : old
      );

      return { previousDetail, previousLists };
    },

    onError: (_error, { id }, context) => {
      if (!context) return;
      queryClient.setQueryData(productKeys.detail(id), context.previousDetail);
      for (const [key, data] of context.previousLists) {
        queryClient.setQueryData(key, data);
      }
    },

    onSettled: (_data, _error, { id }) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}
