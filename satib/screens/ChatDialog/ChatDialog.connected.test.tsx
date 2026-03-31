/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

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

const mockRoute: { params: { title?: string } } = { params: { title: 'Диалог из маршрута' } };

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

describe('ChatDialog.connected', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockRoute.params = { title: 'Диалог из маршрута' };
  });

  it('uses title from route params and passes mock messages', () => {
    mockCanGoBack.mockReturnValue(true);

    render(<ChatDialogScreen />, { wrapper });

    expect(capturedProps.title).toBe('Диалог из маршрута');
    expect(capturedProps.messages).toHaveLength(3);
  });

  it('falls back to default title when params missing', () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = {};

    render(<ChatDialogScreen />, { wrapper });

    expect(capturedProps.title).toBe('Чат');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);
    mockRoute.params = { title: 'T' };

    render(<ChatDialogScreen />, { wrapper });

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Chats when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);
    mockRoute.params = { title: 'T' };

    render(<ChatDialogScreen />, { wrapper });

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Chats');
  });
});
