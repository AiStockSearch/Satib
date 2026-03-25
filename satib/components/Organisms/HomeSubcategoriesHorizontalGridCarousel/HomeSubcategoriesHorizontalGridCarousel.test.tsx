import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeSubcategoriesHorizontalGridCarousel } from '.';

import type { HomeCategory } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';

const cat = (id: string, label: string, oid: string): HomeCategory => ({
  id,
  label,
  offer: { id: oid, title: 'T', subtitle: 'S', priceText: '' },
});

describe('HomeSubcategoriesHorizontalGridCarousel', () => {
  it('renders subcategory cells and fires onPressCategory', () => {
    const categories: HomeCategory[] = [cat('k1', 'L1', 'offer-1'), cat('k2', 'L2', 'offer-2')];
    const onPressCategory = jest.fn();

    const { getByTestId, getByText } = render(
      <HomeSubcategoriesHorizontalGridCarousel
        testLayoutWidth={390}
        categories={categories}
        onPressCategory={onPressCategory}
      />
    );

    expect(getByTestId('home-subcategories-carousel')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel-pages')).toBeTruthy();
    expect(getByText('L1')).toBeTruthy();

    fireEvent.press(getByTestId('home-subcategory-k2'));
    expect(onPressCategory).toHaveBeenCalledWith(categories[1]);
  });

  it('shows pagination dots when multiple pages', () => {
    const categories: HomeCategory[] = Array.from({ length: 7 }, (_, i) => cat(`cat-${i}`, `N${i}`, `o${i}`));

    const { getByTestId } = render(
      <HomeSubcategoriesHorizontalGridCarousel
        testLayoutWidth={390}
        categories={categories}
        onPressCategory={() => undefined}
      />
    );

    expect(getByTestId('home-subcategories-carousel-dot-0')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel-dot-1')).toBeTruthy();
  });

  it('updates active dot on scroll', () => {
    const categories: HomeCategory[] = Array.from({ length: 7 }, (_, i) => cat(`x-${i}`, `X${i}`, `y${i}`));

    const { getByTestId } = render(
      <HomeSubcategoriesHorizontalGridCarousel
        testLayoutWidth={390}
        categories={categories}
        onPressCategory={() => undefined}
      />
    );

    const list = getByTestId('home-subcategories-carousel-pages');
    expect(getByTestId('home-subcategories-carousel-dot-0')).toHaveStyle({ width: s(10) });

    fireEvent(list, 'onMomentumScrollEnd', {
      nativeEvent: {
        contentOffset: { x: 390, y: 0 },
        contentSize: { width: 390 * 2, height: 200 },
        layoutMeasurement: { width: 390, height: 200 },
      },
    });

    expect(getByTestId('home-subcategories-carousel-dot-1')).toHaveStyle({ width: s(10) });
  });

  it('renders empty carousel', () => {
    const { queryByTestId, getByTestId } = render(
      <HomeSubcategoriesHorizontalGridCarousel
        testLayoutWidth={390}
        categories={[]}
        onPressCategory={() => undefined}
      />
    );

    expect(getByTestId('home-subcategories-carousel-pages')).toBeTruthy();
    expect(queryByTestId('home-subcategories-carousel-dot-0')).toBeNull();
  });
});
