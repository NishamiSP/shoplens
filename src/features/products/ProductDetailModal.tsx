// The product modal with its own data and its own local edit state.
// The page renders it with key={productId}, so opening a different product
// remounts it and the edit form resets by itself: no reset actions needed.

import { useState } from 'react';
import { ProductModal } from '../../shared/ui';
import { useCartStore } from '../cart/cartStore';
import { useProduct, useUpdateTitle } from './queries';

interface ProductDetailModalProps {
  productId: number;
  onClose: () => void;
}

export function ProductDetailModal({ productId, onClose }: ProductDetailModalProps) {
  const { data: product, isPending, error } = useProduct(productId);
  const updateTitle = useUpdateTitle();
  const addToCart = useCartStore((state) => state.addToCart);

  // UI state that only this modal cares about (was Phase 1's edit slice).
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const handleSave = () => {
    const title = draft.trim();
    if (title === '') return;

    // Optimistic: close the form now; the new title is already in the cache.
    // If the save fails, the cache rolls back and the form reopens with the draft.
    setIsEditing(false);
    updateTitle.mutate({ id: productId, title }, { onError: () => setIsEditing(true) });
  };

  return (
    <ProductModal
      isOpen
      product={product ?? null}
      isLoading={isPending}
      error={error ? error.message : null}
      onClose={onClose}
      onAddToCart={addToCart}
      edit={{
        isEditing,
        draft,
        isSaving: updateTitle.isPending,
        error: updateTitle.error ? updateTitle.error.message : null,
        onStart: () => {
          if (!product) return;
          updateTitle.reset();
          setDraft(product.title);
          setIsEditing(true);
        },
        onDraftChange: setDraft,
        onSave: handleSave,
        onCancel: () => setIsEditing(false),
      }}
    />
  );
}
