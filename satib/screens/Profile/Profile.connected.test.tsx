/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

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

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 8, left: 0 }),
}));

describe('Profile.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized profile texts', () => {
    render(
      <LinguiProvider>
        <ProfileScreen />
      </LinguiProvider>
    );

    expect(capturedProps.name).toBe('Виктор Андреев');
    expect(capturedProps.reviewsCount).toBe(75);
    expect(capturedProps.rating).toBe(4.9);
    expect(capturedProps.financeRows).toHaveLength(3);
    expect(capturedProps.actionRows).toHaveLength(8);
    expect(capturedProps.logoutRows).toHaveLength(1);
  });

  it('navigates to Advertisement from row action', () => {
    render(
      <LinguiProvider>
        <ProfileScreen />
      </LinguiProvider>
    );

    const myAds = capturedProps.actionRows.find((x: any) => x.id === 'my-advertisements');
    myAds.onPress();

    expect(mockNavigate).toHaveBeenCalledWith('Advertisement');
  });
});

