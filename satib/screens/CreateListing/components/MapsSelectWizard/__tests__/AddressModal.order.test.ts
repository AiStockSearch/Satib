/* eslint-disable lingui/no-unlocalized-strings */
import type { ListingWizardManualAddressForm } from '@/features/listing-wizard';

import { buildAddressModalFieldOrder } from '../AddressModal';

const empty: ListingWizardManualAddressForm = {
  regionName: '',
  cityName: '',
  districtName: '',
  postalCode: '',
  street: '',
  houseNumber: '',
  apartment: '',
};

describe('buildAddressModalFieldOrder', () => {
  it('puts postal first when postalCode is non-empty', () => {
    const form = { ...empty, postalCode: ' 100200 ' };
    expect(buildAddressModalFieldOrder(form)).toEqual([
      'postal',
      'region',
      'city',
      'district',
      'street',
      'house',
    ]);
  });

  it('uses default tail (house+postal row) when postal is empty', () => {
    expect(buildAddressModalFieldOrder(empty)).toEqual([
      'region',
      'city',
      'district',
      'street',
      'house',
      'postal',
    ]);
  });
});
