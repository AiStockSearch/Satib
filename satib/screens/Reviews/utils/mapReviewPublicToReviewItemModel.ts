import type { ReviewPublicDto } from '@/api/reviews';

import type { ReviewItemModel, ReviewsDistributionItem } from '../Reviews.types';

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/** Короткая дата для списка отзывов (как в макетах: дд.мм.гггг). */
export function formatReviewListDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function formatReviewerDisplayName(
  user: { name: string | null; surname: string | null } | null | undefined,
  anonymousFallback: string
): string {
  if (!user) return anonymousFallback;
  const n = (user.name ?? '').trim();
  const s = (user.surname ?? '').trim();
  if (n && s) return `${n} ${s.charAt(0)}.`;
  if (n) return n;
  if (s) return s;
  return anonymousFallback;
}

export function mapReviewPublicToReviewItemModel(dto: ReviewPublicDto, anonymousFallback: string): ReviewItemModel {
  const authorName = formatReviewerDisplayName(dto.userBlockShort?.user ?? null, anonymousFallback);
  const productText = (dto.adBlockShort?.title ?? '').trim() || '—';
  const text = (dto.comment ?? '').trim() || '—';
  const reply =
    dto.reply && dto.reply.seller
      ? {
          authorName: (dto.reply.seller.name ?? '').trim() || anonymousFallback,
          dateText: formatReviewListDate(dto.reply.createdAt),
          text: dto.reply.text,
        }
      : undefined;

  return {
    id: dto.id,
    authorName,
    dateText: formatReviewListDate(dto.createdAt),
    productText,
    rating: Math.min(5, Math.max(1, Math.round(Number(dto.rating)))),
    text,
    reply,
    listKind: 'incoming',
  };
}

/** Список «мои оценки продавцам»: в шапке карточки — «Вы», не имя из userBlock. */
export function mapBuyerWrittenReviewToItemModel(
  dto: ReviewPublicDto,
  anonymousFallback: string,
  youLabel: string
): ReviewItemModel {
  const base = mapReviewPublicToReviewItemModel(dto, anonymousFallback);
  return {
    ...base,
    authorName: youLabel,
    listKind: 'outgoing',
  };
}

/** Доли по звёздам в процентах по текущей выборке (до `limit` от бэка). */
export function computeRatingDistributionFromReviews(items: { rating: number }[]): ReviewsDistributionItem[] {
  const total = items.length;
  if (total === 0) {
    return [
      { stars: 5, percent: 0 },
      { stars: 4, percent: 0 },
      { stars: 3, percent: 0 },
      { stars: 2, percent: 0 },
      { stars: 1, percent: 0 },
    ];
  }
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const it of items) {
    const r = Math.min(5, Math.max(1, Math.round(Number(it.rating))));
    counts[r] += 1;
  }
  return ([5, 4, 3, 2, 1] as const).map((stars) => ({
    stars,
    percent: Math.round((counts[stars] / total) * 100),
  }));
}

export function formatAverageRatingFromReviews(items: { rating: number }[]): string {
  if (items.length === 0) return '—';
  const sum = items.reduce((a, b) => a + Number(b.rating), 0);
  return (sum / items.length).toFixed(1);
}

/** Строка среднего рейтинга из профиля (`users/me`), одна цифра после запятой. */
export function formatAverageRatingFromProfile(raw: string | null | undefined): string | null {
  if (raw == null || String(raw).trim() === '') return null;
  const n = Number(String(raw).replace(',', '.'));
  if (Number.isNaN(n)) return null;
  return n.toFixed(1);
}
