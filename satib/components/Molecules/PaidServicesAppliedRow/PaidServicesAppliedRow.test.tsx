/* eslint-disable lingui/no-unlocalized-strings */
import React, { type ReactElement } from 'react';
import { render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { PaidServicesAppliedRow } from './PaidServicesAppliedRow';

function renderRow(ui: ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('PaidServicesAppliedRow', () => {
  it('renders text variant value', () => {
    const { getByText } = renderRow(
      <PaidServicesAppliedRow label='Days' variant={{ type: 'text', value: '7' }} />
    );

    expect(getByText('7')).toBeTruthy();
    expect(getByText('Days')).toBeTruthy();
  });

  it('renders check variant', () => {
    const { getByText } = renderRow(
      <PaidServicesAppliedRow label='Applied' variant={{ type: 'check' }} testID='applied-row' />
    );

    expect(getByText('✓')).toBeTruthy();
    expect(getByText('Applied')).toBeTruthy();
  });
});
