/// <reference types="jest" />

import { homeSubcategoriesSortOptionSymbolName } from './homeSubcategoriesSortRowIcons';
import { HOME_SUBCATEGORIES_FEED_SORT_ID } from './sortSurface.builders';

describe('homeSubcategoriesSortRowIcons', () => {
  it.each([
    [HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_DESC, 'arrow.down.circle'],
    [HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_ASC, 'arrow.up.circle'],
    [HOME_SUBCATEGORIES_FEED_SORT_ID.POPULAR, 'chart.line.uptrend.xyaxis'],
    [HOME_SUBCATEGORIES_FEED_SORT_ID.RESET, 'arrow.counterclockwise'],
  ] as const)('maps %s to %s', (id, expected) => {
    expect(homeSubcategoriesSortOptionSymbolName(id)).toBe(expected);
  });

  it('falls back for unknown id', () => {
    expect(homeSubcategoriesSortOptionSymbolName('unknown')).toBe('line.3.horizontal.decrease.circle');
  });
});
