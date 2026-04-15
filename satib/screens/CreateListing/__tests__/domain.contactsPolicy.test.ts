import { createContactsPolicy } from '@/screens/CreateListing/domain/policies';

describe('ContactsPolicy', () => {
  it('returns missing keys and errorKey when contacts are incomplete', () => {
    const policy = createContactsPolicy();

    const result = policy.validateContacts({
      draft: {
        contacts: {
          email: '',
          phone: { nationalDigits: '' },
        },
      },
    });

    expect(result).toEqual({
      isValid: false,
      errorKey: 'missing_contacts',
      missing: ['email', 'phone'],
    });
  });

  it('returns only missing phone when email is provided', () => {
    const policy = createContactsPolicy();

    const result = policy.validateContacts({
      draft: {
        contacts: {
          email: 'hello@example.com',
          phone: { nationalDigits: '' },
        },
      },
    });

    expect(result).toEqual({
      isValid: false,
      errorKey: 'missing_contacts',
      missing: ['phone'],
    });
  });

  it('reports contact meta flags from draft and user id', () => {
    const policy = createContactsPolicy();

    const meta = policy.buildContactsMeta({
      draft: {
        contacts: {
          email: '',
          phone: { nationalDigits: '' },
        },
      },
      userId: null,
    });

    expect(meta.hasUserId).toBe(false);
    expect(meta.hasEmail).toBe(false);
    expect(meta.hasPhone).toBe(false);
  });
});
