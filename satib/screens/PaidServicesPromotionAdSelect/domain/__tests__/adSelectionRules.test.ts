import { filterVisibleAds, isAdSelectable, toggleAllSelectableOnPage } from '../adSelectionRules';

type TestAdItem = {
  id: string;
  status: 'active' | 'advertised' | 'moderation' | 'inactive' | 'withdrawn' | 'archived' | 'deleted';
};

const ads: TestAdItem[] = [
  { id: '1', status: 'active' },
  { id: '2', status: 'advertised' },
  { id: '3', status: 'moderation' },
  { id: '4', status: 'inactive' },
  { id: '5', status: 'withdrawn' },
  { id: '6', status: 'archived' },
  { id: '7', status: 'deleted' },
];

describe('adSelectionRules', () => {
  it('filters out archive/deleted-like ads from visible list', () => {
    expect(filterVisibleAds(ads).map((x) => x.id)).toEqual(['1', '2', '3', '4']);
  });

  it('allows selection only for advertised and moderation', () => {
    expect(isAdSelectable('advertised')).toBe(true);
    expect(isAdSelectable('moderation')).toBe(true);
    expect(isAdSelectable('active')).toBe(false);
    expect(isAdSelectable('inactive')).toBe(false);
    expect(isAdSelectable('withdrawn')).toBe(false);
  });

  it('toggles selectable ids only on current page', () => {
    const pageAds = ads.slice(0, 4);
    expect(toggleAllSelectableOnPage(pageAds, []).sort()).toEqual(['2', '3']);

    expect(toggleAllSelectableOnPage(pageAds, ['2', '3', 'external']).sort()).toEqual(['external']);
  });

  it('returns unique ids when selectedIds contains duplicates', () => {
    const pageAds = ads.slice(0, 4);
    expect(toggleAllSelectableOnPage(pageAds, ['2', '2', 'external', 'external']).sort()).toEqual([
      '3',
      'external',
      '2',
    ].sort());
  });

  it('returns unique selected ids for empty page', () => {
    expect(toggleAllSelectableOnPage([], ['x', 'x', 'y'])).toEqual(['x', 'y']);
  });

  it('returns unique selected ids when page has no selectable ads', () => {
    const nonSelectablePage: TestAdItem[] = [
      { id: 'ns-1', status: 'active' },
      { id: 'ns-2', status: 'inactive' },
      { id: 'ns-3', status: 'withdrawn' },
    ];
    expect(toggleAllSelectableOnPage(nonSelectablePage, ['x', 'x', 'y'])).toEqual(['x', 'y']);
  });
});
