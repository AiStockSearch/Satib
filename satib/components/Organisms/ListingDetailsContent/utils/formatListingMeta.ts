type ListingMetaInput = {
  listingNumber: string;
  publishedAt: string;
  views: number;
};

function formatRuPlural(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function formatViews(views: number): string {
  const safeViews = Number.isFinite(views) ? Math.max(0, Math.floor(views)) : 0;
  const label = formatRuPlural(safeViews, 'просмотр', 'просмотра', 'просмотров');
  return `${new Intl.NumberFormat('ru-RU').format(safeViews)} ${label}`;
}

function isSameDate(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatPublishedAt(publishedAtIso: string, nowDate: Date = new Date()): string {
  const publishedAt = new Date(publishedAtIso);
  if (Number.isNaN(publishedAt.getTime())) return 'дата не указана';

  const formatterTime = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (isSameDate(publishedAt, nowDate)) {
    return `сегодня в ${formatterTime.format(publishedAt)}`;
  }

  const yesterdayDate = new Date(nowDate);
  yesterdayDate.setDate(nowDate.getDate() - 1);
  if (isSameDate(publishedAt, yesterdayDate)) {
    return `вчера в ${formatterTime.format(publishedAt)}`;
  }

  const diffDays = Math.floor(
    (new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime() -
      new Date(publishedAt.getFullYear(), publishedAt.getMonth(), publishedAt.getDate()).getTime()) /
      86_400_000
  );

  if (diffDays >= 2 && diffDays <= 7) {
    const dayLabel = formatRuPlural(diffDays, 'день', 'дня', 'дней');
    return `${diffDays} ${dayLabel} назад`;
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(publishedAt);
}

export function formatListingMeta(input: ListingMetaInput, nowDate?: Date): string {
  const num = input.listingNumber.trim();
  const numPart = num.length > 0 ? `№ ${num}` : '';
  const timePart = formatPublishedAt(input.publishedAt, nowDate);
  const viewsPart = formatViews(input.views);
  return [numPart, timePart, viewsPart].filter((p) => p.length > 0).join(' • ');
}
