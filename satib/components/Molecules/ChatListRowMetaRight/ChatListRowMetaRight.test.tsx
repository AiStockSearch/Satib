import React from 'react';
import { render, screen } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme/AppRestyleProvider';

import { ChatListRowMetaRight } from './ChatListRowMetaRight';

jest.mock('expo-symbols', () => ({
  SymbolView: 'SymbolView',
}));

describe('ChatListRowMetaRight', () => {
  it('renders unread badge when unreadCount is set', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <ChatListRowMetaRight unreadCount={3} testID='meta' />
      </AppRestyleProvider>
    );

    expect(screen.getByTestId('meta')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
  });
});
