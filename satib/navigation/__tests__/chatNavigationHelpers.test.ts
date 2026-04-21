import { APP_ROUTER } from '@/constants/ROUTER';

import { navigateToDetailsFromChatDialog } from '../navigate/navigateToDetailsFromChatDialog';
import { navigateToNestedChatDialog } from '../navigate/navigateToNestedChatDialog';
import { navigateToNestedReviews } from '../navigate/navigateToNestedReviews';

const mockRootNavigate = jest.fn();
const mockRootIsReady = jest.fn();
const mockRootDispatch = jest.fn();
const mockCommonNavigate = jest.fn((name: unknown, params?: unknown) => ({
  type: 'NAVIGATE',
  name,
  params,
}));

jest.mock('@react-navigation/native', () => ({
  CommonActions: {
    navigate: (...args: unknown[]) => mockCommonNavigate(...args),
  },
}));

jest.mock('../addons/navigationRef', () => ({
  rootNavigationRef: {
    navigate: (...args: unknown[]) => mockRootNavigate(...args),
    isReady: () => mockRootIsReady(),
    dispatch: (...args: unknown[]) => mockRootDispatch(...args),
  },
}));

describe('chat navigation helpers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('navigates to Details through root app stack', () => {
    mockRootIsReady.mockReturnValue(true);

    navigateToDetailsFromChatDialog({ itemId: 'ad-1', title: 'Заголовок' });

    expect(mockRootNavigate).toHaveBeenCalledWith('App', {
      screen: APP_ROUTER.Details,
      params: { itemId: 'ad-1', title: 'Заголовок' },
    });
  });

  it('opens nested ChatDialog through root navigation when ready', () => {
    mockRootIsReady.mockReturnValue(true);
    const fallbackNavigate = jest.fn();

    navigateToNestedChatDialog({ navigate: fallbackNavigate } as any, {
      chatId: 'c-1',
      title: 'Chat',
      listingId: 'ad-1',
      blockedByMe: true,
    });

    expect(mockRootNavigate).toHaveBeenCalledWith('App', {
      screen: APP_ROUTER.Chats,
      params: {
        screen: APP_ROUTER.ChatDialog,
        params: {
          chatId: 'c-1',
          title: 'Chat',
          listingId: 'ad-1',
          blockedByMe: true,
        },
      },
    });
    expect(fallbackNavigate).not.toHaveBeenCalled();
  });

  it('redirects guest to Auth for nested ChatDialog helper', () => {
    mockRootIsReady.mockReturnValue(true);
    const fallbackNavigate = jest.fn();
    const fallbackDispatch = jest.fn();

    navigateToNestedChatDialog(
      { navigate: fallbackNavigate, dispatch: fallbackDispatch } as any,
      { chatId: 'c-1', title: 'Chat' },
      { isSignedIn: false }
    );

    expect(mockCommonNavigate).toHaveBeenCalledWith('Auth');
    expect(mockRootDispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
    expect(mockRootNavigate).not.toHaveBeenCalledWith(
      'App',
      expect.objectContaining({ screen: APP_ROUTER.Chats })
    );
  });

  it('redirects guest to Auth for nested Reviews helper', () => {
    mockRootIsReady.mockReturnValue(true);
    const fallbackNavigate = jest.fn();
    const fallbackDispatch = jest.fn();

    navigateToNestedReviews(
      { navigate: fallbackNavigate, dispatch: fallbackDispatch } as any,
      { mode: 'seller', sellerId: 's1', sellerName: 'Seller' },
      { isSignedIn: false }
    );

    expect(mockCommonNavigate).toHaveBeenCalledWith('Auth');
    expect(mockRootDispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
    expect(mockRootNavigate).not.toHaveBeenCalledWith(
      'App',
      expect.objectContaining({ screen: APP_ROUTER.Profile })
    );
  });
});

