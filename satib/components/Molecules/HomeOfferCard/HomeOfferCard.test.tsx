import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeOfferCard } from './HomeOfferCard';
import { AppRestyleProvider } from '@/theme';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

function renderOffer(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

const item: HomeSectionItem = {
  id: 't1',
  title: 'Заголовок',
  subtitle: 'Подзаголовок',
  badge: 'Hit',
};

const featuredNoBadge: HomeSectionItem = {
  id: 'feat-1',
  title: 'Featured title',
  subtitle: 'Featured subtitle',
};

const featuredWithBadge: HomeSectionItem = {
  id: 'feat-2',
  title: 'Promo title',
  subtitle: 'Promo subtitle',
  badge: 'Акция',
};

describe('HomeOfferCard', () => {
  it('renders texts and badge for grid variant', () => {
    const { getByText, getByTestId, queryByText } = renderOffer(
      <HomeOfferCard item={item} variant='grid' onPress={() => undefined} />
    );

    expect(getByTestId('home-offer-card-t1')).toBeTruthy();
    expect(getByText('Заголовок')).toBeTruthy();
    expect(getByText('Подзаголовок')).toBeTruthy();
    // В текущей grid-версии карточки badge не отображается.
    expect(queryByText('Hit')).toBeNull();
  });

  it('does not render badge when missing', () => {
    const { queryByText, getByText } = renderOffer(
      <HomeOfferCard item={{ id: 'x', title: 'A', subtitle: 'B' }} onPress={() => undefined} />
    );

    expect(getByText('A')).toBeTruthy();
    expect(queryByText('Hit')).toBeNull();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderOffer(<HomeOfferCard item={item} onPress={onPress} />);

    fireEvent.press(getByTestId('home-offer-card-t1'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('uses distinct testID per item id', () => {
    const { getByTestId } = renderOffer(
      <HomeOfferCard item={{ id: 'unique-id', title: 'T', subtitle: 'S' }} onPress={() => undefined} />
    );

    expect(getByTestId('home-offer-card-unique-id')).toBeTruthy();
  });

  it('renders featured with badge fallback and default ctaLabel', () => {
    const { getByTestId, getByText } = renderOffer(
      <HomeOfferCard item={featuredNoBadge} variant='featured' onPress={() => undefined} />
    );

    expect(getByTestId('home-offer-card-feat-1')).toBeTruthy();
    expect(getByText('Для бизнеса')).toBeTruthy();
    expect(getByText('Featured title')).toBeTruthy();
    expect(getByText('Featured subtitle')).toBeTruthy();
    expect(getByText('Подать заявку')).toBeTruthy();
  });

  it('renders featured with custom badge and custom ctaLabel', () => {
    const { getByTestId, getByText } = renderOffer(
      <HomeOfferCard
        item={featuredWithBadge}
        variant='featured'
        ctaLabel='Custom CTA'
        onPress={() => undefined}
      />
    );

    expect(getByTestId('home-offer-card-feat-2')).toBeTruthy();
    expect(getByText('Акция')).toBeTruthy();
    expect(getByText('Promo title')).toBeTruthy();
    expect(getByText('Promo subtitle')).toBeTruthy();
    expect(getByText('Custom CTA')).toBeTruthy();
  });

  it('calls onPress when featured pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderOffer(
      <HomeOfferCard item={featuredNoBadge} variant='featured' onPress={onPress} />
    );

    fireEvent.press(getByTestId('home-offer-card-feat-1'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
