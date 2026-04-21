/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { ProfileSummary } from './ProfileSummary';

function renderSummary(ui: React.ReactElement, scheme: 'light' | 'dark' = 'light') {
  return render(<AppRestyleProvider forcedScheme={scheme}>{ui}</AppRestyleProvider>);
}

describe('ProfileSummary', () => {
  it('renders name, rating and reviews count', () => {
    const { getByText } = renderSummary(
      <ProfileSummary name='Виктор Андреев' rating={4.9} reviewsCount={75} />
    );

    expect(getByText('Виктор Андреев')).toBeTruthy();
    expect(getByText('4.9')).toBeTruthy();
    expect(getByText('75 отзывов')).toBeTruthy();
  });

  it('uses default and custom testID', () => {
    const { getByTestId, rerender } = renderSummary(<ProfileSummary name='A' rating={1} reviewsCount={2} />);

    expect(getByTestId('settings-profile-summary')).toBeTruthy();

    rerender(
      <AppRestyleProvider forcedScheme='light'>
        <ProfileSummary name='A' rating={1} reviewsCount={2} testID='custom-profile-summary' />
      </AppRestyleProvider>
    );
    expect(getByTestId('custom-profile-summary')).toBeTruthy();
  });

  it('rounds rating to one decimal with toFixed(1)', () => {
    const { getByText } = renderSummary(<ProfileSummary name='A' rating={4.95} reviewsCount={1} />);
    expect(getByText('5.0')).toBeTruthy();
    expect(getByText('1 отзыв')).toBeTruthy();
  });

  it('renders correctly in dark theme', () => {
    const { getByText } = renderSummary(
      <ProfileSummary name='Dark User' rating={3.2} reviewsCount={4} />,
      'dark'
    );
    expect(getByText('Dark User')).toBeTruthy();
    expect(getByText('3.2')).toBeTruthy();
    expect(getByText('4 отзыва')).toBeTruthy();
  });

  it('renders russian reviews plural forms', () => {
    const { getByText, rerender } = renderSummary(<ProfileSummary name='A' rating={1} reviewsCount={5} />);
    expect(getByText('5 отзывов')).toBeTruthy();

    rerender(
      <AppRestyleProvider forcedScheme='light'>
        <ProfileSummary name='A' rating={1} reviewsCount={2} />
      </AppRestyleProvider>
    );
    expect(getByText('2 отзыва')).toBeTruthy();
  });

  it('calls onPressReviews when reviews link tapped', () => {
    const onPressReviews = jest.fn();
    const { getByTestId } = renderSummary(
      <ProfileSummary name='A' rating={4.1} reviewsCount={3} onPressReviews={onPressReviews} testID='profile-summary' />
    );

    fireEvent.press(getByTestId('profile-summary-reviews-link'));
    expect(onPressReviews).toHaveBeenCalledTimes(1);
  });
});
