interface PaginationProps {
  page: number; // 1-based
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
  // Hide only when there is nothing to navigate. If the current page is past
  // the end (e.g. page 2 of a 5-item category), keep the controls visible so
  // the user can get back to a page that has results.
  if (totalPages <= 1 && page <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="button"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page <= 1}
      >
        ← Previous
      </button>

      <span className="pagination__status" aria-current="page">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        className="button"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= totalPages}
      >
        Next →
      </button>
    </nav>
  );
}