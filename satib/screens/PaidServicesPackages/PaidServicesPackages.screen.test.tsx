import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

import type { PaidServicesPackagesViewProps } from './PaidServicesPackages.types';
import { PaidServicesPackagesView } from './PaidServicesPackages.screen';

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View, Pressable, Text } = require('react-native');
  return {
    AppHeader: ({ title, onPressBack }: { title: string; onPressBack?: () => void }) => (
      <View>
        <Text>{title}</Text>
        <Pressable testID='paid-services-packages-back' onPress={onPressBack}>
          <Text>back</Text>
        </Pressable>
      </View>
    ),
  };
});

function buildProps(overrides: Partial<PaidServicesPackagesViewProps> = {}): PaidServicesPackagesViewProps {
  return {
    copy: {
      title: 'Платные услуги',
      sectionTitle: 'Приобрести пакеты объявлений',
      termsLinkLabel: 'Ознакомиться с условиями пакета объявлений',
      footerSummaryLeft: 'Итого за 2 объявления',
      footerTotalFormatted: '40 000 сум',
      proceedLabel: 'Перейти к продвижению',
      termsCheckboxLabel: 'Ознакомлен(а) с условиями пакета объявлений',
    },
    customStyles: {
      screen: { backgroundColor: '#fff' },
      termsLink: { marginTop: 4, marginBottom: 16, alignSelf: 'center', flexDirection: 'row', alignItems: 'center' },
      termsLinkText: { color: '#6B7280', fontSize: 13, lineHeight: 16 },
      scrollPad: { paddingHorizontal: 16, paddingBottom: 24 },
    },
    stateModel: { status: 'content' },
    rows: [
      {
        id: 'pkg-2',
        title: '2 объявления',
        discountLabel: '−10%',
        totalFormatted: '40 000 сум',
        perUnitFormatted: '20 000 сум',
        perUnitCaption: 'за объявление',
        selected: true,
      },
    ],
    onSelectRow: jest.fn(),
    promoBannerMessage: 'Чем больше количество, тем дешевле',
    onPressTermsLink: jest.fn(),
    proceedDisabled: false,
    onPressProceed: jest.fn(),
    termsAccepted: true,
    onToggleTerms: jest.fn(),
    bottomInset: 0,
    onPressBack: jest.fn(),
    ...overrides,
  };
}

describe('PaidServicesPackagesView', () => {
  it('renders content state and handles row + terms interactions', () => {
    const onSelectRow = jest.fn();
    const onPressTermsLink = jest.fn();
    render(<PaidServicesPackagesView {...buildProps({ onSelectRow, onPressTermsLink })} />);

    fireEvent.press(screen.getByTestId('paid-services-packages-row-pkg-2'));
    fireEvent.press(screen.getByTestId('paid-services-packages-terms-link'));

    expect(onSelectRow).toHaveBeenCalledWith('pkg-2');
    expect(onPressTermsLink).toHaveBeenCalledTimes(1);
  });

  it('hides content block when state is not content', () => {
    render(<PaidServicesPackagesView {...buildProps({ stateModel: { status: 'loading' } })} />);
    expect(screen.queryByTestId('paid-services-packages-row-pkg-2')).toBeNull();
    expect(screen.queryByTestId('paid-services-packages-terms-link')).toBeNull();
  });
});
