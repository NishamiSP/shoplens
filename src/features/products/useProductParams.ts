// URL state for the product browser, handled by nuqs.
// Replaces Phase 1's products.query and productDetail.selectedId.
//
// Example URL: /?category=beauty&sortBy=price&order=asc&page=2&product=12

import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs';
import type { ProductQuery } from './types';

export const PAGE_SIZE = 12;

const SORT_FIELDS = ['price', 'rating', 'title'] as const;
const SORT_ORDERS = ['asc', 'desc'] as const;

export const productParamParsers = {
  page: parseAsInteger.withDefault(1),
  q: parseAsString,
  category: parseAsString,
  sortBy: parseAsStringLiteral(SORT_FIELDS),
  order: parseAsStringLiteral(SORT_ORDERS),
  /** Id of the product open in the modal. */
  product: parseAsInteger,
};

export function useProductParams() {
  // history: 'push' adds a browser history entry per change, so the Back
  // button steps through earlier views. (nuqs replaces the entry by default.)
  const [params, setParams] = useQueryStates(productParamParsers, { history: 'push' });

  // The shape the API layer expects. Missing params become undefined.
  const query: ProductQuery = {
    page: params.page,
    pageSize: PAGE_SIZE,
    q: params.q ?? undefined,
    category: params.category ?? undefined,
    sortBy: params.sortBy ?? undefined,
    order: params.order ?? undefined,
  };

  return { params, setParams, query };
}
