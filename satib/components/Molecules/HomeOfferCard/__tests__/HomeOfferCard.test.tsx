import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { HomeOfferCard } from '../HomeOfferCard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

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
    const { getByText, getByTestId } = renderWithRestyle(
      <HomeOfferCard item={item} variant='grid' onPress={() => undefined} />
    );

    expect(getByTestId('home-offer-card-t1')).toBeTruthy();
    expect(getByText('Заголовок')).toBeTruthy();
    expect(getByText('Подзаголовок')).toBeTruthy();
    expect(getByText('Hit')).toBeTruthy();
  });

  it('does not render badge when missing', () => {
    const { queryByText, getByText } = renderWithRestyle(
      <HomeOfferCard item={{ id: 'x', title: 'A', subtitle: 'B' }} onPress={() => undefined} />
    );

    expect(getByText('A')).toBeTruthy();
    expect(queryByText('Hit')).toBeNull();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(<HomeOfferCard item={item} onPress={onPress} />);

    fireEvent.press(getByTestId('home-offer-card-t1'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('forwards favorite props for grid variant', () => {
    const onPressFavorite = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <HomeOfferCard
        item={item}
        variant='grid'
        onPress={() => undefined}
        onPressFavorite={onPressFavorite}
        isFavorite
        favoriteRemoveA11yLabel='Убрать'
      />
    );

    const favoriteButton = getByTestId('home-offer-card-t1-favorite');
    expect(favoriteButton.props.accessibilityLabel).toBe('Убрать');
    fireEvent.press(favoriteButton);
    expect(onPressFavorite).toHaveBeenCalledTimes(1);
  });

  it('uses distinct testID per item id', () => {
    const { getByTestId } = renderWithRestyle(
      <HomeOfferCard item={{ id: 'unique-id', title: 'T', subtitle: 'S' }} onPress={() => undefined} />
    );

    expect(getByTestId('home-offer-card-unique-id')).toBeTruthy();
  });

  it('renders featured promo layout: chip, title, CTA (макет «Для бизнеса»)', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <HomeOfferCard
        item={featuredNoBadge}
        variant='featured'
        chipLabel='Для бизнеса'
        ctaLabel='Подать заявку'
        onPress={() => undefined}
      />
    );

    const card = getByTestId('home-offer-card-feat-1');
    expect(card).toBeTruthy();
    expect(getByText('Для бизнеса')).toBeTruthy();
    expect(getByText('Featured title')).toBeTruthy();
    expect(getByText('Подать заявку')).toBeTruthy();
    expect(card.props.accessibilityLabel).toBe('Для бизнеса. Featured title');
    expect(card.props.accessibilityHint).toBe('Подать заявку');
  });

  it('renders featured with custom badge and custom ctaLabel', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <HomeOfferCard
        item={featuredWithBadge}
        variant='featured'
        chipLabel='Акция'
        ctaLabel='Custom CTA'
        onPress={() => undefined}
      />
    );

    const card = getByTestId('home-offer-card-feat-2');
    expect(card).toBeTruthy();
    expect(getByText('Акция')).toBeTruthy();
    expect(getByText('Promo title')).toBeTruthy();
    expect(getByText('Custom CTA')).toBeTruthy();
    expect(card.props.accessibilityLabel).toBe('Акция. Promo title');
    expect(card.props.accessibilityHint).toBe('Custom CTA');
  });

  it('calls onPress when featured pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <HomeOfferCard
        item={featuredNoBadge}
        variant='featured'
        chipLabel='Для бизнеса'
        ctaLabel='Подать заявку'
        onPress={onPress}
      />
    );

    fireEvent.press(getByTestId('home-offer-card-feat-1-cta'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

