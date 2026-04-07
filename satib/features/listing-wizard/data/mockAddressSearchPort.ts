import type { AddressSearchPort, AddressSearchSuggestion } from './addressSearchTypes';

const MOCK_SUGGESTIONS: AddressSearchSuggestion[] = [
  {
    id: 'mock-1',
    primaryText: 'ул. Навои, 1',
    secondaryText: 'Ташкент',
    kind: 'street',
    sortRank: 10,
    position: { latitude: 41.311151, longitude: 69.279737 },
    formattedLabel: 'Ташкент, ул. Навои, 1',
  },
  {
    id: 'mock-2',
    primaryText: 'проспект Мустакиллик',
    secondaryText: 'Ташкент',
    kind: 'street',
    sortRank: 11,
    position: { latitude: 41.2995, longitude: 69.2401 },
    formattedLabel: 'Ташкент, проспект Мустакиллик',
  },
];

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const t = setTimeout(() => {
      if (signal?.aborted) {
        reject(new DOMException('Aborted', 'AbortError'));
        return;
      }
      resolve();
    }, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(t);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true },
    );
  });
}

/** Детерминированный порт для разработки и RNTL (до production-адаптера). */
export function createMockAddressSearchPort(options?: { searchDelayMs?: number }): AddressSearchPort {
  const searchDelayMs = options?.searchDelayMs ?? 0;

  return {
    async searchSuggestions(query: string, signal?: AbortSignal): Promise<AddressSearchSuggestion[]> {
      if (searchDelayMs > 0) {
        await sleep(searchDelayMs, signal);
      } else if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      const q = query.trim().toLowerCase();
      if (!q) return [];
      return MOCK_SUGGESTIONS.filter(
        (s) =>
          s.primaryText.toLowerCase().includes(q) ||
          (s.secondaryText?.toLowerCase().includes(q) ?? false) ||
          s.formattedLabel.toLowerCase().includes(q),
      );
    },

    async reverseGeocode(
      latitude: number,
      longitude: number,
      signal?: AbortSignal,
    ): Promise<{ formattedLabel: string; position: { latitude: number; longitude: number } } | null> {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      return {
        formattedLabel: `Mock ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        position: { latitude, longitude },
      };
    },
  };
}
