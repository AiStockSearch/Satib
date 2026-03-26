import type { RequisitesFormVm } from '@/api/users';

import {
  applyLocationToForm,
  buildRequisitesPreviewText,
  buildRequisitesShareMessage,
  computeSaveDisabled,
} from './requisitesSettingsHelpers';

const base: RequisitesFormVm = {
  companyName: 'Company',
  legalAddress: 'Address',
  index: '100000',
  region: 'OldRegion',
  egghul: '1234567890',
  vatPayerChecked: false,
  inn: '123456789',
  contactPerson: 'Person',
  phone: '+998901234567',
  email: 'a@b.co',
};

describe('requisitesSettingsHelpers', () => {
  it('buildRequisitesPreviewText returns empty string for null', () => {
    expect(buildRequisitesPreviewText(null)).toBe('');
  });

  it('buildRequisitesPreviewText includes key fields', () => {
    const t = buildRequisitesPreviewText(base);
    expect(t).toContain('Юр. название: Company');
    expect(t).toContain('Телефон: +998901234567');
  });

  it('buildRequisitesShareMessage adds header', () => {
    const msg = buildRequisitesShareMessage(base);
    expect(msg.startsWith('Реквизиты')).toBe(true);
    expect(msg).toContain('Юр. адрес: Address');
  });

  it('applyLocationToForm sets region immutably', () => {
    const next = applyLocationToForm(base, 'NewRegion');
    expect(next.region).toBe('NewRegion');
    expect(base.region).toBe('OldRegion');
  });

  it('computeSaveDisabled matches canSubmit/isSaving', () => {
    expect(computeSaveDisabled({ canSubmit: true, isSaving: false })).toBe(false);
    expect(computeSaveDisabled({ canSubmit: false, isSaving: false })).toBe(true);
    expect(computeSaveDisabled({ canSubmit: true, isSaving: true })).toBe(true);
  });
});

