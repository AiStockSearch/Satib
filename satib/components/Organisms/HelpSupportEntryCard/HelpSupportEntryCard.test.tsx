/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';
import { HelpSupportEntryCard } from './HelpSupportEntryCard';

const mockUseColorScheme = jest.fn();

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => mockUseColorScheme(),
}));

describe('HelpSupportEntryCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseColorScheme.mockReturnValue('light');
  });

  it('renders content and triggers CTA callback', () => {
    const onPressCta = jest.fn();
    const { getByTestId, getByText } = render(
      <AppRestyleProvider forcedScheme='light'>
        <HelpSupportEntryCard
          title='Need help?'
          description='Reach support for account and app issues.'
          ctaLabel='Contact support'
          onPressCta={onPressCta}
        />
      </AppRestyleProvider>
    );

    expect(getByTestId('help-support-entry-card')).toBeTruthy();
    expect(getByText('Need help?')).toBeTruthy();
    expect(getByText('Reach support for account and app issues.')).toBeTruthy();

    fireEvent.press(getByTestId('help-support-entry-cta'));

    expect(onPressCta).toHaveBeenCalledTimes(1);
  });
});
