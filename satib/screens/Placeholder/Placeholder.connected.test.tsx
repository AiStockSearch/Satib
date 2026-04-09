/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { PlaceholderScreen } from './Placeholder.connected';

let capturedScreenProps: any;

jest.mock('@/components/Organisms/SettingsFlatListScreen', () => ({
  SettingsFlatListScreen: (props: any) => {
    capturedScreenProps = props;
    return null;
  },
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 10, left: 0 }),
}));

describe('Placeholder.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedScreenProps = undefined;
  });

  it('passes title/description from route params', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>
          <PlaceholderScreen
            navigation={{ canGoBack: () => true, goBack: jest.fn() } as any}
            route={{ key: 'x', name: 'Placeholder', params: { feature: 'help', title: 'Помощь', description: 'Скоро' } } as any}
          />
        </LinguiProvider>
      </AppRestyleProvider>
    );

    expect(capturedScreenProps.headerTitle).toBe('Помощь');
    expect(capturedScreenProps.description).toBe('Скоро');
  });
});

