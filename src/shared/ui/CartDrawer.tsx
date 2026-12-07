import type { CartItem } from '../../features/cart/types';
import { formatPrice } from './format';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
}

export function CartDrawer({ isOpen, items, onClose, onIncrement, onDecrement, onRemove }: CartDrawerProps) {
  if (!isOpen) return null;

  // Derived values: computed from props, never stored.
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="drawer__header">
          <h2 id="cart-title">Cart ({itemCount})</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </header>

        {items.length === 0 ? (
          <p className="status">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.thumbnail} alt="" className="cart-item__image" />
                  <div className="cart-item__info">
                    <p className="cart-item__title">{item.title}</p>
                    <p>{formatPrice(item.price)}</p>
                  </div>
                  <div className="cart-item__qty">
                    <button
                      type="button"
                      className="button button--small"
                      onClick={() => onDecrement(item.id)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span aria-label="Quantity">{item.quantity}</span>
                    <button
                      type="button"
                      className="button button--small"
                      onClick={() => onIncrement(item.id)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="button button--small button--ghost"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <footer className="drawer__footer">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
