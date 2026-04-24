/* eslint-disable lingui/no-unlocalized-strings */
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import type { ListingWizardManualAddressForm } from '@/features/listing-wizard';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import React from 'react';

import { MapAddressEditorModal } from '@/components/Organisms/MapAddressEditorModal';
import type { MapsSelectWizardCopy } from '../types';

const MOCK_COPY: MapsSelectWizardCopy = {
  searchPlaceholder: 'Поиск',
  searchAccessibilityLabel: 'Поиск',
  addressModalTitle: 'Адрес',
  addressModalSubtitle: '',
  addressFieldPostal: 'Индекс',
  addressFieldRegion: 'Регион',
  addressFieldCity: 'Город',
  addressFieldDistrict: 'Район',
  addressFieldStreet: 'Улица',
  addressFieldHouse: 'Дом',
  addressFieldHouseRequired: 'Укажите номер дома',
  addressModalSubmitLabel: 'Сохранить',
  addressModalCancelLabel: 'Сбросить',
  addressModalCloseLabel: 'Закрыть',
  addressModalGeocodeNotFound: 'Не найдено',
  addressModalGeocodeEmpty: 'Пусто',
  openAddressEditorAccessibilityLabel: 'Открыть',
};

const BASE_FORM: ListingWizardManualAddressForm = {
  regionName: 'Москва',
  cityName: 'Москва',
  districtName: '',
  postalCode: '',
  street: 'Тверская',
  houseNumber: '',
  apartment: '',
};

describe('MapAddressEditorModal house validation', () => {
  it('highlights house and blocks submit when house is empty', () => {
    const onSubmit = jest.fn().mockResolvedValue(true);
    const { getByTestId, getByText, queryByText } = renderWithRestyle(
      <LinguiProvider>
        <MapAddressEditorModal
          copy={MOCK_COPY}
          initialForm={BASE_FORM}
          submitting={false}
          submitError={null}
          onClearSubmitError={jest.fn()}
          onSubmitToMap={onSubmit}
          onClose={jest.fn()}
        />
      </LinguiProvider>,
    );

    expect(queryByText('Укажите номер дома')).toBeNull();
    fireEvent.press(getByTestId('listing-wizard-step1-address-modal-save'));
    expect(getByText('Укажите номер дома')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('clears house error when user types house and submits', async () => {
    const onSubmit = jest.fn().mockResolvedValue(true);
    const { getByTestId, queryByText } = renderWithRestyle(
      <LinguiProvider>
        <MapAddressEditorModal
          copy={MOCK_COPY}
          initialForm={BASE_FORM}
          submitting={false}
          submitError={null}
          onClearSubmitError={jest.fn()}
          onSubmitToMap={onSubmit}
          onClose={jest.fn()}
        />
      </LinguiProvider>,
    );

    await act(async () => {
      fireEvent.press(getByTestId('listing-wizard-step1-address-modal-save'));
    });
    expect(queryByText('Укажите номер дома')).toBeTruthy();

    fireEvent.changeText(getByTestId('listing-wizard-step1-address-modal-field-house'), '1');
    expect(queryByText('Укажите номер дома')).toBeNull();

    await act(async () => {
      fireEvent.press(getByTestId('listing-wizard-step1-address-modal-save'));
    });
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
  });
});
