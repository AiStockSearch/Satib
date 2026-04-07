/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingDetailsLocationSection } from './ListingDetailsLocationSection';

export default {
  WithAddress: () => (
    <ListingDetailsLocationSection
      sectionTitle='Адрес'
      addressPlaceholder='Адрес не указан'
      hintNoAddressButCoords='Координаты есть'
      hintDefault='Проверьте адрес перед встречей'
      openMapLabel='Открыть карту'
      mapUnavailableLabel='Карта недоступна'
      addressLine='Москва, ул. Примерная, 1'
      hasCoordinates
      onPressOpenMap={() => undefined}
    />
  ),
  EmptyNoCoords: () => (
    <ListingDetailsLocationSection
      sectionTitle='Адрес'
      addressPlaceholder='Адрес не указан'
      hintNoAddressButCoords='Есть только точка на карте'
      hintDefault='Уточните у продавца'
      openMapLabel='На карте'
      mapUnavailableLabel='Нет координат'
      addressLine=''
      hasCoordinates={false}
      onPressOpenMap={() => undefined}
    />
  ),
};
