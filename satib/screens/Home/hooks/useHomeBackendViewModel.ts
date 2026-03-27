import { useLingui } from '@lingui/react';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { adsApi } from '@/api/ads';
import type { AdListItemDto } from '@/api/ads';
import { categoriesApi } from '@/api/categories';

import type { HomeCategory, HomeSectionItem, HomeViewModel } from '../Home.types';
import { HomeSectionListMockBuilder } from './HomeSectionListMockBuilder';

const imgAccordionInteriorCloset = require('@/assets/images/home-mock/accordion-01-interior-closet.png');
const imgAccordionPhone = require('@/assets/images/home-mock/accordion-02-phone.png');
const imgAccordionKitchen = require('@/assets/images/home-mock/accordion-03-kitchen.png');
const imgAccordionLifestyle = require('@/assets/images/home-mock/accordion-04-lifestyle.png');
const imgAccordionDeskTech = require('@/assets/images/home-mock/accordion-05-desk-tech.png');

const HOME_MARKET = 'uz';
const HOME_ADS_LIMIT = 50;
const HOME_CATEGORY_LIMIT = 8;
const HOME_FEATURED_LIMIT = 50;
const HOME_RECOMMENDATIONS_LIMIT = 50;
const HOME_ACCORDION_LIMIT = 18;

type CategoryTreeNode = {
  id: string;
  slug?: string | null;
  title?: string | null;
  children?: CategoryTreeNode[];
};

type HomeDataPayload = {
  categories: HomeCategory[];
  featuredItems: HomeSectionItem[];
  recommendationsItems: HomeSectionItem[];
  accordionItems: HomeSectionItem[];
};

function toErrorMessage(error: unknown): string {
  if (!error) return 'unknown_error';
  if (error instanceof Error) return error.message;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}

function debugHome(message: string, payload?: Record<string, unknown>) {
  if (!__DEV__) return;
  if (payload) {
    console.info(`[home.vm] ${message}`, payload);
    return;
  }
  console.info(`[home.vm] ${message}`);
}

function formatPrice(value?: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '';
  return new Intl.NumberFormat('ru-RU').format(value);
}

function resolveAdImage(ad: AdListItemDto): ImageSourcePropType | undefined {
  const photoUrl = Array.isArray(ad.photos) ? ad.photos[0]?.url : undefined;
  const remoteUrl = photoUrl ?? ad.previewUrl ?? undefined;
  return remoteUrl ? { uri: remoteUrl } : undefined;
}

function resolveAdSubtitle(ad: AdListItemDto): string {
  return (
    ad.addressRaw ??
    ad.address ??
    ad.city_name ??
    ad.region_name ??
    ad.region ??
    ''
  );
}

function mapAdToHomeItem(ad: AdListItemDto, idx: number): HomeSectionItem {
  const urgency = ad as AdListItemDto & { isUrgent?: boolean; isHighlighted?: boolean };
  return {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || 'Объявление',
    subtitle: resolveAdSubtitle(ad),
    priceText: formatPrice(ad.price),
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    badge: urgency.isUrgent ? 'Срочно' : urgency.isHighlighted ? 'Топ' : undefined,
  };
}

function pickCategoryTileColor(index: number): string {
  const colors = ['#EEFAE1', '#EFF4FF', '#F4F4FE', '#ECFAF2', '#FFF4E6', '#F0F8FF'];
  return colors[index % colors.length];
}

function pickCategoryImage(slug: string | null | undefined): ImageSourcePropType {
  const normalized = (slug ?? '').toLowerCase();
  if (normalized.includes('real') || normalized.includes('estate') || normalized.includes('nedv')) {
    return imgAccordionInteriorCloset;
  }
  if (normalized.includes('auto') || normalized.includes('transport') || normalized.includes('car')) {
    return imgAccordionPhone;
  }
  if (normalized.includes('build') || normalized.includes('construction')) {
    return imgAccordionKitchen;
  }
  if (normalized.includes('recom')) {
    return imgAccordionDeskTech;
  }
  return imgAccordionLifestyle;
}

function flattenTopLevelCategories(root: CategoryTreeNode): CategoryTreeNode[] {
  if (Array.isArray(root.children) && root.children.length > 0) {
    return root.children;
  }
  return [];
}

async function buildHomeData(locale: string): Promise<HomeDataPayload> {
  debugHome('fetch.start', { locale, market: HOME_MARKET, adsLimit: HOME_ADS_LIMIT });
  const [treeResult, recommendedResult, adsListResult] = await Promise.allSettled([
    categoriesApi.getCategoriesTree({ market: HOME_MARKET, locale }),
    adsApi.getRecommendedAds(),
    adsApi.getAds({ limit: HOME_ADS_LIMIT }),
  ]);

  debugHome('fetch.primary', {
    categoriesTree: treeResult.status,
    recommendedAds: recommendedResult.status,
    adsList: adsListResult.status,
    categoriesTreeError:
      treeResult.status === 'rejected' ? toErrorMessage(treeResult.reason) : undefined,
    recommendedAdsError:
      recommendedResult.status === 'rejected' ? toErrorMessage(recommendedResult.reason) : undefined,
    adsListError:
      adsListResult.status === 'rejected' ? toErrorMessage(adsListResult.reason) : undefined,
  });

  const recommendedItems =
    recommendedResult.status === 'fulfilled'
      ? (recommendedResult.value.data ?? []).slice(0, HOME_FEATURED_LIMIT).map(mapAdToHomeItem)
      : [];
  const allAdsItems =
    adsListResult.status === 'fulfilled'
      ? (adsListResult.value.data ?? []).map(mapAdToHomeItem)
      : [];

  const accordionItems = allAdsItems.slice(0, HOME_ACCORDION_LIMIT);
  const recommendationsItems = allAdsItems.slice(0, HOME_RECOMMENDATIONS_LIMIT);

  const topCategories =
    treeResult.status === 'fulfilled'
      ? flattenTopLevelCategories(treeResult.value.root as CategoryTreeNode).slice(0, HOME_CATEGORY_LIMIT)
      : [];
  const categoryItems = await Promise.all(
    topCategories.map(async (category, idx) => {
      const [categoryCardResult, categoryAdsResult] = await Promise.allSettled([
        categoriesApi.getCategoryById({
          id: category.id,
          market: HOME_MARKET,
          locale,
        }),
        adsApi.getAds({ categoryId: category.id, limit: 1 }),
      ]);
      const ad = categoryAdsResult.status === 'fulfilled' ? categoryAdsResult.value.data[0] : undefined;
      debugHome('fetch.category', {
        categoryId: category.id,
        categorySlug: category.slug ?? null,
        categoryCard: categoryCardResult.status,
        categoryAds: categoryAdsResult.status,
        categoryCardError:
          categoryCardResult.status === 'rejected' ? toErrorMessage(categoryCardResult.reason) : undefined,
        categoryAdsError:
          categoryAdsResult.status === 'rejected' ? toErrorMessage(categoryAdsResult.reason) : undefined,
      });
      const categoryTitle =
        (categoryCardResult.status === 'fulfilled' ? categoryCardResult.value.title?.trim() : '') ||
        category.title?.trim() ||
        category.slug ||
        '';
      const fallbackOffer: HomeSectionItem = {
        id: `cat-offer-${category.id}`,
        title: categoryTitle || 'Категория',
        subtitle: '',
        priceText: '',
      };
      return {
        id: category.id,
        label: categoryTitle || `Категория ${idx + 1}`,
        image: pickCategoryImage(category.slug),
        tileBackgroundColor: pickCategoryTileColor(idx),
        offer: ad ? mapAdToHomeItem(ad, idx) : fallbackOffer,
      } as HomeCategory;
    })
  );

  return {
    categories: categoryItems,
    featuredItems: recommendedItems,
    recommendationsItems,
    accordionItems,
  };
}

function buildFallbackVm(t: (message: string) => string): HomeViewModel {
  const builder = new HomeSectionListMockBuilder(t, {
    realEstate: imgAccordionInteriorCloset,
    transport: imgAccordionPhone,
    building: imgAccordionKitchen,
    recommendation: imgAccordionDeskTech,
    accordionStrip: [
      imgAccordionInteriorCloset,
      imgAccordionPhone,
      imgAccordionKitchen,
      imgAccordionLifestyle,
      imgAccordionDeskTech,
    ],
  });
  return builder.build();
}

export function useHomeBackendViewModel(): HomeViewModel {
  const { i18n } = useLingui();
  const fallbackVm = useMemo(() => buildFallbackVm((message) => i18n._(message)), [i18n]);

  const { data } = useQuery({
    queryKey: ['home', 'vm', i18n.locale],
    queryFn: () => buildHomeData(i18n.locale || 'ru'),
    retry: 1,
  });

  return useMemo<HomeViewModel>(() => {
    if (!data) {
      debugHome('vm.fallback.used', {
        reason: 'no_backend_data',
        fallbackCategories: fallbackVm.categories.length,
        fallbackFeatured: fallbackVm.featuredItems.length,
        fallbackRecommendations: fallbackVm.recommendationsItems.length,
        fallbackAccordion: fallbackVm.accordionItems.length,
      });
      return fallbackVm;
    }
    debugHome('vm.backend.ready', {
      categories: data.categories.length,
      featuredItems: data.featuredItems.length,
      recommendationsItems: data.recommendationsItems.length,
      accordionItems: data.accordionItems.length,
    });
    return {
      ...fallbackVm,
      categories: data.categories.length > 0 ? data.categories : fallbackVm.categories,
      accordionItems: data.accordionItems.length > 0 ? data.accordionItems : fallbackVm.accordionItems,
      featuredItems: data.featuredItems.length > 0 ? data.featuredItems : fallbackVm.featuredItems,
      recommendationsItems:
        data.recommendationsItems.length > 0 ? data.recommendationsItems : fallbackVm.recommendationsItems,
      featuredTitle: i18n._('Для вас'),
      recommendationsTitle: i18n._('Рекомендации для вас'),
      accordionTitle: i18n._('Популярные предложения'),
    };
  }, [data, fallbackVm, i18n]);
}
