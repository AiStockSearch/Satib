import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { s } from '@/utils/scale';

import { AppRestyleProvider } from '@/theme';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeOfferCardGrid } from '../HomeOfferCardGrid';

const safeAreaInitialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

function withAppProviders(ui: React.ReactElement, scheme: 'light' | 'dark' = 'light') {
  return (
    <AppRestyleProvider forcedScheme={scheme}>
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
    expect(getByTestId('grid-card-badge')).toBeTruthy();
    expect(getByText('Срочно')).toBeTruthy();
  });

  it('hides TOP badge when TOP promotion is active', () => {
    const { queryByTestId, queryByText } = render(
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
    expect(queryByTestId('grid-card-badge')).toBeNull();
    expect(queryByText('Топ')).toBeNull();
  });

  it('hides top badge when AD_HIGHLIGHT is active', () => {
    const { queryByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-top-highlight',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceText: '100',
            currencyCode: 'сум',
            promotionCodes: ['TOP', 'AD_HIGHLIGHT'],
            badge: 'Топ',
          }}
          onPress={() => undefined}
          testID='grid-card'
        />
      )
    );

    expect(queryByTestId('grid-card-badge')).toBeNull();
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
    expect(getByTestId('grid-card-badge-icon')).toBeTruthy();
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
    expect(getByTestId('grid-card-price')).toBeTruthy();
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

  it('renders fixed price text as-is without appending currency suffix', () => {
    const { getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-fixed-standardized',
            title: 'Test title',
            subtitle: 'Test subtitle',
            priceKind: 'fixed',
            priceText: '250 000 сум',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          testID='grid-card-fixed-standardized'
        />
      )
    );

    expect(getByText('250 000 сум')).toBeTruthy();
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
    expect(queryByTestId('grid-card-subtitle')).toBeNull();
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
    expect(getByTestId('grid-card-subtitle')).toBeTruthy();
    expect(getByText('Ташкент')).toBeTruthy();
  });

  it('uses fallback accessibility label for favorite button', () => {
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-favorite',
            title: 'Offer title',
            subtitle: 'Subtitle',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          onPressFavorite={() => undefined}
          testID='grid-card'
        />
      )
    );

    expect(getByTestId('grid-card-favorite').props.accessibilityLabel).toBe('Добавить в избранное');
  });

  it('calls onPressFavorite when favorite button is pressed', () => {
    const onPress = jest.fn();
    const onPressFavorite = jest.fn();
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-favorite-press',
            title: 'Offer title',
            subtitle: 'Subtitle',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={onPress}
          onPressFavorite={onPressFavorite}
          testID='grid-card'
        />
      )
    );

    fireEvent.press(getByTestId('grid-card-favorite'));
    expect(onPressFavorite).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('adds safe right spacing for title when favorite button is shown', () => {
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-favorite-title-safe-space',
            title: 'Очень длинный заголовок объявления для проверки безопасного отступа',
            subtitle: 'Subtitle',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={() => undefined}
          onPressFavorite={() => undefined}
          testID='grid-card-title-safe-space'
        />
      )
    );

    const titleNode = getByTestId('grid-card-title-safe-space-title');
    expect(JSON.stringify(titleNode.props.style)).toContain(`"paddingRight":${s(28)}`);
  });

  it('calls onPress when root card is pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-root-press',
            title: 'Offer title',
            subtitle: 'Subtitle',
            priceText: '100',
            currencyCode: 'сум',
          }}
          onPress={onPress}
          onPressFavorite={() => undefined}
          testID='grid-card-root'
        />
      )
    );

    fireEvent.press(getByTestId('grid-card-root'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders stable in dark mode (smoke)', () => {
    const { getByTestId, getByText } = render(
      withAppProviders(
        <HomeOfferCardGrid
          item={{
            id: 'ad-dark',
            title: 'Dark title',
            subtitle: 'Dark subtitle',
            priceText: '250',
            currencyCode: 'сум',
            promotionCodes: ['URGENT'],
            badge: 'Срочно',
          }}
          onPress={() => undefined}
          onPressFavorite={() => undefined}
          testID='grid-card-dark'
        />,
        'dark'
      )
    );

    expect(getByTestId('grid-card-dark')).toBeTruthy();
    expect(getByTestId('grid-card-dark-price')).toBeTruthy();
    expect(getByTestId('grid-card-dark-favorite')).toBeTruthy();
    expect(getByText('Dark title')).toBeTruthy();
    expect(getByText('Dark subtitle')).toBeTruthy();
    expect(getByText('Срочно')).toBeTruthy();
  });
});

