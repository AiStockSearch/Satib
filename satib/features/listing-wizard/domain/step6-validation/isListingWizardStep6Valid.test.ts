import { isListingWizardStep6Valid } from './isListingWizardStep6Valid';

describe('isListingWizardStep6Valid', () => {
  test.each([
    {
      name: 'invalid when name empty',
      contacts: { type: 'private', name: '   ', email: '', phone: { countryId: 'uz', nationalDigits: '901234567' } },
      ok: false,
    },
    {
      name: 'invalid when email malformed (non-empty)',
      contacts: { type: 'private', name: 'Viktor', email: 'nope', phone: { countryId: 'uz', nationalDigits: '901234567' } },
      ok: false,
    },
    {
      name: 'invalid when phone incomplete',
      contacts: { type: 'private', name: 'Viktor', email: '', phone: { countryId: 'uz', nationalDigits: '90123' } },
      ok: false,
    },
    {
      name: 'valid when name + full phone, email empty',
      contacts: { type: 'private', name: 'Viktor', email: '', phone: { countryId: 'uz', nationalDigits: '901234567' } },
      ok: true,
    },
    {
      name: 'valid when email ok',
      contacts: { type: 'business', name: 'Viktor', email: 'viktor34567@gmail.com', phone: { countryId: 'uz', nationalDigits: '901234567' } },
      ok: true,
    },
    {
      name: 'valid when phone has formatting (digits-only applied)',
      contacts: { type: 'private', name: 'Viktor', email: '', phone: { countryId: 'uz', nationalDigits: '(90) 123-45-67' } },
      ok: true,
    },
  ])('$name', ({ contacts, ok }) => {
    expect(isListingWizardStep6Valid(contacts as any)).toBe(ok);
  });
});

