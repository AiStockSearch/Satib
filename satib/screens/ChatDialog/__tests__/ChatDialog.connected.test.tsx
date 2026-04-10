/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { notifyManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { MessageDto } from '@/api/chats';
import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ChatDialogScreen } from '../ChatDialog.connected';

let capturedProps: any;
const capturedStatusModalPropsByTestId: Record<string, any> = {};

beforeAll(() => {
  notifyManager.setNotifyFunction((fn: () => void) => act(fn));
});

jest.mock('../ChatDialog.screen', () => ({
  ChatDialogView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: () => null,
}));
jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: (props: any) => {
    if (props?.testIDPrefix) {
      capturedStatusModalPropsByTestId[props.testIDPrefix] = props;
    }
    return null;
  },
}));
jest.mock('@/components/Modal/SearchableListModal', () => ({
  SearchableListModal: () => null,
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockRootNavigate = jest.fn();

const mockRoute: { params: { title?: string; chatId?: string; listingId?: string; blockedByMe?: boolean } } = {
  params: { title: 'Диалог из маршрута', chatId: 'c1' },
};

jest.mock('@/navigation/navigationRef', () => ({
  rootNavigationRef: {
    isReady: () => true,
    navigate: (...args: any[]) => mockRootNavigate(...args),
  },
}));

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    useNavigation: () => ({
      canGoBack: mockCanGoBack,
      goBack: mockGoBack,
      navigate: mockNavigate,
    }),
    useRoute: () => mockRoute,
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, []);
    },
  };
});

jest.mock('@/hooks/useBottomTabsVisibility', () => ({
  useBottomTabsVisibility: () => ({
    hideBottomTabs: jest.fn(),
    showBottomTabs: jest.fn(),
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ isSignedIn: true }),
}));

jest.mock('@/api/users/useUserMeQuery', () => ({
  useUserMeQuery: () => ({ data: { id: 'me' }, isLoading: false, isError: false }),
}));

// `var` is hoisted so the jest.mock factory can assign before first use (jest hoists mock calls).
// eslint-disable-next-line no-var
var mockGetMessages: jest.Mock<Promise<MessageDto[]>, [string, any?]>;
// eslint-disable-next-line no-var
var mockMarkMessageRead: jest.Mock;
// eslint-disable-next-line no-var
var mockSendMessage: jest.Mock;
// eslint-disable-next-line no-var
var mockUnblockUser: jest.Mock;

jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats');
  mockGetMessages = jest.fn();
  mockMarkMessageRead = jest.fn().mockResolvedValue({ ok: true, messageId: 'm1' });
  mockSendMessage = jest.fn().mockResolvedValue({});
  mockUnblockUser = jest.fn().mockResolvedValue({ blocked: false, peerUserId: 'u1' });
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      getMessages: (chatId: string, opts?: unknown) => mockGetMessages(chatId, opts),
      markMessageRead: (messageId: string) => mockMarkMessageRead(messageId),
      sendMessage: (chatId: string, content: string) => mockSendMessage(chatId, content),
      patchChatState: jest.fn().mockResolvedValue({}),
      blockUser: jest.fn().mockResolvedValue({}),
      unblockUser: () => mockUnblockUser(),
      bulkChatState: jest.fn().mockResolvedValue({}),
    },
  };
});

describe('ChatDialog.connected', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    return (
      <QueryClientProvider client={qc}>
        <LinguiProvider>{children}</LinguiProvider>
      </QueryClientProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    Object.keys(capturedStatusModalPropsByTestId).forEach((k) => delete capturedStatusModalPropsByTestId[k]);
    mockRoute.params = { title: 'Диалог из маршрута', chatId: 'c1' };
    mockRootNavigate.mockClear();
    mockGetMessages.mockResolvedValue([
      {
        id: 'm1',
        chatId: 'c1',
        senderId: 'me',
        content: 'Привет',
        status: 'sent',
        attachmentUrl: null,
        createdAt: '2026-03-31T10:00:00.000Z',
        deliveries: [],
      } as any,
    ]);
  });

  it('fetches messages without server search (local search only)', async () => {
    mockCanGoBack.mockReturnValue(true);
    render(<ChatDialogScreen />, { wrapper });
    await waitFor(() => expect(mockGetMessages).toHaveBeenCalled());
    const opts = mockGetMessages.mock.calls[0]?.[1];
    expect(opts).toMatchObject({ order: 'desc', limit: 50 });
    expect(opts).not.toHaveProperty('search');
  });

  it('uses title from route params and passes server messages', async () => {
    mockCanGoBack.mockReturnValue(true);

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => {
      expect(capturedProps.title).toBe('Диалог из маршрута');
      expect(capturedProps.messages).toHaveLength(1);
    });
    expect(capturedProps.messages[0].text).toBe('Привет');
    expect(capturedProps.messages[0].isMine).toBe(true);
    await waitFor(() => expect(mockMarkMessageRead).not.toHaveBeenCalled());
  });

  it('marks all incoming messages as read when opening dialog', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockGetMessages.mockResolvedValue([
      {
        id: 'm-them-1',
        chatId: 'c1',
        senderId: 'seller',
        content: 'Здравствуйте',
        createdAt: '2026-03-31T09:00:00.000Z',
        attachmentUrl: null,
      } as MessageDto,
      {
        id: 'm-me-1',
        chatId: 'c1',
        senderId: 'me',
        content: 'Да',
        createdAt: '2026-03-31T09:05:00.000Z',
        attachmentUrl: null,
      } as MessageDto,
      {
        id: 'm-them-2',
        chatId: 'c1',
        senderId: 'seller',
        content: 'Актуально?',
        createdAt: '2026-03-31T09:10:00.000Z',
        attachmentUrl: null,
      } as MessageDto,
    ]);

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => expect(capturedProps.messages).toHaveLength(3));
    await waitFor(() => expect(mockMarkMessageRead).toHaveBeenCalledTimes(2));
    expect(mockMarkMessageRead).toHaveBeenCalledWith('m-them-1');
    expect(mockMarkMessageRead).toHaveBeenCalledWith('m-them-2');
  });

  it('falls back to default title when params missing', () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { chatId: 'c1' };

    render(<ChatDialogScreen />, { wrapper });

    expect(capturedProps.title).toMatch(/Чат|Chat/i);
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'T', chatId: 'c1' };

    render(<ChatDialogScreen />, { wrapper });

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Chats when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);
    mockRoute.params = { title: 'T', chatId: 'c1' };

    render(<ChatDialogScreen />, { wrapper });

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Chats);
  });

  it('opens Details from header when listingId is set', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'Заголовок объявления', chatId: 'c1', listingId: 'ad-99' };

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => expect(capturedProps?.onPressTitle).toBeTruthy());
    capturedProps.onPressTitle();
    expect(mockRootNavigate).toHaveBeenCalledWith('App', {
      screen: APP_ROUTER.Details,
      params: { itemId: 'ad-99', title: 'Заголовок объявления' },
    });
  });

  it('does not set onPressTitle without listingId', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'T', chatId: 'c1' };

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => expect(capturedProps).toBeTruthy());
    expect(capturedProps.onPressTitle).toBeUndefined();
  });

  it('hides composer when route says blockedByMe=true', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'T', chatId: 'c1', blockedByMe: true };

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => expect(capturedProps).toBeTruthy());
    expect(capturedProps.showComposer).toBe(false);
  });

  it('shows blocked send modal and allows unblock on secondary action', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'T', chatId: 'c1' };
    mockSendMessage.mockRejectedValue({
      response: { status: 403, data: { statusCode: 403, message: 'Пользователь заблокирован', error: 'Forbidden' } },
    });

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => expect(capturedProps).toBeTruthy());
    act(() => {
      capturedProps.onChangeDraftMessage('тест');
    });
    await waitFor(() => expect(capturedProps.draftMessage).toBe('тест'));
    act(() => {
      capturedProps.onPressSend();
    });

    await waitFor(() => expect(mockSendMessage).toHaveBeenCalledWith('c1', 'тест'));
    await waitFor(() => {
      const sendModal = capturedStatusModalPropsByTestId['chat-send-error-modal'];
      expect(sendModal?.visible).toBe(true);
      expect(sendModal?.title).toMatch(/заблокирован/i);
      expect(sendModal?.secondaryButtonLabel).toMatch(/Разблокировать/i);
    });

    act(() => {
      capturedStatusModalPropsByTestId['chat-send-error-modal'].onSecondaryPress();
    });
    await waitFor(() => expect(mockUnblockUser).toHaveBeenCalledTimes(1));
  });
});

