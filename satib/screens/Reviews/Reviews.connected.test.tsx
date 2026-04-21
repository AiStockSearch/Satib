/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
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
const mockDispatch = jest.fn();

let mockRouteParams: Record<string, unknown> | undefined;

jest.mock('@react-navigation/native', () => ({
  CommonActions: {
    navigate: jest.fn((name: unknown, params?: unknown) => ({ type: 'NAVIGATE', name, params })),
  },
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
    dispatch: mockDispatch,
  }),
  useRoute: () => ({
    get params() {
      return mockRouteParams;
    },
  }),
}));

let mockUserMe: { data?: { id?: string; averageRating?: number | null }; isSuccess: boolean };
let mockIsSignedIn = true;

jest.mock('@/api/users', () => ({
  useUserMeQuery: () => mockUserMe,
}));

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    isSignedIn: mockIsSignedIn,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  }),
}));

jest.mock('@/api/reviews', () => ({
  reviewsApi: {
    listReviewsBySeller: jest.fn().mockResolvedValue({
      items: [],
      meta: { limit: 20, hasMore: false },
    }),
    listReviewsByBuyer: jest.fn().mockResolvedValue({
      items: [],
      meta: { limit: 20, hasMore: false },
    }),
    createSellerReply: jest.fn(),
    reportReview: jest.fn(),
    createReview: jest.fn(),
    deleteReview: jest.fn(),
    deleteSellerReply: jest.fn(),
  },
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
    mockRouteParams = undefined;
    mockUserMe = { data: undefined, isSuccess: false };
    mockIsSignedIn = true;
  });

  it('passes view data', async () => {
    mockCanGoBack.mockReturnValue(true);

    renderReviews();

    await waitFor(() => {
      expect(capturedProps.title).toBe('Мои отзывы');
    });

    expect(capturedProps.averageRatingText).toBe('—');
    expect(capturedProps.reviews).toHaveLength(0);
    expect(capturedProps.overlayMode).toBeDefined();
  });

  it('goBack when canGoBack=true', async () => {
    mockCanGoBack.mockReturnValue(true);

    renderReviews();

    await waitFor(() => expect(capturedProps).toBeDefined());

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates Profile when back unavailable', async () => {
    mockCanGoBack.mockReturnValue(false);

    renderReviews();

    await waitFor(() => expect(capturedProps).toBeDefined());

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });

  it('canReplyToReviews when me is seller for loaded slice (my reviews)', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockUserMe = { data: { id: 'seller-1', averageRating: 4.8 }, isSuccess: true };

    renderReviews();

    await waitFor(() => {
      expect(capturedProps.canReplyToReviews).toBe(true);
    });
  });

  it('canReplyToReviews false when viewing another seller', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockUserMe = { data: { id: 'buyer-1' }, isSuccess: true };
    mockRouteParams = { mode: 'seller', sellerId: 'seller-99', sellerName: 'Чужой' };

    renderReviews();

    await waitFor(() => {
      expect(capturedProps.canReplyToReviews).toBe(false);
    });
  });

  it('seller empty list with adId shows leave-review empty overlay action', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockUserMe = { data: { id: 'buyer-1' }, isSuccess: true };
    mockRouteParams = {
      mode: 'seller',
      sellerId: 'seller-99',
      sellerName: 'Продавец',
      adId: 'ad-1',
      adTitle: 'Товар',
    };

    renderReviews();

    await waitFor(() => {
      expect(capturedProps.overlayMode).toBe('empty');
      expect(capturedProps.overlayCopy.emptyActionLabel).toBe('Оставить отзыв');
      expect(capturedProps.overlayCopy.emptyActionVariant).toBe('successSolid');
      expect(capturedProps.showCreateReviewCta).toBe(true);
    });
  });

  it('canReplyToReviews false on outgoing tab', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockUserMe = { data: { id: 'seller-1' }, isSuccess: true };

    renderReviews();

    await waitFor(() => expect(capturedProps.showMyTabs).toBe(true));

    capturedProps.onChangeMyTab('outgoing');

    await waitFor(() => {
      expect(capturedProps.myActiveTab).toBe('outgoing');
      expect(capturedProps.canReplyToReviews).toBe(false);
    });
  });

  it('guest create review action redirects to Auth', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockIsSignedIn = false;
    mockRouteParams = {
      mode: 'seller',
      sellerId: 'seller-99',
      sellerName: 'Продавец',
      adId: 'ad-1',
      adTitle: 'Товар',
    };

    renderReviews();
    await waitFor(() => expect(capturedProps).toBeDefined());

    capturedProps.onPressCreateReview();

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
  });
});
