import { APP_ROUTER } from '@/constants/ROUTER';

import { navigateToDetailsFromChatDialog } from '../navigate/navigateToDetailsFromChatDialog';
import { navigateToNestedChatDialog } from '../navigate/navigateToNestedChatDialog';

const mockRootNavigate = jest.fn();
const mockRootIsReady = jest.fn();

jest.mock('../navigationRef', () => ({
  rootNavigationRef: {
    navigate: (...args: unknown[]) => mockRootNavigate(...args),
    isReady: () => mockRootIsReady(),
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
});

