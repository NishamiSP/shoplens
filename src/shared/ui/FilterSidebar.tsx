import type { ReactNode } from 'react';

interface FilterSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function FilterSidebar({ isOpen, onToggle, children }: FilterSidebarProps) {
  return (
    <aside className={`filter-sidebar${isOpen ? ' filter-sidebar--open' : ''}`}>
      <button
        type="button"
        className="button filter-sidebar__toggle"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="filter-panel"
      >
        {isOpen ? 'Hide filters' : 'Show filters'}
      </button>

      <div id="filter-panel" className="filter-sidebar__panel" hidden={!isOpen}>
        {children}
      </div>
    </aside>
  );
}
