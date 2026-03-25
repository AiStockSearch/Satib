/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ReviewsScreen } from './Reviews.connected';

let capturedProps: any;

jest.mock('./Reviews.screen', () => ({
  ReviewsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useRoute: () => ({
    params: undefined,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

describe('Reviews.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes view data', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <ReviewsScreen />
      </LinguiProvider>
    );

    expect(capturedProps.title).toBe('Мои отзывы');
    expect(capturedProps.averageRatingText).toBe('4.9');
    expect(capturedProps.reviews).toHaveLength(3);
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <ReviewsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates Profile when back unavailable', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <ReviewsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });
});

