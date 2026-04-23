import React from 'react';
import { act, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { AuthProvider } from '@/navigation/auth/AuthContext';

import { DetailsScreen } from '../Details.connected';

type StatusModalProps = {
  visible: boolean;
  secondaryButtonLabel?: string;
  onSecondaryPress?: () => void;
  testIDPrefix?: string;
};

const statusModalCalls: StatusModalProps[] = [];
let askSellerArgs: {
  onShowBlockedSendModal?: (payload: { chatId: string | null; message: string }) => void;
} | null = null;

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockRetryAfterUnblock = jest.fn().mockResolvedValue(true);

jest.mock('@lingui/react', () => ({
  useLingui: () => ({ i18n: { _: (value: unknown) => String(value) } }),
}));

jest.mock('@/components/Modal', () => ({
  StatusModal: (props: StatusModalProps) => {
    if (props.testIDPrefix === 'details-ask-seller-blocked-modal') {
      statusModalCalls.push(props);
    }
    return null;
  },
  ReviewActionsModal: () => null,
  ReviewReportModal: () => null,
}));

jest.mock('../Details.screen', () => {
  const React = require('react');
  return {
    DetailsView: () => null,
  };
});

jest.mock('../utils/formatListingMetaLine', () => ({
  formatListingMetaLine: () => 'meta-line',
}));

jest.mock('../hooks/buildDetailsOverlayMode', () => ({
  buildDetailsOverlayMode: () => 'none',
}));

jest.mock('../hooks', () => ({
  useDetailsMapBrowseRouteParams: () => undefined,
  useDetailsCustomText: () => ({
    detailsOverlayCopy: {},
    listingChrome: {},
    listingDetailsUiCopy: {},
    listingReportReasons: [],
    hooksCopy: {
      errorTitle: 'Ошибка',
      favoriteToggleError: 'fav',
      sellerProfileStubTitle: 'seller',
      sellerProfileStubMessage: 'seller-msg',
      askSeller: {
        fallbackSendError: 'fallback',
        missingChatId: 'missing',
        badRequest400: 'bad',
        forbidden403: 'forbidden',
        blockedSendTitle: 'blocked',
        blockedSendDescription: 'blocked-desc',
        blockedSendPrimaryLabel: 'ok',
        blockedSendSecondaryLabel: 'unblock-send',
        blockedSendNoChatSecondaryLabel: 'go-chats',
      },
      reportComplaint: {
        fallbackSubmitError: 'report-fallback',
        successDescription: 'report-success',
      },
      listingHandlers: {
        phoneUnavailableTitle: 'p1',
        phoneUnavailableMessage: 'p2',
        chatOpenErrorMessage: 'p3',
        chatMissingIdMessage: 'p4',
        mapUnavailableTitle: 'p5',
        mapUnavailableMessage: 'p6',
      },
      sellerReviewsForms: { zero: '0', one: '1', few: '2', many: '5' },
    },
  }),
  useDetailsScreenData: () => ({
    vm: {
      seller: { name: 'Seller' },
      title: 'Listing',
      latitude: 1,
      longitude: 1,
    },
    vmForView: {
      listingMeta: {},
      locationTitle: 'loc',
    },
    isFavorite: false,
    onPressFavorite: jest.fn(),
    detailsQuery: { data: null, refetch: jest.fn() },
  }),
  useDetailsListingUiState: () => ({
    activeImageIndex: 0,
    isDescriptionExpanded: false,
    isAllCharacteristicsExpanded: false,
    toggleDescription: jest.fn(),
    descriptionImagePreviewUri: null,
    onCloseDescriptionImagePreview: jest.fn(),
    onPressDescriptionImage: jest.fn(),
    setActiveImageIndex: jest.fn(),
    toggleAllCharacteristics: jest.fn(),
  }),
  useDetailsExistingChatForAd: () => ({
    existingChatId: null,
    viewerIsSeller: false,
    previewLines: [],
    isPreviewBodyLoading: false,
  }),
  useDetailsAskSellerFlow: (args: unknown) => {
    askSellerArgs = args as {
      onShowBlockedSendModal?: (payload: { chatId: string | null; message: string }) => void;
    };
    return {
      onSubmitQuestion: jest.fn(),
      onRetryAfterUnblock: mockRetryAfterUnblock,
    };
  },
  useDetailsReportComplaintFlow: () => ({
    listingReportReasons: [],
    reportComplaintMutation: { isPending: false, mutate: jest.fn() },
    state: {
      reportModalVisible: false,
      reportFormVisible: false,
      reportSuccessVisible: false,
      reportErrorVisible: false,
      reportErrorMessage: '',
      reportReasonIds: [],
      reportComment: '',
    },
    actions: {
      setReportModalVisible: jest.fn(),
      setReportFormVisible: jest.fn(),
      setReportSuccessVisible: jest.fn(),
      setReportErrorVisible: jest.fn(),
      setReportErrorMessage: jest.fn(),
      setReportReasonIds: jest.fn(),
      setReportComment: jest.fn(),
      onPressReport: jest.fn(),
      queueNextModal: jest.fn(),
    },
  }),
  useDetailsListingHandlers: () => ({
    onPressBack: jest.fn(),
    onPressShare: jest.fn(),
    onPressCall: jest.fn(),
    onPressChat: jest.fn(),
    onPressOpenMap: jest.fn(),
    onPressSeller: jest.fn(),
    onPressSellerReviews: jest.fn(),
    onPressAllCharacteristics: jest.fn(),
    onPressLeaveReview: jest.fn(),
    onPressSimilarItem: jest.fn(),
  }),
}));

describe('DetailsScreen blocked modal fallback', () => {
  beforeEach(() => {
    statusModalCalls.length = 0;
    askSellerArgs = null;
    mockNavigate.mockClear();
    mockGoBack.mockClear();
    mockRetryAfterUnblock.mockClear();
  });

  function renderScreen() {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const eventBus = new EventBus();
    return render(
      <QueryClientProvider client={qc}>
        <AuthProvider>
          <AppCoreProvider eventBus={eventBus}>
            <FamousProvider>
              <FavoriteRemoteSyncProvider>
                <DetailsScreen
                  route={{ key: 'k', name: 'Details', params: { itemId: 'ad-1' } } as never}
                  navigation={{
                    navigate: mockNavigate,
                    goBack: mockGoBack,
                    canGoBack: () => true,
                    push: jest.fn(),
                  } as never}
                />
              </FavoriteRemoteSyncProvider>
            </FamousProvider>
          </AppCoreProvider>
        </AuthProvider>
      </QueryClientProvider>
    );
  }

  it('uses go-chats secondary label when chatId is missing', () => {
    renderScreen();
    act(() => {
      askSellerArgs?.onShowBlockedSendModal?.({ chatId: null, message: 'hello' });
    });
    const last = statusModalCalls.at(-1);
    expect(last?.visible).toBe(true);
    expect(last?.secondaryButtonLabel).toBe('go-chats');
  });

  it('uses unblock secondary label when chatId exists', () => {
    renderScreen();
    act(() => {
      askSellerArgs?.onShowBlockedSendModal?.({ chatId: 'chat-1', message: 'hello' });
    });
    const last = statusModalCalls.at(-1);
    expect(last?.secondaryButtonLabel).toBe('unblock-send');
  });

  it('navigates to chats list on secondary press without chatId', () => {
    renderScreen();
    act(() => {
      askSellerArgs?.onShowBlockedSendModal?.({ chatId: null, message: 'hello' });
    });
    const last = statusModalCalls.at(-1);
    act(() => {
      last?.onSecondaryPress?.();
    });
    expect(mockNavigate).toHaveBeenCalledWith('Chats', { screen: 'Chats' });
    expect(mockRetryAfterUnblock).not.toHaveBeenCalled();
  });
});
