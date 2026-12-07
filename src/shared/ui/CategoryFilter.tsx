import type { Category } from '../../features/products/types';

interface CategoryFilterProps {
  categories: Category[];
  /** Selected category slug, or undefined for "All". */
  value?: string;
  onChange: (slug: string | undefined) => void;
  isLoading?: boolean;
  /** Disabled while a search is active (DummyJSON can't combine them). */
  disabled?: boolean;
}

export function CategoryFilter({
  categories,
  value,
  onChange,
  isLoading = false,
  disabled = false,
}: CategoryFilterProps) {
  return (
    <div className="field">
      <label htmlFor="category-filter" className="field__label">
        Category
      </label>
      <select
        id="category-filter"
        className="input"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value || undefined)}
        disabled={disabled || isLoading}
      >
        <option value="">{isLoading ? 'Loading…' : 'All categories'}</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      {disabled && <p className="field__hint">Clear the search to filter by category.</p>}
    </div>
  );
}
