import type { SortField, SortOrder } from '../../features/products/types';

interface SortSelectProps {
  sortBy?: SortField;
  order?: SortOrder;
  onChange: (sortBy: SortField | undefined, order: SortOrder | undefined) => void;
}

const OPTIONS: Array<{ label: string; sortBy?: SortField; order?: SortOrder }> = [
  { label: 'Default' },
  { label: 'Price: low to high', sortBy: 'price', order: 'asc' },
  { label: 'Price: high to low', sortBy: 'price', order: 'desc' },
  { label: 'Rating: high to low', sortBy: 'rating', order: 'desc' },
  { label: 'Title: A to Z', sortBy: 'title', order: 'asc' },
  { label: 'Title: Z to A', sortBy: 'title', order: 'desc' },
];

const toKey = (sortBy?: SortField, order?: SortOrder) => (sortBy ? `${sortBy}-${order ?? 'asc'}` : '');

export function SortSelect({ sortBy, order, onChange }: SortSelectProps) {
  return (
    <div className="field">
      <label htmlFor="sort-select" className="field__label">
        Sort by
      </label>
      <select
        id="sort-select"
        className="input"
        value={toKey(sortBy, order)}
        onChange={(e) => {
          const picked = OPTIONS.find((o) => toKey(o.sortBy, o.order) === e.target.value);
          onChange(picked?.sortBy, picked?.order);
        }}
      >
        {OPTIONS.map((o) => (
          <option key={o.label} value={toKey(o.sortBy, o.order)}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
