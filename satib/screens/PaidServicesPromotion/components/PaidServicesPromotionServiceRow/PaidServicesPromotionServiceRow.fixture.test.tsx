import React from 'react';
import { render, screen } from '@testing-library/react-native';

import fixtures from './PaidServicesPromotionServiceRow.fixture';

describe('PaidServicesPromotionServiceRow.fixture', () => {
  it('renders enabled row with badge', () => {
    const Scenario = fixtures.EnabledOn;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-promotion-badge-reels')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-switch-reels')).toBeTruthy();
  });

  it('renders top service with selected days label', () => {
    const Scenario = fixtures.TopServiceWithDays;
    render(<Scenario />);
    expect(screen.getByText('3 дня')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-switch-top')).toBeTruthy();
  });

  it('renders hint message scenario content', () => {
    const Scenario = fixtures.WithHintMessage;
    render(<Scenario />);
    expect(screen.getByText(/Подсказка: комбинируйте с топом/i)).toBeTruthy();
  });
});
