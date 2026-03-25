/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Cosmos: Auth-молекулы + Wallet-организмы + маркеры карты.
 * Минимальные smoke-тесты на стабильные testID и базовую отрисовку.
 */
import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

import authTabsFixtures from '@/components/Molecules/AuthSegmentedTabs/AuthSegmentedTabs.fixture';
import phoneFieldFixtures from '@/components/Molecules/PhoneField/PhoneField.fixture';
import otpFixtures from '@/components/Molecules/Otp6Input/Otp6Input.fixture';
import flagModalFixtures from '@/components/Molecules/AuthFlagSelectModal/AuthFlagSelectModal.fixture';
import geoModalFixtures from '@/components/Molecules/GeoPermissionModal/GeoPermissionModal.fixture';
import mapClusterFixtures from '@/components/Molecules/MapClusterBubbleMarker/MapClusterBubbleMarker.fixture';
import mapPriceFixtures from '@/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.fixture';
import walletBalanceFixtures from '@/components/Organisms/WalletBalanceCard/WalletBalanceCard.fixture';
import walletAmountFixtures from '@/components/Organisms/WalletTopUpAmountSection/WalletTopUpAmountSection.fixture';
import walletMethodFixtures from '@/components/Organisms/WalletTopUpMethodSection/WalletTopUpMethodSection.fixture';
import walletFooterFixtures from '@/components/Organisms/WalletTopUpFooter/WalletTopUpFooter.fixture';

type FixtureFn = React.ComponentType;

describe('Cosmos · Auth UI kit', () => {
  it('AuthSegmentedTabs: есть корневой testID', () => {
    const LoginActive = authTabsFixtures.LoginActive as FixtureFn;
    const { getByTestId } = render(<LoginActive />);
    expect(getByTestId('cosmos-auth-tabs.root')).toBeTruthy();
  });

  it('PhoneField: есть input и countryButton', () => {
    const EmptyUZ = phoneFieldFixtures.EmptyUZ as FixtureFn;
    const { getByTestId } = render(<EmptyUZ />);
    expect(getByTestId('cosmos-phone-field.input')).toBeTruthy();
    expect(getByTestId('cosmos-phone-field.countryButton')).toBeTruthy();
  });

  it('Otp6Input: 4 ячейки по testIDPrefix', () => {
    const Empty = otpFixtures.Empty as FixtureFn;
    const { getByTestId } = render(<Empty />);
    expect(getByTestId('cosmos-otp6.root')).toBeTruthy();
    expect(getByTestId('cosmos-otp6.input.0')).toBeTruthy();
    expect(getByTestId('cosmos-otp6.input.3')).toBeTruthy();
  });

  it('AuthFlagSelectModal: опции доступны внутри модалки', () => {
    const Default = flagModalFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('modal-wrapper-mock')).toBeTruthy();
    expect(getByTestId('cosmos-auth-flag-modal.root')).toBeTruthy();
    expect(getByTestId('cosmos-auth-flag-modal.option.uz')).toBeTruthy();
  });

  it('GeoPermissionModal: кнопки allow/skip видны', () => {
    const Default = geoModalFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('modal-wrapper-mock')).toBeTruthy();
    expect(getByTestId('cosmos-geo-permission.root')).toBeTruthy();
    expect(getByTestId('cosmos-geo-permission.allow')).toBeTruthy();
    expect(getByTestId('cosmos-geo-permission.skip')).toBeTruthy();
  });
});

describe('Cosmos · Map markers', () => {
  it('Cluster marker: testID прокидывается', () => {
    const Small = mapClusterFixtures.Small as FixtureFn;
    const { getByTestId } = render(<Small />);
    expect(getByTestId('cosmos-cluster-marker')).toBeTruthy();
  });

  it('Price marker: testID прокидывается', () => {
    const Default = mapPriceFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('cosmos-price-marker')).toBeTruthy();
  });
});

describe('Cosmos · Wallet blocks', () => {
  it('WalletBalanceCard: рендерится', () => {
    const Default = walletBalanceFixtures.Default as FixtureFn;
    expect(() => render(<Default />)).not.toThrow();
  });

  it('WalletTopUpAmountSection: есть input по testID', () => {
    const Default = walletAmountFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('my-wallet-amount-input')).toBeTruthy();
  });

  it('WalletTopUpMethodSection: есть ряды методов', () => {
    const Default = walletMethodFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('my-wallet-method-paynet')).toBeTruthy();
    expect(getByTestId('my-wallet-method-click')).toBeTruthy();
    expect(getByTestId('my-wallet-method-payme')).toBeTruthy();
  });

  it('WalletTopUpFooter: есть CTA по testID', () => {
    const Default = walletFooterFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('my-wallet-top-up-button')).toBeTruthy();
  });
});

