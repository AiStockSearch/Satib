/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import type { PaidServicesPackagesViewProps } from './PaidServicesPackages.types';
import { PaidServicesPackagesView } from './PaidServicesPackages.screen';

function createBaseProps(overrides: Partial<PaidServicesPackagesViewProps> = {}): PaidServicesPackagesViewProps {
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
      screen: { backgroundColor: '#ffffff' },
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
    onSelectRow: () => undefined,
    promoBannerMessage: 'Чем больше количество, тем дешевле',
    onPressTermsLink: () => undefined,
    proceedDisabled: false,
    onPressProceed: () => undefined,
    termsAccepted: true,
    onToggleTerms: () => undefined,
    bottomInset: 0,
    onPressBack: () => undefined,
    ...overrides,
  };
}

export default {
  ContentDefault: () => <PaidServicesPackagesView {...createBaseProps()} />,
  LoadingState: () => <PaidServicesPackagesView {...createBaseProps({ stateModel: { status: 'loading' } })} />,
  EmptyState: () => <PaidServicesPackagesView {...createBaseProps({ stateModel: { status: 'empty' }, rows: [] })} />,
  ErrorState: () => <PaidServicesPackagesView {...createBaseProps({ stateModel: { status: 'error' }, rows: [] })} />,
};
