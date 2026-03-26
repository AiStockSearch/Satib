import type { RequisitesFormVm } from '@/api/users';

export function buildRequisitesPreviewText(lastSaved: RequisitesFormVm | null): string {
  if (!lastSaved) return '';
  const r = lastSaved;
  const lines: string[] = [
    `Юр. название: ${r.companyName}`,
    `Юр. адрес: ${r.legalAddress}`,
    `Индекс: ${r.index}`,
    `Местоположение: ${r.region}`,
    `ЕГРЮЛ: ${r.egghul}`,
    `Плательщик НДС: ${r.vatPayerChecked ? 'Да' : 'Нет'}`,
    `ИНН: ${r.inn}`,
    `Контактное лицо: ${r.contactPerson}`,
    `Телефон: ${r.phone}`,
    `Email: ${r.email}`,
  ];
  return lines.join('\n');
}

export function buildRequisitesShareMessage(lastSaved: RequisitesFormVm | null): string {
  const preview = buildRequisitesPreviewText(lastSaved);
  if (!preview) return '';
  return ['Реквизиты', '', preview].join('\n');
}

export function applyLocationToForm(prev: RequisitesFormVm, region: string): RequisitesFormVm {
  return { ...prev, region };
}

export function computeSaveDisabled(args: {
  isSaving: boolean;
  canSubmit: boolean;
}): boolean {
  return !args.canSubmit || args.isSaving;
}

