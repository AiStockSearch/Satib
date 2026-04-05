import type { RequisitesFormVm } from '@/api/users';

const sampleDraft: RequisitesFormVm = {
  companyName: 'A',
  legalAddress: 'B',
  index: '100000',
  region: 'Tashkent',
  egghul: 'E',
  vatPayerChecked: false,
  inn: '123456789',
  contactPerson: 'C',
  phone: '+998901234567',
  email: 'a@b.c',
};

describe('requisitesSettingsStorage', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.resetModules();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debounces draft saves (flush writes last value once)', () => {
    let mod!: typeof import('./requisitesSettingsStorage');
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      mod = require('./requisitesSettingsStorage');
    });

    mod.clearRequisitesSettingsDraft();

    mod.saveRequisitesSettingsDraft({ ...sampleDraft, companyName: 'A1' });
    mod.saveRequisitesSettingsDraft({ ...sampleDraft, companyName: 'A2' });
    mod.saveRequisitesSettingsDraft({ ...sampleDraft, companyName: 'A3' });

    expect(mod.loadRequisitesSettingsDraft()).toBeNull();

    jest.advanceTimersByTime(350);
    expect(mod.loadRequisitesSettingsDraft()?.companyName).toBe('A3');
  });

  it('flushRequisitesSettingsDraft writes immediately', () => {
    let mod!: typeof import('./requisitesSettingsStorage');
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      mod = require('./requisitesSettingsStorage');
    });

    mod.clearRequisitesSettingsDraft();

    mod.saveRequisitesSettingsDraft({ ...sampleDraft, companyName: 'X' });
    mod.flushRequisitesSettingsDraft();

    expect(mod.loadRequisitesSettingsDraft()?.companyName).toBe('X');
  });
});

