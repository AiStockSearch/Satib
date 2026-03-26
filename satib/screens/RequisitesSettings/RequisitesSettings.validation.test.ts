import type { RequisitesFormVm } from '@/api/users';

import { validateRequisitesSettingsForm } from './RequisitesSettings.validation';

function makeValid(): RequisitesFormVm {
  return {
    companyName: 'Company',
    legalAddress: 'Address',
    index: '100000',
    region: 'Tashkent',
    egghul: '1234567890',
    vatPayerChecked: false,
    inn: '123456789',
    contactPerson: 'Person',
    phone: '+998901234567',
    email: 'a@b.co',
  };
}

describe('RequisitesSettings.validation', () => {
  it('returns ok=true for valid form', () => {
    const v = validateRequisitesSettingsForm(makeValid());
    expect(v.ok).toBe(true);
    expect(v.errors).toEqual({});
  });

  it('returns errorKey for required fields', () => {
    const v = validateRequisitesSettingsForm({
      ...makeValid(),
      companyName: '',
      legalAddress: '',
      index: '',
      region: '',
      egghul: '',
      inn: '',
      contactPerson: '',
      phone: '',
      email: '',
    });

    expect(v.ok).toBe(false);
    expect(v.errors.companyName).toBe('required_companyName');
    expect(v.errors.legalAddress).toBe('required_legalAddress');
    expect(v.errors.index).toBe('required_index');
    expect(v.errors.region).toBe('required_region');
    expect(v.errors.egghul).toBe('required_egghul');
    expect(v.errors.inn).toBe('required_inn');
    expect(v.errors.contactPerson).toBe('required_contactPerson');
    expect(v.errors.phone).toBe('required_phone');
    expect(v.errors.email).toBe('required_email');
  });

  it('returns errorKey for invalid values', () => {
    const v = validateRequisitesSettingsForm({
      ...makeValid(),
      index: '123',
      inn: '12',
      egghul: 'abc',
      phone: '+99890',
      email: 'not-email',
    });

    expect(v.ok).toBe(false);
    expect(v.errors.index).toBe('invalid_index');
    expect(v.errors.inn).toBe('invalid_inn');
    expect(v.errors.egghul).toBe('invalid_egghul');
    expect(v.errors.phone).toBe('invalid_phone');
    expect(v.errors.email).toBe('invalid_email');
  });
});

