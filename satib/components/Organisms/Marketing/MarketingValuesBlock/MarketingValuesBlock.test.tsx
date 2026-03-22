import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('expo-symbols', () => ({
  SymbolView: 'SymbolView',
}));

import { MarketingValuesBlock } from './MarketingValuesBlock';

describe('MarketingValuesBlock', () => {
  it('renders title/subtitle and items', () => {
    const items = [
      { title: 'A', description: 'a' },
      { title: 'B', description: 'b' },
      { title: 'C', description: 'c' },
    ];

    const { getByText } = render(<MarketingValuesBlock title="T" subtitle="S" items={items} />);

    expect(getByText('T')).toBeTruthy();
    expect(getByText('S')).toBeTruthy();
    items.forEach((it) => {
      expect(getByText(it.title)).toBeTruthy();
      expect(getByText(it.description)).toBeTruthy();
    });
  });

  it('does not crash with items.length > 3', () => {
    const items = Array.from({ length: 7 }).map((_, i) => ({
      title: `Title ${i}`,
      description: `Desc ${i}`,
    }));

    const { getByText } = render(<MarketingValuesBlock title="T" subtitle="S" items={items} />);

    items.forEach((it) => {
      expect(getByText(it.title)).toBeTruthy();
    });
  });

  it('renders title/subtitle with empty items', () => {
    const { getByText, queryByText, getByTestId } = render(
      <MarketingValuesBlock
        title='Values title'
        subtitle='Values subtitle'
        items={[]}
        testID='values-block'
      />
    );

    expect(getByText('Values title')).toBeTruthy();
    expect(getByText('Values subtitle')).toBeTruthy();
    expect(getByText('Пока нет блоков')).toBeTruthy();
    expect(
      getByText('Карточки ценностей появятся здесь, когда данные будут доступны.')
    ).toBeTruthy();
    expect(getByTestId('values-block-empty')).toBeTruthy();
    expect(queryByText('Title 0')).toBeNull();
  });
});

