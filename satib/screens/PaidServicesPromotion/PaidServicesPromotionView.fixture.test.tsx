import React from 'react';
import { render, screen } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import fixtures from './PaidServicesPromotionView.fixture';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      goBack: jest.fn(),
      navigate: jest.fn(),
    }),
  };
});

function renderScenario(Scenario: React.ComponentType) {
  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>
        <Scenario />
      </AppRestyleProvider>
    </LinguiProvider>,
  );
}

describe('PaidServicesPromotionView.fixture', () => {
  it('renders default scenario', () => {
    const Scenario = fixtures.DefaultReady;
    renderScenario(Scenario);
    expect(screen.getByTestId('paid-services-promotion-screen')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-next')).toBeTruthy();
  });

  it('renders modal-open scenario', () => {
    const Scenario = fixtures.TopDaysModalOpen;
    renderScenario(Scenario);
    expect(screen.getByTestId('paid-services-promotion-top-days-modal')).toBeTruthy();
  });

  it('renders desktop preview mode scenario', () => {
    const Scenario = fixtures.PreviewModeDesktop;
    renderScenario(Scenario);
    expect(screen.getByTestId('paid-services-promotion-preview')).toBeTruthy();
  });
});
