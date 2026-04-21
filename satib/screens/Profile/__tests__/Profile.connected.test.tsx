/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo } from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AuthProvider } from '@/navigation/auth/AuthContext';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { AppRestyleProvider } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';

const mockRootNavDispatch = jest.fn();
jest.mock('@/navigation/addons/navigationRef', () => ({
  rootNavigationRef: {
    isReady: () => true,
    dispatch: (...args: unknown[]) => mockRootNavDispatch(...args),
  },
}));

import { ProfileScreen } from '../Profile.connected';

const mockUpdateMe = jest.fn(async () => {});

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 7 } }),
}));

jest.mock('@/api/users/usersApi', () => ({
  usersApi: { updateMe: mockUpdateMe },
}));

jest.mock('@/api/users/userQueryKeys', () => ({
  userMeQueryKey: () => ['users', 'me'],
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
    pickPrimaryAvatarUrl: profileDisplay.pickPrimaryAvatarUrl,
    parseAverageRating: profileDisplay.parseAverageRating,
    mapBalanceDtoToWalletDisplay: mapBalance.mapBalanceDtoToWalletDisplay,
    invalidateUserBalanceQueries: jest.fn(),
  };
});

const mockUploadFile = jest.fn(async (..._args: unknown[]) => ({ id: 'f1', url: 'https://cdn.example.com/a.jpg' }));
jest.mock('@/api/files/filesApi', () => ({
  filesApi: { uploadFile: (...args: unknown[]) => mockUploadFile(...args) },
}));

let capturedProps: any;

jest.mock('../Profile.screen', () => ({
  ProfileView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: () => null,
}));

const mockUseAuth = jest.fn(() => ({
  signOut: jest.fn(),
  isSignedIn: true,
}));

jest.mock('@/navigation/auth/AuthContext', () => {
  const actual = jest.requireActual('@/navigation/auth/AuthContext') as typeof import('@/navigation/auth/AuthContext');
  return {
    ...actual,
    useAuth: () => mockUseAuth(),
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
    mockUseAuth.mockReturnValue({ signOut: jest.fn(), isSignedIn: true });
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

    const myAds = capturedProps.actionRows.find((x: any) => x.id === 'myAdvertisements');
    myAds.onPress();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Advertisement);
  });

  it('guest: single sign-in row and no logout block', () => {
    mockUseAuth.mockReturnValue({ signOut: jest.fn(), isSignedIn: false });
    renderProfile();
    expect(capturedProps.isGuest).toBe(true);
    expect(capturedProps.financeRows).toHaveLength(0);
    expect(capturedProps.logoutRows).toHaveLength(0);
    expect(capturedProps.actionRows).toHaveLength(1);
    expect(capturedProps.actionRows[0]!.id).toBe('guest-sign-in');
  });

  it('uploads avatar on avatar uri change and applies returned url', async () => {
    renderProfile();
    expect(typeof capturedProps.onAvatarUriChange).toBe('function');

    await act(async () => {
      await capturedProps.onAvatarUriChange('file:///tmp/avatar.jpg', { assetId: 'a1' });
    });

    expect(mockUploadFile).toHaveBeenCalledTimes(1);
    expect(mockUploadFile.mock.calls[0]![0]).toEqual(
      expect.objectContaining({
        fileUri: 'file:///tmp/avatar.jpg',
        target: { type: 'avatar' },
      }),
    );
  });
});
