/**
 * Пример тяжёлых ответов для главной (категории + лента + recommended).
 * Вызывается из `axiosClient` при EXPO_PUBLIC_SATIB_HTTP_MOCK_HUB=1.
 *
 * Добавляйте правила здесь или в отдельном файле через `mockResponseHub.register`.
 */
import { mockResponseHub } from './mockResponseHubSingleton';
import type { MockMatchContext } from './types';

/** Сколько объявлений в одной «странице» ленты при моке. */
const ADS_PAGE_SIZE = 48;
/** Сколько топ-уровневых категорий в дереве. */
const TREE_TOP_LEVEL = 48;

let satibHomeStressRegistered = false;

/** suffix: полный сегмент пути, напр. `/serverApi/categories/tree` или суффикс после префикса API. */
function endsPath(ctx: MockMatchContext, suffix: string): boolean {
  const p = ctx.pathname;
  return p === suffix || p.endsWith(suffix);
}

function oneAd(i: number) {
  return {
    id: `hub-stress-ad-${i}`,
    title: `Mock объявление ${i}`,
    price: 100000 + i,
    currency: 'UZS',
    status: 'ACTIVE',
    paidStatus: [],
    address: 'Ташкент',
    addressRaw: 'Ташкент',
    city_name: 'Ташкент',
    photos: [
      {
        id: `ph-${i}`,
        position: 0,
        url: 'https://picsum.photos/seed/satib-hub/400/300',
      },
    ],
    previewUrl: 'https://picsum.photos/seed/satib-hub-p/400/300',
    isUrgent: i % 5 === 0,
    isHighlighted: i % 7 === 0,
  };
}

function stressCategoriesTree(market: string, locale: string) {
  const children = Array.from({ length: TREE_TOP_LEVEL }, (_, i) => ({
    id: `hub-stress-cat-${i}`,
    slug: `stress-slug-${i}`,
    title: `Стресс-категория ${i}`,
    children: [] as unknown[],
    hasChildren: false,
  }));
  return {
    market,
    version: 1,
    locale,
    root: {
      id: 'root',
      slug: 'root',
      title: 'Корень',
      children,
      hasChildren: true,
    },
  };
}

function stressCategoryCard(id: string) {
  return {
    id,
    slug: `slug-${id}`,
    title: `Карточка ${id}`,
    path: `/${id}`,
    children: [],
    breadcrumbs: [{ id: 'root', slug: 'root', title: 'Каталог' }],
  };
}

export function registerSatibHomeStressFixtures(): void {
  if (satibHomeStressRegistered) return;
  satibHomeStressRegistered = true;

  mockResponseHub.register({
    id: 'satib.categories.tree.stress',
    latencyMs: 0,
    match: (ctx) => ctx.method === 'GET' && endsPath(ctx, '/serverApi/categories/tree'),
    resolve: (ctx) => {
      const p = ctx.config.params as { market?: string; locale?: string } | undefined;
      return stressCategoriesTree(p?.market ?? 'UZ', p?.locale ?? 'ru');
    },
  });

  mockResponseHub.register({
    id: 'satib.categories.byId.stress',
    latencyMs: 0,
    match: (ctx) => {
      if (ctx.method !== 'GET') return false;
      const p = ctx.pathname;
      if (p.includes('/categories/tree')) return false;
      return /\/serverApi\/categories\/[^/]+\/?$/.test(p);
    },
    resolve: (ctx) => {
      const m = ctx.pathname.match(/\/serverApi\/categories\/([^/]+)\/?$/);
      const id = m?.[1] ?? 'unknown';
      return stressCategoryCard(id);
    },
  });

  mockResponseHub.register({
    id: 'satib.ads.recommended.stress',
    latencyMs: 0,
    match: (ctx) => ctx.method === 'GET' && endsPath(ctx, '/serverApi/ads/recommended'),
    resolve: () => ({
      data: Array.from({ length: ADS_PAGE_SIZE }, (_, i) => oneAd(1000 + i)),
      page: 1,
      perPage: ADS_PAGE_SIZE,
      total: ADS_PAGE_SIZE * 3,
    }),
  });

  mockResponseHub.register({
    id: 'satib.ads.list.stress',
    latencyMs: 0,
    match: (ctx) => {
      if (ctx.method !== 'GET') return false;
      if (!endsPath(ctx, '/serverApi/ads')) return false;
      if (ctx.pathname.includes('/ads/my')) return false;
      if (ctx.pathname.includes('/ads/recommended')) return false;
      if (/\/serverApi\/ads\/[^/]+/.test(ctx.pathname)) return false;
      return true;
    },
    resolve: (ctx) => {
      const params = ctx.config.params as { cursor?: string } | undefined;
      const page = params?.cursor === 'mock-cursor-1' ? 1 : 0;
      const base = page * ADS_PAGE_SIZE;
      return {
        data: Array.from({ length: ADS_PAGE_SIZE }, (_, i) => oneAd(base + i)),
        nextCursor: page === 0 ? 'mock-cursor-1' : null,
        hasMore: page === 0,
      };
    },
  });
}
