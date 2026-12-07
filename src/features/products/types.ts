// Shapes of the DummyJSON data that ShopLens uses.
// Only the fields the app actually reads are listed; DummyJSON sends more.

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
}

/** DummyJSON wraps every product list in this envelope. */
export interface ProductListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
}

export type SortField = 'price' | 'rating' | 'title';
export type SortOrder = 'asc' | 'desc';

/**
 * Everything that decides which products are shown.
 * Phase 1 keeps this in Redux; Phase 2 keeps it in the URL
 * and uses it as the TanStack Query key.
 */
export interface ProductQuery {
  page: number; // 1-based
  pageSize: number;
  q?: string;
  category?: string; // category slug, e.g. "smartphones"
  sortBy?: SortField;
  order?: SortOrder;
}

/** Fields the inline edit is allowed to change. */
export type ProductUpdate = Partial<Pick<Product, 'title' | 'price' | 'stock'>>;
