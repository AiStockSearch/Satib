/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { MessageDto } from '@/api/chats';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ChatDialogScreen } from './ChatDialog.connected';

let capturedProps: any;

jest.mock('./ChatDialog.screen', () => ({
  ChatDialogView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: () => null,
}));
jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: () => null,
}));
jest.mock('@/components/Modal/SearchableListModal', () => ({
  SearchableListModal: () => null,
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

const mockRoute: { params: { title?: string; chatId?: string } } = {
  params: { title: 'Диалог из маршрута', chatId: 'c1' },
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useRoute: () => mockRoute,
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

const mockGetMessages = jest.fn<Promise<MessageDto[]>, [string, any?]>();
jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats');
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      getMessages: (...args: any[]) => mockGetMessages(...args),
      markMessageRead: jest.fn().mockResolvedValue({ ok: true, messageId: 'm1' }),
      patchChatState: jest.fn().mockResolvedValue({}),
      blockUser: jest.fn().mockResolvedValue({}),
      unblockUser: jest.fn().mockResolvedValue({}),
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
    mockRoute.params = { title: 'Диалог из маршрута', chatId: 'c1' };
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

  it('uses title from route params and passes server messages', async () => {
    mockCanGoBack.mockReturnValue(true);

    render(<ChatDialogScreen />, { wrapper });

    await waitFor(() => {
      expect(capturedProps.title).toBe('Диалог из маршрута');
      expect(capturedProps.messages).toHaveLength(1);
    });
    expect(capturedProps.messages[0].text).toBe('Привет');
    expect(capturedProps.messages[0].isMine).toBe(true);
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
    expect(mockNavigate).toHaveBeenCalledWith('Chats');
  });
});
