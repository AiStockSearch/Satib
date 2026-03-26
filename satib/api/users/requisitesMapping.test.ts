import { formVmToUpsertRequisitesPayload, requisitesResponseToFormVm } from './requisitesMapping';

describe('requisitesMapping', () => {
  it('maps egghul to ogrn and index to postalCode', () => {
    const payload = formVmToUpsertRequisitesPayload({
      companyName: 'ACME',
      legalAddress: 'Addr',
      index: '101000',
      region: 'Tashkent',
      egghul: '1234567890123',
      vatPayerChecked: true,
      inn: '7707083893',
      contactPerson: 'Ivan',
      phone: '+998',
      email: 'a@b.c',
    });

    expect(payload.ogrn).toBe('1234567890123');
    expect(payload.postalCode).toBe('101000');
    expect(payload.region).toBe('Tashkent');
    expect(payload.vatPayer).toBe(true);
  });

  it('maps API row to form VM', () => {
    const vm = requisitesResponseToFormVm({
      id: '1',
      userId: 'u',
      companyName: 'ACME',
      legalAddress: 'Addr',
      postalCode: '101000',
      region: 'Reg',
      ogrn: '999',
      vatPayer: false,
      inn: '1',
      contactPerson: 'P',
      phone: '+1',
      email: 'e',
      createdAt: '',
      updatedAt: '',
    });

    expect(vm.index).toBe('101000');
    expect(vm.egghul).toBe('999');
  });
});
