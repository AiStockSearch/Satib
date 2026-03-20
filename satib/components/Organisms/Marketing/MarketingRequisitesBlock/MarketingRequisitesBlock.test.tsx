/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { MarketingRequisitesBlock } from './MarketingRequisitesBlock';

describe('MarketingRequisitesBlock', () => {
  it('renders title and rows', () => {
    const { getByText } = render(
      <MarketingRequisitesBlock
        title='Реквизиты'
        rows={[
          { label: 'ИНН', value: '9701048328' },
          { label: 'КПП', value: '770101001' },
        ]}
      />
    );

    expect(getByText('Реквизиты')).toBeTruthy();
    expect(getByText('ИНН')).toBeTruthy();
    expect(getByText('9701048328')).toBeTruthy();
  });

  it('renders with empty rows without crash', () => {
    const { getByText, queryByText } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[]} />
    );

    expect(getByText('Реквизиты')).toBeTruthy();
    expect(queryByText('ИНН')).toBeNull();
  });

  it('supports long text values', () => {
    const longValue = 'Очень длинное значение реквизита для проверки стабильности отображения';
    const { getByText } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[{ label: 'Адрес', value: longValue }]} />
    );

    expect(getByText('Адрес')).toBeTruthy();
    expect(getByText(longValue)).toBeTruthy();
  });

  it('passes testID to root container', () => {
    const { getByTestId } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[]} testID='requisites-block' />
    );

    expect(getByTestId('requisites-block')).toBeTruthy();
  });

  it('renders duplicate labels safely', () => {
    const { getAllByText } = render(
      <MarketingRequisitesBlock
        title='Реквизиты'
        rows={[
          { label: 'ИНН', value: '111' },
          { label: 'ИНН', value: '222' },
        ]}
      />
    );

    expect(getAllByText('ИНН')).toHaveLength(2);
  });
});
