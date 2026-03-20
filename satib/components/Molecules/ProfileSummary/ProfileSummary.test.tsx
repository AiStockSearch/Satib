/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { ProfileSummary } from './ProfileSummary';

const mockUseColorScheme = jest.fn(() => 'light');

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => mockUseColorScheme(),
}));

describe('ProfileSummary', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseColorScheme.mockReturnValue('light');
  });

  it('renders name, rating and reviews count', () => {
    const { getByText } = render(
      <ProfileSummary name='Виктор Андреев' rating={4.9} reviewsCount={75} />
    );

    expect(getByText('Виктор Андреев')).toBeTruthy();
    expect(getByText('4.9\u00a0\u00a0 75 отзывов')).toBeTruthy();
  });

  it('uses default and custom testID', () => {
    const { getByTestId, rerender } = render(
      <ProfileSummary name='A' rating={1} reviewsCount={2} />
    );

    expect(getByTestId('settings-profile-summary')).toBeTruthy();

    rerender(<ProfileSummary name='A' rating={1} reviewsCount={2} testID='custom-profile-summary' />);
    expect(getByTestId('custom-profile-summary')).toBeTruthy();
  });

  it('rounds rating to one decimal with toFixed(1)', () => {
    const { getByText } = render(<ProfileSummary name='A' rating={4.95} reviewsCount={1} />);
    expect(getByText('5.0\u00a0\u00a0 1 отзывов')).toBeTruthy();
  });

  it('renders correctly in dark theme', () => {
    mockUseColorScheme.mockReturnValue('dark');
    const { getByText } = render(<ProfileSummary name='Dark User' rating={3.2} reviewsCount={4} />);
    expect(getByText('Dark User')).toBeTruthy();
    expect(getByText('3.2\u00a0\u00a0 4 отзывов')).toBeTruthy();
  });
});

