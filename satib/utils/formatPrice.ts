const DEFAULT_LOCALE = 'ru-RU';

/** Индекс конца числового префикса (для строк вида `5 500 000 000 UZS`). */
function extractNumericPrefixEndIndex(t: string): number {
  if (!t) return 0;
  let i = 0;
  if (t[0] === '-') i = 1;
  let sawDigit = false;
  while (i < t.length) {
    const c = t[i];
    if (/\d/.test(c)) {
      sawDigit = true;
      i++;
      continue;
    }
    if (!sawDigit) return i;
    if (/[\s\u00a0\u202f]/.test(c)) {
      i++;
      continue;
    }
    if ((c === ',' || c === '.') && /\d/.test(t[i + 1] ?? '')) {
      i++;
      continue;
    }
    break;
  }
  return i;
}

export function splitPriceTextParts(raw: string): { compactNumber: string; rest: string } {
  const t = raw.trim();
  if (!t) return { compactNumber: '', rest: '' };
  const end = extractNumericPrefixEndIndex(t);
  const numberRaw = t.slice(0, end).trim();
  const rest = t.slice(end).trim();
  return {
    compactNumber: numberRaw.replace(/[\s\u00a0\u202f]/g, ''),
    rest,
  };
}

function parseCompactNumber(compact: string): number | null {
  if (!compact || compact === '-') return null;
  if (/^\d+,\d+$/.test(compact)) {
    const n = Number(compact.replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }
  const n = Number(compact.replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

/** Парсит ведущую числовую часть строки цены (включая `число UZS` в одной строке). */
export function parsePriceString(raw: string): number | null {
  const { compactNumber } = splitPriceTextParts((raw ?? '').trim());
  return parseCompactNumber(compactNumber);
}

/**
 * Форматирует числовую сумму для UI: группы тысяч (пробел) и ровно два знака после точки (например `278 878.00`).
 */
export function formatPriceAmount(value: number | null | undefined): string {
  if (value == null || typeof value !== 'number' || Number.isNaN(value)) return '';
  const formatted = new Intl.NumberFormat(DEFAULT_LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  // ru-RU даёт `278 878,00` — для единообразия с продуктом показываем десятичную часть через точку
  return formatted.replace(/,(\d{2})$/, '.$1');
}

/** Целые суммы в карточках объявлений: группы разрядов, без копеек. */
export function formatPriceIntegerAmount(value: number | null | undefined): string {
  if (value == null || typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) return '';
  return new Intl.NumberFormat(DEFAULT_LOCALE, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export type FormatPriceDisplayInput = {
  /** Строка суммы с бэка или уже отформатированная; пробелы в числе допустимы */
  priceText: string;
  currencyCode?: string;
};

/**
 * Склеивает отображаемую строку цены: «сумма валюта».
 * Если `priceText` удаётся распарсить в число — применяется `formatPriceAmount`.
 * Валюта после числа в той же строке (`5500000000 UZS`) подхватывается, если `currencyCode` не задан.
 */
export function formatPriceDisplay(input: FormatPriceDisplayInput): string {
  const raw = (input.priceText ?? '').trim();
  const currencyInput = (input.currencyCode ?? '').trim();
  const { compactNumber, rest } = splitPriceTextParts(raw);
  const parsed = parseCompactNumber(compactNumber);
  const currency = currencyInput.length > 0 ? currencyInput : rest.trim();
  const amount = parsed != null ? formatPriceAmount(parsed) : raw;

  if (!amount && !currency) return '';
  if (!amount) return currency;
  if (!currency) return amount;
  return `${amount} ${currency}`;
}

/**
 * Строка цены для карточки объявления: группы тысяч (пробел), валюта/суффикс сохраняются.
 * Не числовые значения (`—`, «договорная») возвращаются как есть.
 */
export function formatListingPriceText(raw: string): string {
  const t = (raw ?? '').trim();
  if (!t) return '';
  const { compactNumber, rest } = splitPriceTextParts(t);
  if (!compactNumber) return t;
  const n = parseCompactNumber(compactNumber);
  if (n === null) return t;
  const hasFraction = /[.,]\d/.test(compactNumber);
  const amount = hasFraction ? formatPriceAmount(n) : formatPriceIntegerAmount(n);
  const currency = rest.trim();
  if (!currency) return amount;
  return `${amount} ${currency}`;
}
