// A static preview of every shared component, fed with sample data.
// There is deliberately NO state here: handlers only log to the console.
// Flip the constants below to see the loading, error, modal and cart views.
// This page is only for main; each phase replaces it with real state.

import type { Product } from './features/products/types';
import { sampleCart, sampleCategories, sampleProducts } from './data/sampleData';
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
} from './shared/ui';

const SHOW_LOADING = false;
const SHOW_ERROR = false;
const SHOW_MODAL = false;
const SHOW_MODAL_EDITING = false;
const SHOW_CART = false;
const SIDEBAR_OPEN = true;

const log =
  (name: string) =>
  (...args: unknown[]) =>
    console.log(`[preview] ${name}`, ...args);

export default function UiPreview() {
  const selected: Product = sampleProducts[0];

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__title">ShopLens</h1>
        <ThemeToggle theme="light" onToggle={log('toggle theme')} />
        <button type="button" className="button" onClick={log('open cart')}>
          🛒 Cart ({sampleCart.reduce((n, i) => n + i.quantity, 0)})
        </button>
      </header>

      <div className="app-layout">
        <FilterSidebar isOpen={SIDEBAR_OPEN} onToggle={log('toggle sidebar')}>
          <CategoryFilter categories={sampleCategories} value="beauty" onChange={log('category')} />
          <SortSelect sortBy="price" order="asc" onChange={log('sort')} />
        </FilterSidebar>

        <main className="app-main">
          <SearchBox value="" onChange={log('search')} />

          <ProductGrid
            products={sampleProducts}
            isLoading={SHOW_LOADING}
            error={SHOW_ERROR ? 'Network error' : null}
            onRetry={log('retry')}
            onSelect={log('select product')}
            onAddToCart={log('add to cart')}
            onHover={log('hover product')}
          />

          <Pagination page={2} totalPages={9} onPageChange={log('page')} />
        </main>
      </div>

      <ProductModal
        isOpen={SHOW_MODAL}
        product={selected}
        isLoading={false}
        error={null}
        onClose={log('close modal')}
        onAddToCart={log('add to cart')}
        edit={{
          isEditing: SHOW_MODAL_EDITING,
          draft: selected.title,
          isSaving: false,
          onStart: log('start edit'),
          onDraftChange: log('draft change'),
          onSave: log('save edit'),
          onCancel: log('cancel edit'),
        }}
      />

      <CartDrawer
        isOpen={SHOW_CART}
        items={sampleCart}
        onClose={log('close cart')}
        onIncrement={log('increment')}
        onDecrement={log('decrement')}
        onRemove={log('remove')}
      />
    </>
  );
}
