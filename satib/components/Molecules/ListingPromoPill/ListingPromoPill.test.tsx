import React from 'react';
import { render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { ListingPromoPill } from './ListingPromoPill';

function wrap(ui: React.ReactElement) {
  return <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>;
}

describe('ListingPromoPill', () => {
  it('renders label and lightning icon slot', () => {
    const { getByTestId, getByText } = render(
      wrap(
        <ListingPromoPill
          label='Срочно'
          iconKind='lightning'
          backgroundColor='#E8F5E9'
          textColor='#1B5E20'
          borderColor='#ccc'
          testID='promo-pill'
        />,
      ),
    );
    expect(getByText('Срочно')).toBeTruthy();
    expect(getByTestId('promo-pill-icon')).toBeTruthy();
  });

  it('renders crown icon for top', () => {
    const { getByTestId } = render(
      wrap(
        <ListingPromoPill
          label='Топ'
          iconKind='crown'
          backgroundColor='#E0F2F1'
          textColor='#004D40'
          borderColor='#ccc'
          testID='promo-pill-top'
        />,
      ),
    );
    expect(getByTestId('promo-pill-top-icon')).toBeTruthy();
  });

  it('hides icon wrapper when iconKind is none', () => {
    const { queryByTestId, getByText } = render(
      wrap(
        <ListingPromoPill
          label='Акция'
          iconKind='none'
          backgroundColor='#EEE'
          textColor='#111'
          borderColor='#ccc'
          testID='promo-pill-plain'
        />,
      ),
    );
    expect(getByText('Акция')).toBeTruthy();
    expect(queryByTestId('promo-pill-plain-icon')).toBeNull();
  });

  it('applies cover preset shadow', () => {
    const { getByTestId, getByText } = render(
      wrap(
        <ListingPromoPill
          label='Срочно'
          iconKind='lightning'
          backgroundColor='#E8F5E9'
          textColor='#1B5E20'
          borderColor='#ccc'
          testID='promo-pill-cover'
          sizePreset='cover'
        />,
      ),
    );
    expect(getByText('Срочно')).toBeTruthy();
    expect(getByTestId('promo-pill-cover')).toHaveStyle({ shadowOpacity: 0.25, elevation: 3 });
  });

  it('uses custom accessibilityLabel on root', () => {
    const { getByLabelText } = render(
      wrap(
        <ListingPromoPill
          label='Топ'
          accessibilityLabel='Объявление в топе'
          iconKind='crown'
          backgroundColor='#E0F2F1'
          textColor='#004D40'
          borderColor='#ccc'
          testID='promo-pill-a11y'
        />,
      ),
    );
    expect(getByLabelText('Объявление в топе')).toBeTruthy();
  });
});
