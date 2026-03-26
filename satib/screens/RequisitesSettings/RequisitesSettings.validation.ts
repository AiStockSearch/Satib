import { z } from 'zod';

import type { RequisitesFormVm } from '@/api/users';

export type RequisitesSettingsValidationErrorKey =
  | 'required_companyName'
  | 'too_long_companyName'
  | 'required_legalAddress'
  | 'too_long_legalAddress'
  | 'required_index'
  | 'invalid_index'
  | 'required_region'
  | 'too_long_region'
  | 'required_egghul'
  | 'invalid_egghul'
  | 'required_inn'
  | 'invalid_inn'
  | 'required_contactPerson'
  | 'too_long_contactPerson'
  | 'required_phone'
  | 'invalid_phone'
  | 'required_email'
  | 'invalid_email';

export type RequisitesSettingsValidationErrors = Partial<
  Record<keyof RequisitesFormVm, RequisitesSettingsValidationErrorKey>
>;

function digitsOnly(input: string) {
  return input.replace(/\D/g, '');
}

function isValidEmailOrEmpty(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return z.string().email().safeParse(trimmed).success;
}

function isValidIndexOrEmpty(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const d = digitsOnly(trimmed);
  return d.length === 6;
}

function isValidInnOrEmpty(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const d = digitsOnly(trimmed);
  // СНГ/РФ/КЗ/УЗ в проекте: встречаются длины 9-12. Держим мягкую валидацию.
  return d.length >= 9 && d.length <= 12;
}

function isValidEgghulOrEmpty(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  // ЕГРЮЛ/ОГРН часто 13-15 цифр; оставим мягко: только цифры, 10-15.
  const d = digitsOnly(trimmed);
  return d.length >= 10 && d.length <= 15;
}

function isValidPhoneOrEmpty(phone: string) {
  const trimmed = phone.trim();
  if (!trimmed) return true;

  // Поддерживаем то, что формируем в connected: `${dialCode}${digits}`
  if (!trimmed.startsWith('+')) return false;
  const allDigits = digitsOnly(trimmed);
  if (!allDigits) return false;

  // Простые правила по dialCode, которые уже есть в PhoneCountries:
  // +998 -> 12 цифр всего (998 + 9)
  // +7   -> 11 цифр всего (7 + 10)
  if (trimmed.startsWith('+998')) return allDigits.length === 12;
  if (trimmed.startsWith('+7')) return allDigits.length === 11;

  // Для прочих стран (если появятся) — минимальная проверка.
  return allDigits.length >= 10 && allDigits.length <= 15;
}

export const requisitesSettingsSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(1, 'required_companyName')
    .max(120, 'too_long_companyName'),

  legalAddress: z
    .string()
    .trim()
    .min(1, 'required_legalAddress')
    .max(200, 'too_long_legalAddress'),

  index: z
    .string()
    .trim()
    .min(1, 'required_index')
    .refine(isValidIndexOrEmpty, 'invalid_index'),

  region: z.string().trim().min(1, 'required_region').max(120, 'too_long_region'),

  egghul: z
    .string()
    .trim()
    .min(1, 'required_egghul')
    .refine(isValidEgghulOrEmpty, 'invalid_egghul'),

  vatPayerChecked: z.boolean(),

  inn: z
    .string()
    .trim()
    .min(1, 'required_inn')
    .refine(isValidInnOrEmpty, 'invalid_inn'),

  contactPerson: z
    .string()
    .trim()
    .min(1, 'required_contactPerson')
    .max(120, 'too_long_contactPerson'),

  phone: z.string().trim().min(1, 'required_phone').refine(isValidPhoneOrEmpty, 'invalid_phone'),

  email: z.string().trim().min(1, 'required_email').refine(isValidEmailOrEmpty, 'invalid_email'),
});

/**
 * Вынесенная валидация формы реквизитов.
 * Сейчас не подключена к UI (ошибки под полями добавим отдельным шагом).
 */
export function validateRequisitesSettingsForm(values: RequisitesFormVm): {
  ok: boolean;
  errors: RequisitesSettingsValidationErrors;
} {
  const parsed = requisitesSettingsSchema.safeParse(values);
  if (parsed.success) return { ok: true, errors: {} };

  const errors: RequisitesSettingsValidationErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof RequisitesFormVm | undefined;
    if (!key) continue;
    const msg = issue.message as RequisitesSettingsValidationErrorKey;
    if (!errors[key]) errors[key] = msg;
  }
  return { ok: false, errors };
}

