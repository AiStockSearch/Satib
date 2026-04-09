import React from 'react';
import { render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { FavoriteCard } from './FavoriteCard';

function withTheme(ui: React.ReactElement) {
  return <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>;
}

describe('FavoriteCard', () => {
  it('does not render price line when priceText is empty', () => {
    const { queryByText, getByTestId } = render(
      withTheme(
        <FavoriteCard
          item={{
            id: 'fav-1',
            imageUri: 'https://picsum.photos/seed/fav/200/200',
            priceText: '',
            title: 'Title',
            subtitle: 'Subtitle',
            isLiked: true,
          }}
          onToggleLike={() => undefined}
          onPress={() => undefined}
        />
      )
    );

    expect(getByTestId('favorite-card-fav-1')).toBeTruthy();
    expect(queryByText('—')).toBeNull();
  });
});

