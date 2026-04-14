import React from 'react';
import { render, screen } from '@testing-library/react-native';

import fixtures from './PaidServicesPackages.fixture';

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View, Text } = require('react-native');
  return {
    AppHeader: ({ title }: { title: string }) => (
      <View testID='paid-services-packages-header'>
        <Text>{title}</Text>
      </View>
    ),
  };
});

describe('PaidServicesPackages.fixture', () => {
  it('renders content scenario', () => {
    const Scenario = fixtures.ContentDefault;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-packages-screen')).toBeTruthy();
    expect(screen.getByText('Платные услуги')).toBeTruthy();
    expect(screen.getByTestId('paid-services-packages-terms-link')).toBeTruthy();
  });

  it('renders loading scenario without content rows', () => {
    const Scenario = fixtures.LoadingState;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-packages-screen')).toBeTruthy();
    expect(screen.queryByTestId('paid-services-packages-terms-link')).toBeNull();
  });
});
