import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';

import type { ListingMetaModel } from '@/components/Organisms/ListingDetailsContent';

function isSameDate(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  );
}

function isEnLocale(i18n: I18n): boolean {
  const loc = i18n.locale ?? '';
  return loc === 'en' || loc.startsWith('en');
}

/** Russian plural: one / few / many (21, 22, …). */
function pickRuPlural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n) % 100;
  const n1 = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (n1 > 1 && n1 < 5) return few;
  if (n1 === 1) return one;
  return many;
}

function viewsLabel(count: number, i18n: I18n): string {
  const c = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  if (isEnLocale(i18n)) {
    return c === 1 ? i18n._(t`view`) : i18n._(t`views`);
  }
  return pickRuPlural(c, i18n._(t`просмотр`), i18n._(t`просмотра`), i18n._(t`просмотров`));
}

function daysLabel(count: number, i18n: I18n): string {
  const c = Math.abs(Math.floor(Number.isFinite(count) ? count : 0));
  if (isEnLocale(i18n)) {
    return c === 1 ? i18n._(t`day`) : i18n._(t`days`);
  }
  return pickRuPlural(c, i18n._(t`день`), i18n._(t`дня`), i18n._(t`дней`));
}

function formatViewsPart(views: number, i18n: I18n): string {
  const safeViews = Math.max(0, Math.floor(Number.isFinite(views) ? views : 0));
  const locale = isEnLocale(i18n) ? 'en-US' : 'ru-RU';
  const formatted = new Intl.NumberFormat(locale).format(safeViews);
  return `${formatted} ${viewsLabel(safeViews, i18n)}`;
}

function formatPublishedAtPart(publishedAtIso: string, i18n: I18n, nowDate: Date): string {
  const publishedAt = new Date(publishedAtIso);
  if (Number.isNaN(publishedAt.getTime())) {
    return i18n._(t`дата не указана`);
  }

  const locale = isEnLocale(i18n) ? 'en-US' : 'ru-RU';
  const formatterTime = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });
  const timeStr = formatterTime.format(publishedAt);

  if (isSameDate(publishedAt, nowDate)) {
    return i18n._(t`сегодня в {time}`, { time: timeStr });
  }

  const yesterdayDate = new Date(nowDate);
  yesterdayDate.setDate(nowDate.getDate() - 1);
  if (isSameDate(publishedAt, yesterdayDate)) {
    return i18n._(t`вчера в {time}`, { time: timeStr });
  }

  const diffDays = Math.floor(
    (new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime() -
      new Date(publishedAt.getFullYear(), publishedAt.getMonth(), publishedAt.getDate()).getTime()) /
      86_400_000
  );

  if (diffDays >= 2 && diffDays <= 7) {
    const unit = daysLabel(diffDays, i18n);
    return i18n._(t`{count} {unit} назад`, { count: diffDays, unit });
  }

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(publishedAt);
}

/**
 * Локализованная строка мета объявления (номер • дата • просмотры) для блока «Спросите у продавца».
 *
 * Example:
 * ```ts
 * const line = formatListingMetaLine(
 *   { listingNumber: '123', publishedAt: '2026-04-08T10:00:00.000Z', views: 21 },
 *   i18n
 * );
 * ```
 */
export function formatListingMetaLine(input: ListingMetaModel, i18n: I18n, nowDate: Date = new Date()): string {
  const num = input.listingNumber.trim();
  const numPart = num.length > 0 ? `№ ${num}` : '';
  const timePart = formatPublishedAtPart(input.publishedAt, i18n, nowDate);
  const viewsPart = formatViewsPart(input.views, i18n);
  return [numPart, timePart, viewsPart].filter((p) => p.length > 0).join(' • ');
}
