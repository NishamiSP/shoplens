import { useEffect } from 'react';
import type { Product } from '../../features/products/types';
import { formatPrice } from './format';

/**
 * Inline title edit. All values come from the parent:
 * Phase 1 keeps the draft in Redux, Phase 2 in local useState.
 */
export interface TitleEditProps {
  isEditing: boolean;
  draft: string;
  isSaving: boolean;
  error?: string | null;
  onStart: () => void;
  onDraftChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

interface ProductModalProps {
  isOpen: boolean;
  product: Product | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  edit?: TitleEditProps;
}

export function ProductModal({
  isOpen,
  product,
  isLoading,
  error,
  onClose,
  onAddToCart,
  edit,
}: ProductModalProps) {
  // Close on Escape. This is behaviour, not state: nothing is stored here.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {isLoading && <p className="status">Loading product…</p>}

        {error && (
          <p className="status status--error" role="alert">
            Couldn't load this product: {error}
          </p>
        )}

        {product && !isLoading && !error && (
          <div className="modal__body">
            <img src={product.images[0] ?? product.thumbnail} alt="" className="modal__image" />

            <div className="modal__details">
              {edit?.isEditing ? (
                <form
                  className="title-edit"
                  onSubmit={(e) => {
                    e.preventDefault();
                    edit.onSave();
                  }}
                >
                  <label htmlFor="title-edit-input" className="visually-hidden">
                    Product title
                  </label>
                  <input
                    id="title-edit-input"
                    className="input"
                    value={edit.draft}
                    onChange={(e) => edit.onDraftChange(e.target.value)}
                    disabled={edit.isSaving}
                    autoFocus
                  />
                  <button type="submit" className="button button--primary" disabled={edit.isSaving}>
                    {edit.isSaving ? 'Saving…' : 'Save'}
                  </button>
                  <button type="button" className="button" onClick={edit.onCancel} disabled={edit.isSaving}>
                    Cancel
                  </button>
                  {edit.error && (
                    <p className="field__hint status--error" role="alert">
                      {edit.error}
                    </p>
                  )}
                </form>
              ) : (
                <div className="modal__title-row">
                  <h2 id="product-modal-title">{product.title}</h2>
                  {edit && (
                    <button type="button" className="button button--small" onClick={edit.onStart}>
                      Edit title
                    </button>
                  )}
                </div>
              )}

              <p className="modal__category">{product.category}</p>
              <p>{product.description}</p>
              <p className="modal__price">{formatPrice(product.price)}</p>
              <p className="modal__meta">
                ★ {product.rating.toFixed(1)} · {product.stock} in stock
              </p>

              <button
                type="button"
                className="button button--primary"
                onClick={() => onAddToCart(product)}
                disabled={product.stock === 0}
              >
                Add to cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
