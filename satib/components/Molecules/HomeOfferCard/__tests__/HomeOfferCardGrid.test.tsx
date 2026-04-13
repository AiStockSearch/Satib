import React from 'react';
import { render } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppRestyleProvider } from '@/theme';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeOfferCardGrid } from '../HomeOfferCardGrid';

const safeAreaInitialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

function withAppProviders(ui: React.ReactElement) {
  return (
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <SafeAreaProvider initialMetrics={safeAreaInitialMetrics}>{ui}</SafeAreaProvider>
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('HomeOfferCardGrid', () => {
  it('renders urgent badge when promotionCodes include URGENT', () => {
    const { getByTestId, getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-1',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceText: '100',
            currencyCode: 'сум',
            promotionCodes: ['URGENT'],
            badge: 'Срочно',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByTestId('home-offer-card-grid-badge')).toBeTruthy();
    expect(getByText('Срочно')).toBeTruthy();
  });

  it('renders top badge with crown icon testID', () => {
    const { getByTestId, getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-top',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceText: '100',
            currencyCode: 'сум',
            promotionCodes: ['TOP'],
            badge: 'Топ',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByTestId('home-offer-card-grid-badge')).toBeTruthy();
    expect(getByTestId('home-offer-card-grid-badge-icon')).toBeTruthy();
    expect(getByText('Топ')).toBeTruthy();
  });

  it('urgent badge exposes lightning icon testID', () => {
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-urgent-icon',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceText: '100',
            currencyCode: 'сум',
            promotionCodes: ['URGENT'],
            badge: 'Срочно',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByTestId('home-offer-card-grid-badge-icon')).toBeTruthy();
  });

  it('renders price highlight when promotionCodes include PRICE_HIGHLIGHT', () => {
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-2',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceText: '100',
            currencyCode: 'сум',
            promotionCodes: ['PRICE_HIGHLIGHT'],
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByTestId('home-offer-card-grid-price-highlight')).toBeTruthy();
  });

  it('renders "Договорная" when priceKind is negotiable', () => {
    const { getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-3',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceKind: 'negotiable',
            priceText: 'Договорная',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByText('Договорная')).toBeTruthy();
  });

  it('omits subtitle row when subtitle is empty or whitespace', () => {
    const { queryByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-4',
            title: 'Only title',
            subtitle: '   ',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(queryByTestId('home-offer-card-grid-subtitle')).toBeNull();
  });

  it('renders subtitle row when subtitle is non-empty', () => {
    const { getByTestId, getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-5',
            title: 'Title',
            subtitle: '  Ташкент  ',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );
    expect(getByTestId('home-offer-card-grid-subtitle')).toBeTruthy();
    expect(getByText('Ташкент')).toBeTruthy();
  });
});

