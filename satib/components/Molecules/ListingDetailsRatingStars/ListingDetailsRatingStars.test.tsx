/// <reference types="jest" />

import React from 'react';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingDetailsRatingStars } from './ListingDetailsRatingStars';

describe('ListingDetailsRatingStars', () => {
  it('renders five star slots for missing rating', () => {
    const { getByTestId, UNSAFE_getAllByType } = renderWithRestyle(
      <ListingDetailsRatingStars filledStars={0} hasRating={false} />
    );
    expect(getByTestId('listing-details-rating-stars')).toBeTruthy();
    const { SvgXml } = require('react-native-svg');
    expect(UNSAFE_getAllByType(SvgXml).length).toBe(5);
  });

  it('renders five stars when rating present', () => {
    const { UNSAFE_getAllByType } = renderWithRestyle(
      <ListingDetailsRatingStars filledStars={3} hasRating />,
      { forcedScheme: 'dark' }
    );
    const { SvgXml } = require('react-native-svg');
    expect(UNSAFE_getAllByType(SvgXml).length).toBe(5);
  });
});
