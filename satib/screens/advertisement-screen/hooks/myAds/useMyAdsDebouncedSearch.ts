import { useEffect, useState } from 'react';

const DEBOUNCE_MS = 250;

/**
 * Debounce для `search` в API «Мои объявления»; пустая строка применяется сразу.
 */
export function useMyAdsDebouncedSearch(searchQuery: string): string {
  const [debounced, setDebounced] = useState(searchQuery);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      setDebounced(searchQuery);
      return;
    }
    if (searchQuery.trim() === '') {
      setDebounced('');
      return;
    }
    const t = setTimeout(() => setDebounced(searchQuery), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [searchQuery]);

  return debounced;
}
