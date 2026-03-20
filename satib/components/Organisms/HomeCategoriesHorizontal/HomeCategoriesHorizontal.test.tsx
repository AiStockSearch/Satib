import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeCategoriesHorizontal } from './HomeCategoriesHorizontal';

import type { HomeCategory } from '@/screens/Home/Home.types';

const mkCategory = (id: string, offerId: string): HomeCategory => ({
  id,
  label: `Label ${id}`,
  offer: { id: offerId, title: `Title ${offerId}`, subtitle: 'Sub' },
});

const categories: HomeCategory[] = [
  mkCategory('c1', 'o1'),
  mkCategory('c2', 'o2'),
  mkCategory('c3', 'o3'),
];

describe('HomeCategoriesHorizontal', () => {
  it('renders block and list without title when title omitted', () => {
    const { getByTestId, queryByText } = render(
      <HomeCategoriesHorizontal
        testLayoutWidth={390}
        categories={categories}
        onPressOffer={() => undefined}
      />
    );

    expect(getByTestId('home-categories-horizontal')).toBeTruthy();
    expect(getByTestId('home-categories-horizontal-pages')).toBeTruthy();
    expect(queryByText('Секция')).toBeNull();
  });

  it('renders title row when title provided', () => {
    const { getByText } = render(
      <HomeCategoriesHorizontal
        testLayoutWidth={390}
        title='Секция'
        categories={categories}
        onPressOffer={() => undefined}
      />
    );

    expect(getByText('Секция')).toBeTruthy();
  });

  it('renders offer cards and page dots for multi-page paging (narrow layout width)', () => {
    const { getByTestId } = render(
      <HomeCategoriesHorizontal
        testLayoutWidth={390}
        categories={categories}
        onPressOffer={() => undefined}
      />
    );

    expect(getByTestId('home-offer-card-o1')).toBeTruthy();
    expect(getByTestId('home-categories-page-dot-0')).toBeTruthy();
    expect(getByTestId('home-categories-page-dot-2')).toBeTruthy();
  });

  it('calls onPressOffer with selected offer', () => {
    const onPressOffer = jest.fn();

    const { getByTestId } = render(
      <HomeCategoriesHorizontal
        testLayoutWidth={390}
        categories={categories}
        onPressOffer={onPressOffer}
      />
    );

    fireEvent.press(getByTestId('home-offer-card-o2'));
    expect(onPressOffer).toHaveBeenCalledTimes(1);
    expect(onPressOffer).toHaveBeenCalledWith(categories[1].offer);
  });

  it('updates active page dot on momentum scroll end (paging)', () => {
    const { getByTestId } = render(
      <HomeCategoriesHorizontal
        testLayoutWidth={390}
        categories={categories}
        onPressOffer={() => undefined}
      />
    );

    const list = getByTestId('home-categories-horizontal-pages');
    expect(getByTestId('home-categories-page-dot-0')).toHaveStyle({ width: 18 });

    fireEvent(list, 'onMomentumScrollEnd', {
      nativeEvent: {
        contentOffset: { x: 390, y: 0 },
        contentSize: { width: 390 * 3, height: 200 },
        layoutMeasurement: { width: 390, height: 200 },
      },
    });

    expect(getByTestId('home-categories-page-dot-1')).toHaveStyle({ width: 18 });
  });

  it('uses wider layout to reduce page count (pagination dots)', () => {
    const cats: HomeCategory[] = [
      mkCategory('a', 'oa'),
      mkCategory('b', 'ob'),
      mkCategory('c', 'oc'),
      mkCategory('d', 'od'),
    ];

    const { getByTestId } = render(
      <HomeCategoriesHorizontal testLayoutWidth={720} categories={cats} onPressOffer={() => undefined} />
    );

    expect(getByTestId('home-offer-card-oa')).toBeTruthy();
    expect(getByTestId('home-categories-page-dot-0')).toBeTruthy();
    expect(getByTestId('home-categories-page-dot-1')).toBeTruthy();
    expect(() => getByTestId('home-categories-page-dot-2')).toThrow();

    // VirtualizedList в Jest часто монтирует элементы вне «текущей» страницы — не проверяем видимость od.
  });

  it('renders empty state without crashing', () => {
    const { getByTestId, queryByTestId } = render(
      <HomeCategoriesHorizontal testLayoutWidth={390} categories={[]} onPressOffer={() => undefined} />
    );

    expect(getByTestId('home-categories-horizontal')).toBeTruthy();
    expect(queryByTestId('home-categories-page-dot-0')).toBeNull();
  });
});
