/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { AppRestyleProvider } from '@/theme';

import { MenuHomeScreen } from './MenuHome.connected';

let capturedProps: any;

jest.mock('./MenuHome.screen', () => ({
  MenuHomeView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockCanGoBack = jest.fn();
const mockParentNavigate = jest.fn();

const mockUseAuth = jest.fn();
jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual<typeof import('@react-navigation/native')>('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
      getParent: () => ({ navigate: mockParentNavigate }),
    }),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 10, left: 0 }),
}));

describe('MenuHome.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockUseAuth.mockReturnValue({ isSignedIn: true });
  });

  function renderScreen() {
    return render(
      <AppRestyleProvider forcedScheme='light'>
        <LanguageProvider>
          <LinguiProvider>
            <MenuHomeScreen />
          </LinguiProvider>
        </LanguageProvider>
      </AppRestyleProvider>
    );
  }

  it('builds blocks and wires navigation intents', () => {
    mockCanGoBack.mockReturnValue(true);
    renderScreen();

    expect(capturedProps.headerTitle).toBe('Меню');
    expect(Array.isArray(capturedProps.blocks)).toBe(true);
    expect(capturedProps.blocks.length).toBeGreaterThanOrEqual(3);

    const allRows = capturedProps.blocks.flatMap((b: any) => b.rows);
    const categories = allRows.find((r: any) => r.id === 'menu-categories');
    const contacts = allRows.find((r: any) => r.id === 'menu-contacts');
    const ourCompany = allRows.find((r: any) => r.id === 'menu-our-company');

    expect(categories?.onPress).toBeInstanceOf(Function);
    expect(contacts?.onPress).toBeInstanceOf(Function);
    expect(ourCompany?.onPress).toBeInstanceOf(Function);

    categories.onPress();
    contacts.onPress();
    ourCompany.onPress();

    expect(mockNavigate).toHaveBeenCalledWith('MenuCategory', { categoryId: 'root', title: 'Категории' });
    expect(mockParentNavigate).toHaveBeenCalledWith('Contacts', undefined);
    expect(mockParentNavigate).toHaveBeenCalledWith('OurCompany', undefined);
  });

  it('hides profile block when signed out', () => {
    mockUseAuth.mockReturnValue({ isSignedIn: false });
    renderScreen();

    const ids = capturedProps.blocks.map((b: any) => b.id);
    expect(ids).not.toContain('profile');
  });
});

