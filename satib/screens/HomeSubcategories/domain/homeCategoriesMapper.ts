import type { AdListItemDto } from '@/api/ads';

import type { HomeCategory, HomeSectionItem } from '../HomeSubcategories.types';
import { safeText } from './homeText';

export type CategoryTreeNode = {
  id: string;
  slug?: string | null;
  title?: string | null;
  photo_url?: string | null;
  color?: string | null;
  children?: CategoryTreeNode[];
};

/**
 * Maps an ad into a small "offer" item shown inside a category tile.
 *
 * Example:
 * ```ts
 * const offer = mapAdToOfferItem(ad, 'Fallback title');
 * ```
 */
export function mapAdToOfferItem(ad: AdListItemDto, fallbackTitle: string): HomeSectionItem {
  const adRecord = ad as Record<string, unknown>;
  const locationRecord =
    typeof adRecord.location === 'object' && adRecord.location != null && !Array.isArray(adRecord.location)
      ? (adRecord.location as Record<string, unknown>)
      : null;
  const resolvedAddress =
    safeText(ad.address) ||
    safeText((adRecord.address as string | undefined) ?? '') ||
    safeText((locationRecord?.address as string | undefined) ?? '') ||
    safeText(ad.addressRaw) ||
    safeText((adRecord.address_raw as string | undefined) ?? '') ||
    safeText((locationRecord?.address_raw as string | undefined) ?? '');
  return {
    id: String(ad.id ?? ''),
    title: safeText(ad.title) || fallbackTitle,
    subtitle: resolvedAddress || safeText(ad.city_name) || '',
    priceText: ad.price != null ? String(ad.price) : '',
  };
}

/**
 * Extracts a category image URL from a category tree node.
 *
 * Example:
 * ```ts
 * const url = resolveCategoryImageUrl(node);
 * ```
 */
export function resolveCategoryImageUrl(node: CategoryTreeNode): string | null {
  const url = safeText(node.photo_url);
  return url.length > 0 ? url : null;
}

/**
 * Extracts a tile background color from a category tree node (hex/rgb string from backend).
 *
 * Example:
 * ```ts
 * const color = resolveCategoryTileColor(node);
 * ```
 */
export function resolveCategoryTileColor(node: CategoryTreeNode): string | undefined {
  const color = safeText(node.color);
  return color.length > 0 ? color : undefined;
}

/**
 * Returns the list of top-level categories (children of the root).
 *
 * Example:
 * ```ts
 * const top = flattenTopLevelCategories(root);
 * ```
 */
export function flattenTopLevelCategories(root: CategoryTreeNode): CategoryTreeNode[] {
  if (Array.isArray(root.children) && root.children.length > 0) {
    return root.children;
  }
  return [];
}

/**
 * Resolves a stable label for a category tile.
 *
 * Notes:
 * - Prefers `backendTitle`, then `category.title`, then `category.slug`
 * - Uses a predictable fallback when everything is empty
 *
 * Example:
 * ```ts
 * const label = resolveCategoryLabel(node, 0, node.title);
 * ```
 */
export function resolveCategoryLabel(category: CategoryTreeNode, fallbackIndex: number, backendTitle?: string | null): string {
  const resolved = safeText(backendTitle) || safeText(category.title) || safeText(category.slug);
  return resolved || `Категория ${fallbackIndex + 1}`;
}

/**
 * Builds a `HomeCategory` view-model from a category tree node and (optionally) one ad.
 *
 * Example:
 * ```ts
 * const cat = buildHomeCategory({ category, idx: 0, backendTitle: category.title, ad });
 * ```
 */
export function buildHomeCategory(params: {
  category: CategoryTreeNode;
  idx: number;
  backendTitle?: string | null;
  ad?: AdListItemDto;
}): HomeCategory {
  const label = resolveCategoryLabel(params.category, params.idx, params.backendTitle);
  const imageUrl = resolveCategoryImageUrl(params.category);
  const fallbackOffer: HomeSectionItem = {
    id: `cat-offer-${params.category.id}`,
    title: label,
    subtitle: '',
    priceText: '',
  };

  return {
    id: params.category.id,
    label,
    image: imageUrl ? { uri: imageUrl } : undefined,
    tileBackgroundColor: resolveCategoryTileColor(params.category),
    offer: params.ad ? mapAdToOfferItem(params.ad, label) : fallbackOffer,
  };
}

