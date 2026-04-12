import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import type { OurCompanyViewModel } from '../OurCompany.types';
import { OurCompanyContent } from './OurCompanyContent';

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

jest.mock('@/components/Organisms/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => <View testID='legal-footer' />,
  };
});

const baseVm: OurCompanyViewModel = {
  requisitesTitle: 'Реквизиты ООО "Satib"',
  requisitesRows: [
    { label: 'Полное наименование', value: 'Общество с ограниченной ответственностью "Satib"' },
    { label: 'Юридический адрес', value: '105082, г. Ташкент, Спартаковская площадь, д. 16/15, стр. 6' },
    { label: 'ИНН', value: '9701048328' },
  ],
  mapCaption: 'Москва • Россия',
  useYandexMap: false,
};

describe('OurCompanyContent (integration)', () => {
  it('renders requisites title, rows, and map caption', () => {
    const onPressBack = jest.fn();

    const { getByText, getByTestId } = render(<OurCompanyContent vm={baseVm} onPressBack={onPressBack} />);

    expect(getByTestId('our-company-header')).toBeTruthy();
    expect(getByTestId('our-company-back-button')).toBeTruthy();
    expect(getByTestId('our-company-requisites-block')).toBeTruthy();

    expect(getByText(baseVm.requisitesTitle)).toBeTruthy();

    expect(getByText('Полное наименование')).toBeTruthy();
    expect(getByText('Общество с ограниченной ответственностью "Satib"')).toBeTruthy();

    expect(getByText('Юридический адрес')).toBeTruthy();
    expect(getByText('105082, г. Ташкент, Спартаковская площадь, д. 16/15, стр. 6')).toBeTruthy();

    expect(getByText('ИНН')).toBeTruthy();
    expect(getByText('9701048328')).toBeTruthy();

    expect(getByText(baseVm.mapCaption)).toBeTruthy();
    expect(getByTestId('legal-footer')).toBeTruthy();
  });

  it('calls onPressBack when back button pressed', () => {
    const onPressBack = jest.fn();

    const { getByTestId } = render(<OurCompanyContent vm={baseVm} onPressBack={onPressBack} />);

    fireEvent.press(getByTestId('our-company-back-button'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('renders safely with empty requisites rows', () => {
    const onPressBack = jest.fn();
    const emptyVm: OurCompanyViewModel = { ...baseVm, requisitesRows: [] };

    const { getByText, queryByText } = render(<OurCompanyContent vm={emptyVm} onPressBack={onPressBack} />);

    expect(getByText(emptyVm.requisitesTitle)).toBeTruthy();
    expect(queryByText('ИНН')).toBeNull();
  });
});

