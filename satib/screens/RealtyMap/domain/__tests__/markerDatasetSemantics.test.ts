import { mergeMarkersByListingId, type MarkerLike } from '../mergeMarkersByListingId';
import { resolveMarkerColorByRealtySubcategory } from '../markerColorSemantics';
import { shouldShowFavoriteHeart } from '../markerFavoriteSemantics';
import { filterRealtyMarkers } from '../realtyCategoryFilter';

describe('marker dataset semantics', () => {
  it('mergeMarkersByListingId deduplicates by listingId and keeps update semantics', () => {
    const previous: MarkerLike[] = [
      { listingId: '1', priceLabel: 'A', subcategorySlug: 'buy-home' },
      { listingId: '3', priceLabel: 'Z', subcategorySlug: 'other' },
    ];
    const incoming: MarkerLike[] = [
      { listingId: '1', priceLabel: 'B', subcategorySlug: 'travel' },
      { listingId: '2', priceLabel: 'C', subcategorySlug: 'long-rent' },
    ];

    const merged = mergeMarkersByListingId(previous, incoming);

    expect(merged).toHaveLength(3);
    expect(merged.find((x) => x.listingId === '1')).toEqual(
      expect.objectContaining({ priceLabel: 'B', subcategorySlug: 'travel' }),
    );
    expect(merged.map((x) => x.listingId)).toEqual(['1', '3', '2']);
  });

  it('filterRealtyMarkers keeps only realty and applies subcategory filtering', () => {
    const markers: MarkerLike[] = [
      { listingId: '1', categorySlug: 'realty', subcategorySlug: 'buy-home' },
      { listingId: '2', categorySlug: 'realty', subcategorySlug: 'travel' },
      { listingId: '3', categorySlug: 'cars', subcategorySlug: 'buy-home' },
    ];

    expect(filterRealtyMarkers(markers, 'all').map((x) => x.listingId)).toEqual(['1', '2']);
    expect(filterRealtyMarkers(markers, 'buy-home').map((x) => x.listingId)).toEqual(['1']);
  });

  it('resolveMarkerColorByRealtySubcategory is deterministic with fallback', () => {
    expect(resolveMarkerColorByRealtySubcategory('buy-home')).toBe('#2E7D32');
    expect(resolveMarkerColorByRealtySubcategory('commercial')).toBe('#6A1B9A');
    expect(resolveMarkerColorByRealtySubcategory('unknown-value')).toBe('#455A64');
    expect(resolveMarkerColorByRealtySubcategory(undefined)).toBe('#455A64');
  });

  it('shouldShowFavoriteHeart safely resolves favorite semantics', () => {
    expect(shouldShowFavoriteHeart({ isFavorite: true })).toBe(true);
    expect(shouldShowFavoriteHeart({ isFavorite: 'true' })).toBe(true);
    expect(shouldShowFavoriteHeart({ isFavorite: 1 })).toBe(true);
    expect(shouldShowFavoriteHeart({ isFavorite: false })).toBe(false);
    expect(shouldShowFavoriteHeart({})).toBe(false);
  });
});
