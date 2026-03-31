/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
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

jest.mock('@/api/users', () => ({
  useUserMeQuery: () => ({ data: undefined, isSuccess: false }),
}));

function renderReviews() {
  const queryClient = createAppQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <LinguiProvider>
        <ReviewsScreen />
      </LinguiProvider>
    </QueryClientProvider>
  );
}

describe('Reviews.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes view data', () => {
    mockCanGoBack.mockReturnValue(true);

    renderReviews();

    expect(capturedProps.title).toBe('Мои отзывы');
    expect(capturedProps.averageRatingText).toBe('4.9');
    expect(capturedProps.reviews).toHaveLength(3);
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderReviews();

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates Profile when back unavailable', () => {
    mockCanGoBack.mockReturnValue(false);

    renderReviews();

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });
});

