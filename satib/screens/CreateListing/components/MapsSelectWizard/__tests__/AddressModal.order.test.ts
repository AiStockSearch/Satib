/* eslint-disable lingui/no-unlocalized-strings */
import type { ListingWizardManualAddressForm } from '@/features/listing-wizard';

import { buildMapAddressEditorFieldOrder } from '@/components/Organisms/MapAddressEditorModal';

const empty: ListingWizardManualAddressForm = {
  regionName: '',
  cityName: '',
  districtName: '',
  postalCode: '',
  street: '',
  houseNumber: '',
  apartment: '',
};

describe('buildMapAddressEditorFieldOrder', () => {
  it('puts postal first when postalCode is non-empty', () => {
    const form = { ...empty, postalCode: ' 100200 ' };
    expect(buildMapAddressEditorFieldOrder(form)).toEqual([
      'postal',
      'region',
      'city',
      'district',
      'street',
      'house',
    ]);
  });

  it('uses default tail (house+postal row) when postal is empty', () => {
    expect(buildMapAddressEditorFieldOrder(empty)).toEqual([
      'region',
      'city',
      'district',
      'street',
      'house',
      'postal',
    ]);
  });
});
