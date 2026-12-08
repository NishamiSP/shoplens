// Phase 1 page: every piece of state comes from the Redux store,
// and data is fetched in useEffect whenever the relevant state changes.
// Written the way a typical "one big store" app would be.

import { useCallback, useEffect } from 'react';
import type { Product, SortField, SortOrder } from '../features/products/types';
import {
  CartDrawer,
  CategoryFilter,
  FilterSidebar,
  Pagination,
  ProductGrid,
  ProductModal,
  SearchBox,
  SortSelect,
  ThemeToggle,
} from '../shared/ui';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadCategories, loadProduct, loadProducts, saveTitle } from '../store/thunks';
import {
  selectProductQuery,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
  selectTotalPages,
  setCategory,
  setPage,
  setSearch,
  setSort,
} from '../store/slices/productsSlice';
import { selectCategories, selectCategoriesStatus } from '../store/slices/categoriesSlice';
import {
  closeProduct,
  openProduct,
  selectProductDetail,
  selectProductDetailError,
  selectProductDetailStatus,
  selectSelectedProductId,
} from '../store/slices/productDetailSlice';
import {
  closeCart,
  openCart,
  selectIsCartOpen,
  selectIsSidebarOpen,
  selectSearchInput,
  setSearchInput,
  toggleSidebar,
} from '../store/slices/uiSlice';
import { cancelEdit, changeDraft, selectEdit, startEdit } from '../store/slices/editSlice';
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartCount,
  selectCartItems,
} from '../store/slices/cartSlice';
import { selectTheme, toggleTheme } from '../store/slices/themeSlice';

const SEARCH_DEBOUNCE_MS = 400;

export default function ProductsPage() {
  const dispatch = useAppDispatch();

  // ---------- Read everything from the store ----------
  const query = useAppSelector(selectProductQuery);
  const products = useAppSelector(selectProducts);
  const productsStatus = useAppSelector(selectProductsStatus);
  const productsError = useAppSelector(selectProductsError);
  const totalPages = useAppSelector(selectTotalPages);

  const categories = useAppSelector(selectCategories);
  const categoriesStatus = useAppSelector(selectCategoriesStatus);

  const selectedId = useAppSelector(selectSelectedProductId);
  const selectedProduct = useAppSelector(selectProductDetail);
  const detailStatus = useAppSelector(selectProductDetailStatus);
  const detailError = useAppSelector(selectProductDetailError);

  const isSidebarOpen = useAppSelector(selectIsSidebarOpen);
  const isCartOpen = useAppSelector(selectIsCartOpen);
  const searchInput = useAppSelector(selectSearchInput);

  const edit = useAppSelector(selectEdit);

  const cartItems = useAppSelector(selectCartItems);
  const cartCount = useAppSelector(selectCartCount);
  const theme = useAppSelector(selectTheme);

  // ---------- Fetch data when state changes ----------

  // Categories: once, on first visit.
  useEffect(() => {
    if (categoriesStatus === 'idle') {
      dispatch(loadCategories());
    }
  }, [categoriesStatus, dispatch]);

  // Products: every time the query changes. Immer gives `query` a new
  // reference only when one of its fields actually changed.
  useEffect(() => {
    dispatch(loadProducts(query));
  }, [query, dispatch]);

  // Product detail: every time a product is opened.
  useEffect(() => {
    if (selectedId !== null) {
      dispatch(loadProduct(selectedId));
    }
  }, [selectedId, dispatch]);

  // Search: copy the typed text into the query after the user pauses.
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(searchInput.trim()));
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, dispatch]);

  // ---------- Handlers ----------

  // Stable reference: ProductModal uses onClose inside a useEffect.
  const handleCloseModal = useCallback(() => {
    dispatch(closeProduct());
  }, [dispatch]);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  const handleSortChange = (sortBy: SortField | undefined, order: SortOrder | undefined) => {
    dispatch(setSort({ sortBy, order }));
  };

  const handleSaveTitle = () => {
    const title = edit.draft.trim();
    if (selectedId === null || title === '') return;
    dispatch(saveTitle({ id: selectedId, title }));
  };

  // DummyJSON can't search inside a category, so the filter is
  // disabled while a search is active (see fetchProducts in api.ts).
  const isSearching = Boolean(query.q);

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__title">ShopLens</h1>
        <ThemeToggle theme={theme} onToggle={() => dispatch(toggleTheme())} />
        <button type="button" className="button" onClick={() => dispatch(openCart())}>
          🛒 Cart ({cartCount})
        </button>
      </header>

      <div className="app-layout">
        <FilterSidebar isOpen={isSidebarOpen} onToggle={() => dispatch(toggleSidebar())}>
          <CategoryFilter
            categories={categories}
            value={query.category}
            onChange={(slug) => dispatch(setCategory(slug))}
            isLoading={categoriesStatus === 'loading'}
            disabled={isSearching}
          />
          <SortSelect sortBy={query.sortBy} order={query.order} onChange={handleSortChange} />
        </FilterSidebar>

        <main className="app-main">
          <SearchBox value={searchInput} onChange={(value) => dispatch(setSearchInput(value))} />

          <ProductGrid
            products={products}
            isLoading={productsStatus === 'loading' || productsStatus === 'idle'}
            error={productsError}
            onRetry={() => dispatch(loadProducts(query))}
            onSelect={(id) => dispatch(openProduct(id))}
            onAddToCart={handleAddToCart}
          />

          <Pagination
            page={query.page}
            totalPages={totalPages}
            onPageChange={(page) => dispatch(setPage(page))}
            // Only allow paging when the current list loaded successfully.
            // After a failure, `total` still belongs to the previous query,
            // so the page count could point past the end of the new results.
            disabled={productsStatus !== 'succeeded'}
          />
        </main>
      </div>

      <ProductModal
        isOpen={selectedId !== null}
        product={selectedProduct}
        isLoading={detailStatus === 'loading' || detailStatus === 'idle'}
        error={detailError}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
        edit={{
          isEditing: edit.isEditing,
          draft: edit.draft,
          isSaving: edit.status === 'loading',
          error: edit.error,
          onStart: () => selectedProduct && dispatch(startEdit(selectedProduct.title)),
          onDraftChange: (value) => dispatch(changeDraft(value)),
          onSave: handleSaveTitle,
          onCancel: () => dispatch(cancelEdit()),
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => dispatch(closeCart())}
        onIncrement={(id) => dispatch(incrementQuantity(id))}
        onDecrement={(id) => dispatch(decrementQuantity(id))}
        onRemove={(id) => dispatch(removeFromCart(id))}
      />
    </>
  );
}