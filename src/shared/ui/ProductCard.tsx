import type { Product } from '../../features/products/types';
import { formatPrice } from './format';

interface ProductCardProps {
  product: Product;
  onSelect: (id: number) => void;
  onAddToCart: (product: Product) => void;
  /** Phase 2 uses this to prefetch the product detail on hover. */
  onHover?: (id: number) => void;
}

export function ProductCard({ product, onSelect, onAddToCart, onHover }: ProductCardProps) {
  return (
    <article className="product-card" onMouseEnter={() => onHover?.(product.id)}>
      <button
        type="button"
        className="product-card__open"
        onClick={() => onSelect(product.id)}
        aria-label={`View details for ${product.title}`}
      >
        <img src={product.thumbnail} alt="" className="product-card__image" loading="lazy" />
        <h3 className="product-card__title">{product.title}</h3>
      </button>

      <p className="product-card__meta">
        <span className="product-card__price">{formatPrice(product.price)}</span>
        <span className="product-card__rating" aria-label={`Rated ${product.rating} out of 5`}>
          ★ {product.rating.toFixed(1)}
        </span>
      </p>

      <button
        type="button"
        className="button button--primary"
        onClick={() => onAddToCart(product)}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
      </button>
    </article>
  );
}
