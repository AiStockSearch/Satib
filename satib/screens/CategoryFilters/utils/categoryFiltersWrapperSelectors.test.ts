import {
  getLocationSourceItems,
  getSelectedIdsByLabel,
} from '@/screens/CategoryFilters/utils/categoryFiltersWrapperSelectors';

describe('categoryFiltersWrapperSelectors', () => {
  it('returns selected ids by exact label', () => {
    const ids = getSelectedIdsByLabel(
      [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ],
      'B'
    );
    expect(ids).toEqual(['b']);
  });

  it('builds location source items', () => {
    const items = getLocationSourceItems({
      selectedLocation: 'Ташкент',
      byGeolocationLabel: 'По гео',
      chooseOnYandexMapLabel: 'Яндекс',
      chooseInWebViewMapLabel: 'WebView',
    });
    expect(items.map((x) => x.id)).toEqual(['list', 'geo', 'yandex-map', 'webview-map']);
  });
});
