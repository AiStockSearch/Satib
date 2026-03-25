/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { AppRestyleProvider } from '@/theme';

import { ProfileScreen } from './Profile.connected';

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

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    signOut: jest.fn(),
  }),
}));

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 8, left: 0 }),
}));

function renderProfile() {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <WalletProvider>
        <LinguiProvider>
          <ProfileScreen />
        </LinguiProvider>
      </WalletProvider>
    </AppRestyleProvider>
  );
}

describe('Profile.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized profile texts', () => {
    renderProfile();

    expect(capturedProps.name).toBe('Виктор Андреев');
    expect(capturedProps.reviewsCount).toBe(75);
    expect(capturedProps.rating).toBe(4.9);
    expect(capturedProps.financeRows).toHaveLength(3);
    expect(capturedProps.actionRows).toHaveLength(8);
    expect(capturedProps.logoutRows).toHaveLength(1);
  });

  it('navigates to Advertisement from row action', () => {
    renderProfile();

    const myAds = capturedProps.actionRows.find((x: any) => x.id === 'my-advertisements');
    myAds.onPress();

    expect(mockNavigate).toHaveBeenCalledWith('Advertisement');
  });
});

