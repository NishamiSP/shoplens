interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * Fully controlled: the parent owns the value.
 * Phase 1 keeps it in Redux; Phase 2 keeps a local draft and
 * debounces it into the URL.
 */
export function SearchBox({ value, onChange, placeholder = 'Search products…' }: SearchBoxProps) {
  return (
    <div className="search-box">
      <label htmlFor="product-search" className="visually-hidden">
        Search products
      </label>
      <input
        id="product-search"
        type="search"
        className="input"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-box__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
