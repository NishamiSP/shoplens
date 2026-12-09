// Local draft for the search box, committed to the URL after a pause.
// Replaces Phase 1's ui.searchInput and the debounce effect in the page.

import { useEffect, useState } from 'react';

/**
 * @param urlValue The search term currently in the URL ('' when none).
 * @param onCommit Writes a new term to the URL. Must be a stable function (useCallback).
 * @param delay    Pause in ms before committing.
 * @returns [draft, setDraft] for a controlled input.
 */
export function useDebouncedSearch(
  urlValue: string,
  onCommit: (value: string) => void,
  delay = 400
) {
  const [draft, setDraft] = useState(urlValue);

  // If the URL changes from outside (Back button, a pasted link), show the
  // new value in the box. Adjusting state during render is the pattern the
  // React docs recommend for this, instead of an effect.
  const [syncedValue, setSyncedValue] = useState(urlValue);
  if (urlValue !== syncedValue) {
    setSyncedValue(urlValue);
    setDraft(urlValue);
  }

  // Commit the draft after the user stops typing.
  useEffect(() => {
    const value = draft.trim();
    if (value === urlValue) return;

    const timer = setTimeout(() => onCommit(value), delay);
    return () => clearTimeout(timer);
  }, [draft, urlValue, onCommit, delay]);

  return [draft, setDraft] as const;
}
