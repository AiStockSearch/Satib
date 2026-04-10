import { normalizeMapSearchQuery } from './geocoding.port';
import {
  applyMapTapCoordinate,
  applyMyLocationCoordinate,
  applySearchCandidate,
  buildRecommendationPinDataset,
  buildMarkerCardStackVm,
  createInitialMarkerCardStackVm,
  reduceMarkerCardStackVm,
  resolveDeterministicGeocodeCandidate,
  shouldSkipMapTopBarSubmit,
} from './pinFlow';

describe('pinFlow', () => {
  it('normalizes search query', () => {
    expect(normalizeMapSearchQuery('  Tashkent   city  ')).toBe('tashkent city');
  });

  it('applies search candidate', () => {
    const result = applySearchCandidate({
      id: '1',
      title: 'Ташкент',
      latitude: 41.31,
      longitude: 69.28,
    });
    expect(result.addressLabel).toBe('Ташкент');
    expect(result.coordinate.latitude).toBe(41.31);
  });

  it('uses reverse geocode for map tap', () => {
    const result = applyMapTapCoordinate(
      { latitude: 41.3, longitude: 69.27 },
      { addressLabel: 'Улица Навои, Ташкент' }
    );
    expect(result.addressLabel).toBe('Улица Навои, Ташкент');
  });

  it('falls back for map tap without reverse', () => {
    const result = applyMapTapCoordinate({ latitude: 41.3, longitude: 69.27 }, null);
    expect(result.addressLabel.includes('Точка:')).toBe(true);
  });

  it('falls back for my location without reverse', () => {
    const result = applyMyLocationCoordinate({ latitude: 41.3, longitude: 69.27 }, null);
    expect(result.addressLabel).toBe('Моё местоположение');
  });

  it('toggles card visibility on same marker re-press', () => {
    const initial = createInitialMarkerCardStackVm();
    const opened = reduceMarkerCardStackVm(initial, { type: 'MARKER_PRESSED', markerId: 'm1' });
    const toggled = reduceMarkerCardStackVm(opened, { type: 'MARKER_PRESSED', markerId: 'm1' });
    expect(opened.isVisible).toBe(true);
    expect(toggled.isVisible).toBe(false);
  });

  it('switches marker and resets active index', () => {
    const initial = createInitialMarkerCardStackVm();
    const openedA = reduceMarkerCardStackVm(initial, { type: 'MARKER_PRESSED', markerId: 'm1' });
    const withIndex = {
      ...openedA,
      items: [
        {
          id: 'a',
          mediaUrls: [],
          priceLabel: '1',
          title: 'A',
          metaLine: '',
          locationLine: '',
          isFavorite: false,
        },
        {
          id: 'b',
          mediaUrls: [],
          priceLabel: '2',
          title: 'B',
          metaLine: '',
          locationLine: '',
          isFavorite: false,
        },
      ],
      activeIndex: 1,
    };
    const openedB = reduceMarkerCardStackVm(withIndex, { type: 'MARKER_PRESSED', markerId: 'm2' });
    expect(openedB.markerId).toBe('m2');
    expect(openedB.activeIndex).toBe(0);
    expect(openedB.isVisible).toBe(true);
  });

  it('hides card on map press', () => {
    const initial = createInitialMarkerCardStackVm();
    const opened = reduceMarkerCardStackVm(initial, { type: 'MARKER_PRESSED', markerId: 'm1' });
    const hidden = reduceMarkerCardStackVm(opened, { type: 'MAP_PRESSED' });
    expect(hidden.isVisible).toBe(false);
  });

  it('builds marker card stack vm and keeps clamped active index', () => {
    const prev = {
      markerId: 'm1',
      isVisible: true,
      activeIndex: 5,
      items: [],
    };
    const stack = buildMarkerCardStackVm({
      markerId: 'm1',
      previous: prev,
      sourceItems: [
        {
          id: 'l1',
          title: 'Listing #1',
          priceLabel: '2 000 UZS',
          city: 'Tashkent',
          district: 'Yunusabad',
          address: 'Navoiy 12',
          mediaUrls: ['https://example.com/1.jpg'],
        },
        {
          id: 'l2',
          title: 'Listing #2',
          priceLabel: '3 000 UZS',
          city: 'Tashkent',
          address: 'Amir Temur 10',
        },
      ],
    });
    expect(stack.items).toHaveLength(2);
    expect(stack.activeIndex).toBe(1);
    expect(stack.items[0]?.locationLine).toContain('Navoiy 12');
    expect(stack.isVisible).toBe(true);
  });

  it('clamps card index change for long marker stack', () => {
    const stack = buildMarkerCardStackVm({
      markerId: 'm5',
      sourceItems: Array.from({ length: 5 }).map((_, index) => ({
        id: `l-${index}`,
        title: `Listing ${index}`,
        priceLabel: `${index} UZS`,
      })),
      previous: { markerId: 'm5', activeIndex: 0, isVisible: true, items: [] },
    });
    const updated = reduceMarkerCardStackVm(stack, { type: 'CARD_INDEX_CHANGED', index: 99 });
    expect(updated.activeIndex).toBe(4);
  });

  it('builds recommendation pin dataset with dedupe and dropped diagnostics', () => {
    const dataset = buildRecommendationPinDataset([
      { id: 'a1', latitude: 41.3111, longitude: 69.2797, priceLabel: '1 000 UZS' },
      { id: 'a2', latitude: '41.3111', longitude: '69.2797', priceLabel: '1 200 UZS' },
      { id: 'a3', latitude: null, longitude: 69.2, priceLabel: 'bad-missing' },
      { id: 'a4', latitude: 'abc', longitude: 69.2, priceLabel: 'bad-invalid' },
      { id: 'a5', latitude: 100, longitude: 69.2, priceLabel: 'bad-range' },
    ]);

    expect(dataset.pins).toHaveLength(1);
    const pinId = dataset.pins[0]?.id ?? '';
    expect(dataset.byPinId[pinId]).toEqual(['a1', 'a2']);
    expect(dataset.dropped).toEqual(
      expect.arrayContaining([
        { listingId: 'a3', reason: 'missing-coordinate' },
        { listingId: 'a4', reason: 'invalid-coordinate' },
        { listingId: 'a5', reason: 'out-of-bounds' },
      ])
    );
  });

  it('keeps all valid pins for nearest cardinalities 3,5,7,8', () => {
    const counts = [3, 5, 7, 8];
    for (const count of counts) {
      const source = Array.from({ length: count }).map((_, index) => ({
        id: `l-${count}-${index}`,
        latitude: 41.2 + index * 0.001,
        longitude: 69.2 + index * 0.001,
        priceLabel: `${index} UZS`,
      }));
      const dataset = buildRecommendationPinDataset(source);
      expect(dataset.pins).toHaveLength(count);
      expect(dataset.dropped).toHaveLength(0);
    }
  });

  it('skips duplicate top bar submit for same stage/query', () => {
    expect(
      shouldSkipMapTopBarSubmit(
        { stage: 'city-resolved', normalizedQuery: 'уфа проспект октября 92' },
        { stage: 'city-resolved', normalizedQuery: 'уфа проспект октября 92' }
      )
    ).toBe(true);
    expect(
      shouldSkipMapTopBarSubmit(
        { stage: 'city-resolved', normalizedQuery: 'уфа проспект октября 92' },
        { stage: 'address-resolved', normalizedQuery: 'уфа проспект октября 92' }
      )
    ).toBe(false);
  });

  it('resolves deterministic candidate for ambiguous city results', () => {
    const candidate = resolveDeterministicGeocodeCandidate({
      normalizedQuery: 'уфа',
      candidates: [
        { id: '2', title: 'Уфа, проспект Октября', latitude: 54.73, longitude: 55.95 },
        { id: '1', title: 'Уфа', latitude: 54.7388, longitude: 55.9721 },
        { id: '3', title: 'Старая Уфа', latitude: 54.7, longitude: 55.9 },
      ],
    });
    expect(candidate?.id).toBe('1');
  });

  it('does not skip submit when checkpoint is missing', () => {
    expect(
      shouldSkipMapTopBarSubmit(null, {
        stage: 'idle',
        normalizedQuery: 'уфа',
      })
    ).toBe(false);
  });

  it('resolves deterministic candidate by stable tie-breakers', () => {
    const candidate = resolveDeterministicGeocodeCandidate({
      normalizedQuery: 'уфа',
      candidates: [
        { id: 'b', title: 'Уфа', latitude: 54.8, longitude: 55.95 },
        { id: 'a', title: 'Уфа', latitude: 54.7, longitude: 55.95 },
      ],
    });
    expect(candidate?.id).toBe('a');
  });
});
