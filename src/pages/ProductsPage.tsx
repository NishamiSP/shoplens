// Phase 2 page: each kind of state lives in its natural home.
// - Server state:  TanStack Query hooks (useProducts, useCategories)
// - URL state:     nuqs (useProductParams): search, category, sort, page, open product
// - UI state:      useState (sidebar, cart drawer) and useDebouncedSearch (search draft)
// - Global state:  Zustand (cart, theme)
// No data-fetching effects and no loading/error flags written by hand.

import { useCallback, useState } from 'react';
import type { SortField, SortOrder } from '../features/products/types';
import { useCategories, usePrefetchProduct, useProducts } from '../features/products/queries';
import { PAGE_SIZE, useProductParams } from '../features/products/useProductParams';
import { useDebouncedSearch } from '../features/products/useDebouncedSearch';
import { ProductDetailModal } from '../features/products/ProductDetailModal';
import { selectCartCount, useCartStore } from '../features/cart/cartStore';
import { useThemeStore } from '../features/theme/themeStore';
import {
  CartDrawer,
  CategoryFilter,
  FilterSidebar,
  Pagination,
  ProductGrid,
  SearchBox,
  SortSelect,
  ThemeToggle,
} from '../shared/ui';

export default function ProductsPage() {
  // ---------- URL state ----------
  const { params, setParams, query } = useProductParams();

  // ---------- Server state ----------
  const products = useProducts(query);
  const categories = useCategories();
  const prefetchProduct = usePrefetchProduct();

  // ---------- UI state (only this page cares) ----------
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const commitSearch = useCallback(
    (q: string) => {
      // A new search starts again from page 1 (null removes the param).
      void setParams({ q: q || null, page: null });
    },
    [setParams]
  );
  const [searchDraft, setSearchDraft] = useDebouncedSearch(params.q ?? '', commitSearch);

  // ---------- Global client state ----------
  const cartItems = useCartStore((state) => state.items);
  const cartCount = useCartStore(selectCartCount);
  const addToCart = useCartStore((state) => state.addToCart);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const remove = useCartStore((state) => state.remove);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  // ---------- Handlers ----------

  // Stable reference: ProductModal uses onClose inside a useEffect.
  const closeProduct = useCallback(() => {
    void setParams({ product: null });
  }, [setParams]);

  const handleSortChange = (sortBy: SortField | undefined, order: SortOrder | undefined) => {
    void setParams({ sortBy: sortBy ?? null, order: order ?? null, page: null });
  };

  // ---------- Derived values (computed, never stored) ----------
  const data = products.data;
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;
  // DummyJSON can't search inside a category (see fetchProducts in api.ts).
  const isSearching = Boolean(query.q);

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__title">ShopLens</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <button type="button" className="button" onClick={() => setIsCartOpen(true)}>
          🛒 Cart ({cartCount})
        </button>
      </header>

      <div className="app-layout">
        <FilterSidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen((open) => !open)}>
          <CategoryFilter
            categories={categories.data ?? []}
            value={query.category}
            onChange={(slug) => void setParams({ category: slug ?? null, page: null })}
            isLoading={categories.isPending}
            disabled={isSearching}
          />
          <SortSelect sortBy={query.sortBy} order={query.order} onChange={handleSortChange} />
        </FilterSidebar>

        <main className="app-main">
          <SearchBox value={searchDraft} onChange={setSearchDraft} />

          <ProductGrid
            products={data?.products ?? []}
            isLoading={products.isPending}
            isRefreshing={products.isPlaceholderData}
            error={products.error ? products.error.message : null}
            onRetry={() => void products.refetch()}
            onSelect={(id) => void setParams({ product: id })}
            onAddToCart={addToCart}
            onHover={prefetchProduct}
          />

          <Pagination
            page={query.page}
            totalPages={totalPages}
            onPageChange={(page) => void setParams({ page })}
            // While the next page loads, the previous page's total is still shown.
            disabled={products.isPlaceholderData}
          />
        </main>
      </div>

      {params.product !== null && (
        <ProductDetailModal
          key={params.product}
          productId={params.product}
          onClose={closeProduct}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onIncrement={increment}
        onDecrement={decrement}
        onRemove={remove}
      />
    </>
  );
}
