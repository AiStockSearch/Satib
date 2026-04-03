import type { AdListItemDto } from '@/api/ads';

import type { HomeCategory, HomeSectionItem } from '../Home.types';
import { safeText } from './homeText';

export type CategoryTreeNode = {
  id: string;
  slug?: string | null;
  title?: string | null;
  photo_url?: string | null;
  color?: string | null;
  children?: CategoryTreeNode[];
};

export function mapAdToOfferItem(ad: AdListItemDto, fallbackTitle: string): HomeSectionItem {
  return {
    id: String(ad.id ?? ''),
    title: safeText(ad.title) || fallbackTitle,
    subtitle: safeText(ad.addressRaw) || safeText(ad.address) || safeText(ad.city_name) || '',
    priceText: ad.price != null ? String(ad.price) : '',
  };
}

export function resolveCategoryImageUrl(node: CategoryTreeNode): string | null {
  const url = safeText(node.photo_url);
  return url.length > 0 ? url : null;
}

export function resolveCategoryTileColor(node: CategoryTreeNode): string | undefined {
  const color = safeText(node.color);
  return color.length > 0 ? color : undefined;
}

export function flattenTopLevelCategories(root: CategoryTreeNode): CategoryTreeNode[] {
  if (Array.isArray(root.children) && root.children.length > 0) {
    return root.children;
  }
  return [];
}

export function resolveCategoryLabel(category: CategoryTreeNode, fallbackIndex: number, backendTitle?: string | null): string {
  const resolved = safeText(backendTitle) || safeText(category.title) || safeText(category.slug);
  return resolved || `Категория ${fallbackIndex + 1}`;
}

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

