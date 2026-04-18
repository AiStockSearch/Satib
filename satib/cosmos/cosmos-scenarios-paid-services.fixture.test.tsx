/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Cosmos-фикстуры блоков экрана «Платные услуги» (по компонентам).
 */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

import paidServicesHubTabsFixtures from '@/components/Organisms/PaidServicesHubTabs/PaidServicesHubTabs.fixture';
import paidServicesPackageCardFixtures from '@/components/Organisms/PaidServicesPackageCard/PaidServicesPackageCard.fixture';
import paidServicesIntegrationFixtures from '@/screens/PaidServices/PaidServices.integration.fixture';
import paidServicesPromoBannerFixtures from '@/components/Molecules/PaidServicesPromoBanner/PaidServicesPromoBanner.fixture';
import paidServicesSuccessIntegrationFixtures from '@/screens/PaidServicesSuccess/PaidServicesSuccess.integration.fixture';

function renderPaidServicesFixture(ui: React.ReactElement) {
  return renderWithRestyle(
    <LinguiProvider>
      <NavigationContainer>{ui}</NavigationContainer>
    </LinguiProvider>,
  );
}

describe('Paid Services Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(paidServicesHubTabsFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(paidServicesPackageCardFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(paidServicesPromoBannerFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(paidServicesIntegrationFixtures).length).toBeGreaterThanOrEqual(5);
    expect(Object.keys(paidServicesSuccessIntegrationFixtures).length).toBeGreaterThanOrEqual(7);
  });

  it.each([
    ['PaidServicesHubTabs.PackagesActive', paidServicesHubTabsFixtures.PackagesActive],
    ['PaidServicesHubTabs.PromotionActive', paidServicesHubTabsFixtures.PromotionActive],
    ['PaidServicesPackageCard.Unselected', paidServicesPackageCardFixtures.Unselected],
    ['PaidServicesPackageCard.Selected', paidServicesPackageCardFixtures.Selected],
    ['PaidServicesPackageCard.LongTitle', paidServicesPackageCardFixtures.LongTitle],
    ['PaidServicesPromoBanner.Default', paidServicesPromoBannerFixtures.Default],
    ['PaidServices.integration.Default', paidServicesIntegrationFixtures.Default],
    ['PaidServices.integration.TermsReady', paidServicesIntegrationFixtures.TermsReady],
    ['PaidServices.integration.PromoBannerPackages', paidServicesIntegrationFixtures.PromoBannerPackages],
    ['PaidServices.integration.SinglePackageRow', paidServicesIntegrationFixtures.SinglePackageRow],
    ['PaidServices.integration.TermsReadyWithPromo', paidServicesIntegrationFixtures.TermsReadyWithPromo],
    ['PaidServicesSuccess.integration.Default', paidServicesSuccessIntegrationFixtures.Default],
    ['PaidServicesSuccess.integration.LongCopy', paidServicesSuccessIntegrationFixtures.LongCopy],
    ['PaidServicesSuccess.integration.TightCopy', paidServicesSuccessIntegrationFixtures.TightCopy],
    ['PaidServicesSuccess.integration.LongOrderLabel', paidServicesSuccessIntegrationFixtures.LongOrderLabel],
    ['PaidServicesSuccess.integration.LongCtaLabels', paidServicesSuccessIntegrationFixtures.LongCtaLabels],
    ['PaidServicesSuccess.integration.PromotionSingle', paidServicesSuccessIntegrationFixtures.PromotionSingle],
    ['PaidServicesSuccess.integration.PromotionPackage', paidServicesSuccessIntegrationFixtures.PromotionPackage],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderPaidServicesFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
