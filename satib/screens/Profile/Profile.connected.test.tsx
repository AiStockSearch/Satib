/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo } from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AuthProvider } from '@/navigation/auth/AuthContext';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { AppRestyleProvider } from '@/theme';

import { ProfileScreen } from './Profile.connected';

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 7 } }),
}));

const mockGetChats = jest.fn().mockResolvedValue([
  { id: '1', chatId: '1', companionId: 'A', isSeller: false, pinnedAt: null, isArchived: false, important: false, manualUnread: false, lastReadAt: null, lastActivityAt: '2026-01-01T00:00:00.000Z', isUnread: true, lastMessageAt: null, lastMessagePreview: null, lastMessageSenderId: null, ad: null },
  { id: '2', chatId: '2', companionId: 'B', isSeller: false, pinnedAt: null, isArchived: false, important: false, manualUnread: false, lastReadAt: null, lastActivityAt: '2026-01-01T00:00:00.000Z', isUnread: true, lastMessageAt: null, lastMessagePreview: null, lastMessageSenderId: null, ad: null },
  { id: '3', chatId: '3', companionId: 'C', isSeller: false, pinnedAt: null, isArchived: false, important: false, manualUnread: false, lastReadAt: null, lastActivityAt: '2026-01-01T00:00:00.000Z', isUnread: false, lastMessageAt: null, lastMessagePreview: null, lastMessageSenderId: null, ad: null },
]);

jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats') as typeof import('@/api/chats');
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      getChats: (...args: unknown[]) => mockGetChats(...args),
    },
  };
});

jest.mock('@/api/users', () => {
  const profileDisplay = jest.requireActual('@/api/users/profileDisplay') as typeof import('@/api/users/profileDisplay');
  const mapBalance = jest.requireActual('@/api/users/mapBalanceDtoToWalletDisplay') as typeof import('@/api/users/mapBalanceDtoToWalletDisplay');

  return {
    useUserMeQuery: () => ({
      data: {
        id: '1',
        phone: '+998',
        name: 'Виктор',
        surname: 'Андреев',
        role: 'USER',
        lang: 'ru',
        totalReviews: 75,
        averageRating: '4.9',
      },
      isError: false,
      isPending: false,
    }),
    useUserMeBalanceQuery: () => ({
      data: { balance: 120_000, bonus: 350 },
      isError: false,
      isPending: false,
    }),
    buildProfileDisplayName: profileDisplay.buildProfileDisplayName,
    parseAverageRating: profileDisplay.parseAverageRating,
    mapBalanceDtoToWalletDisplay: mapBalance.mapBalanceDtoToWalletDisplay,
    invalidateUserBalanceQueries: jest.fn(),
  };
});

let capturedProps: any;

jest.mock('./Profile.screen', () => ({
  ProfileView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: () => null,
}));

jest.mock('@/navigation/auth/AuthContext', () => {
  const actual = jest.requireActual('@/navigation/auth/AuthContext') as typeof import('@/navigation/auth/AuthContext');
  return {
    ...actual,
    useAuth: () => ({
      signOut: jest.fn(),
      isSignedIn: true,
    }),
  };
});

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 8, left: 0 }),
}));

function ProfileTestProviders({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => createAppQueryClient(), []);
  return (
    <QueryClientProvider client={client}>
      <AppRestyleProvider forcedScheme='light'>
        <AuthProvider>
          <WalletProvider>
            <LinguiProvider>{children}</LinguiProvider>
          </WalletProvider>
        </AuthProvider>
      </AppRestyleProvider>
    </QueryClientProvider>
  );
}

function renderProfile() {
  return render(
    <ProfileTestProviders>
      <ProfileScreen />
    </ProfileTestProviders>
  );
}

describe('Profile.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized profile texts', async () => {
    renderProfile();

    expect(capturedProps.name).toBe('Виктор Андреев');
    expect(capturedProps.reviewsCount).toBe(75);
    expect(capturedProps.rating).toBe(4.9);
    expect(capturedProps.financeRows).toHaveLength(3);
    expect(capturedProps.actionRows).toHaveLength(8);
    expect(capturedProps.logoutRows).toHaveLength(1);

    await waitFor(() => {
      const messages = capturedProps.actionRows.find((x: { id: string }) => x.id === 'messages');
      const notifications = capturedProps.actionRows.find((x: { id: string }) => x.id === 'notifications');
      expect(messages?.badgeCount).toBe(2);
      expect(notifications?.badgeCount).toBe(7);
    });
  });

  it('navigates to Advertisement from row action', () => {
    renderProfile();

    const myAds = capturedProps.actionRows.find((x: any) => x.id === 'my-advertisements');
    myAds.onPress();

    expect(mockNavigate).toHaveBeenCalledWith('Advertisement');
  });
});
