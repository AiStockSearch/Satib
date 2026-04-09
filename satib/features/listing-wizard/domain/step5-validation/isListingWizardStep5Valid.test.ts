import { isListingWizardStep5Valid } from './isListingWizardStep5Valid';

describe('isListingWizardStep5Valid', () => {
  it.each([
    {
      name: 'valid when exchangePossible=true',
      priceAmount: '',
      options: { exchangePossible: true, deliveryAvailable: false, negotiable: false },
      ok: true,
    },
    {
      name: 'valid when negotiable=true',
      priceAmount: '',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: true },
      ok: true,
    },
    {
      name: 'valid when free mode (price empty and not exchange/negotiable)',
      priceAmount: '',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
      ok: true,
    },
    {
      name: 'invalid when price is 0',
      priceAmount: '0',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
      ok: false,
    },
    {
      name: 'invalid when price has non-digits',
      priceAmount: '10 000',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
      ok: false,
    },
    {
      name: 'valid when price positive integer',
      priceAmount: '300000',
      options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
      ok: true,
    },
  ])('$name', ({ priceAmount, options, ok }) => {
    expect(
      isListingWizardStep5Valid({
        priceAmount,
        options,
        contactPhone: '',
      }),
    ).toBe(ok);
  });
});

