import type { RequisitesFormVm, UpsertUserRequisitesDto, UserRequisitesResponseDto } from './users.types';

export function requisitesResponseToFormVm(row: UserRequisitesResponseDto): RequisitesFormVm {
  return {
    companyName: row.companyName ?? '',
    legalAddress: row.legalAddress ?? '',
    index: row.postalCode ?? '',
    region: row.region ?? '',
    egghul: row.ogrn ?? '',
    vatPayerChecked: Boolean(row.vatPayer),
    inn: row.inn ?? '',
    contactPerson: row.contactPerson ?? '',
    phone: row.phone ?? '',
    email: row.email ?? '',
  };
}

export function formVmToUpsertRequisitesPayload(vm: RequisitesFormVm): UpsertUserRequisitesDto {
  return {
    companyName: vm.companyName,
    legalAddress: vm.legalAddress,
    postalCode: vm.index,
    region: vm.region,
    ogrn: vm.egghul,
    vatPayer: vm.vatPayerChecked,
    inn: vm.inn,
    contactPerson: vm.contactPerson,
    phone: vm.phone,
    email: vm.email,
  };
}
