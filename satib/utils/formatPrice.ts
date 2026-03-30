const DEFAULT_LOCALE = 'ru-RU';

function parsePriceString(raw: string): number | null {
  const t = raw.trim().replace(/[\s\u00a0\u202f]/g, '');
  if (!t) return null;
  // Одна запятая как десятичный разделитель (например 278878,50)
  if (/^\d+,\d+$/.test(t)) {
    const n = Number(t.replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }
  const n = Number(t.replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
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

export type FormatPriceDisplayInput = {
  /** Строка суммы с бэка или уже отформатированная; пробелы в числе допустимы */
  priceText: string;
  currencyCode?: string;
};

/**
 * Склеивает отображаемую строку цены: «сумма валюта».
 * Если `priceText` удаётся распарсить в число — применяется `formatPriceAmount`.
 */
export function formatPriceDisplay(input: FormatPriceDisplayInput): string {
  const raw = (input.priceText ?? '').trim();
  const currency = (input.currencyCode ?? '').trim();
  const parsed = parsePriceString(raw);
  const amount = parsed != null ? formatPriceAmount(parsed) : raw;

  if (!amount && !currency) return '';
  if (!amount) return currency;
  if (!currency) return amount;
  return `${amount} ${currency}`;
}
