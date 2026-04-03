/**
 * Продавец может отвечать на отзывы в списке, если загруженные отзывы относятся к нему
 * (режим «мои отзывы» или просмотр своей витрины по sellerId).
 */
export function canSellerReplyToReviewsList(meId: string | undefined | null, effectiveSellerId: string): boolean {
  const m = (meId ?? '').trim();
  const s = effectiveSellerId.trim();
  return m.length > 0 && s.length > 0 && m === s;
}
