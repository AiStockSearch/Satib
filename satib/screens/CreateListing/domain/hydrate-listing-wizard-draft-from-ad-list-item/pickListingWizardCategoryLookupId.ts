import type { AdListItemDto } from '@/api/ads';

/**
 * Id узла для `findPathToCategoryId`: предпочитаем явный лист (`subcategoryId`), иначе `categoryId`.
 * Часть ответов `/ads/my` кладёт в `category_id` только родителя, а лист — в `subcategory_id` / вложенный `category.id`.
 */
export function pickListingWizardCategoryLookupId(dto: AdListItemDto): string | null {
  const trail = Array.isArray(dto.categoryIdTrail) ? dto.categoryIdTrail.map((x) => String(x ?? '').trim()).filter(Boolean) : [];
  if (trail.length > 0) return trail[trail.length - 1] ?? null;
  const sub = typeof dto.subcategoryId === 'string' ? dto.subcategoryId.trim() : '';
  if (sub) return sub;
  const cat = typeof dto.categoryId === 'string' ? dto.categoryId.trim() : '';
  return cat || null;
}
