import type { Product } from '../../features/products/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  /** True while the first load is in progress (no products to show yet). */
  isLoading: boolean;
  /** True while new data is loading but old products are still shown. */
  isRefreshing?: boolean;
  error: string | null;
  onRetry?: () => void;
  onSelect: (id: number) => void;
  onAddToCart: (product: Product) => void;
  onHover?: (id: number) => void;
  skeletonCount?: number;
}

export function ProductGrid({
  products,
  isLoading,
  isRefreshing = false,
  error,
  onRetry,
  onSelect,
  onAddToCart,
  onHover,
  skeletonCount = 12,
}: ProductGridProps) {
  if (error) {
    return (
      <div className="status status--error" role="alert">
        <p>Couldn't load products: {error}</p>
        {onRetry && (
          <button type="button" className="button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <div key={i} className="product-card product-card--skeleton" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="status">
        <p>No products match your filters.</p>
      </div>
    );
  }

  return (
    <div className={`product-grid${isRefreshing ? ' product-grid--refreshing' : ''}`} aria-busy={isRefreshing}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelect={onSelect}
          onAddToCart={onAddToCart}
          onHover={onHover}
        />
      ))}
    </div>
  );
}
