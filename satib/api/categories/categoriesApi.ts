import { createPublicAxiosClient } from '@/api/http/axiosClient';

type CategoriesApiDeps = {
  baseUrl?: string | null;
};

type CategoryTreeNodeDto = {
  id: string;
  slug?: string | null;
  title?: string | null;
  photo_url?: string | null;
  showOnMap?: boolean;
  requiresGeo?: boolean;
  hasVideo?: boolean;
  ads_count?: number;
  children?: CategoryTreeNodeDto[];
  breadcrumbs?: Array<{ id: string; slug?: string | null; title?: string | null }>;
  hasChildren?: boolean;
  rootType?: string | null;
  color?: string | null;
};

type CategoriesTreeResponseDto = {
  market: string;
  version: number;
  locale: string;
  root: CategoryTreeNodeDto;
};

type CategoryCardDto = {
  id: string;
  slug: string;
  title: string;
  path: string;
  children: Array<{ id: string; slug: string; title: string }>;
  breadcrumbs: Array<{ id: string; slug: string; title: string }>;
};

export type GetCategoriesTreeParams = {
  market: string;
  locale: string;
  version?: string;
};

export type GetCategoryByIdParams = {
  id: string;
  market: string;
  locale: string;
  version?: number;
};

function normalizeCategoryTreeNode(input: unknown): CategoryTreeNodeDto {
  if (!input || typeof input !== 'object') {
    return { id: 'root', slug: null, title: null, children: [] };
  }
  const x = input as any;
  const children = Array.isArray(x.children) ? x.children.map(normalizeCategoryTreeNode) : [];
  const breadcrumbs = Array.isArray(x.breadcrumbs)
    ? x.breadcrumbs
        .filter((b: any) => b && typeof b === 'object')
        .map((b: any) => ({
          id: typeof b.id === 'string' ? b.id : '',
          slug: typeof b.slug === 'string' ? b.slug : null,
          title: typeof b.title === 'string' ? b.title : null,
        }))
        .filter((b: any) => Boolean(b.id))
    : [];
  return {
    id: typeof x.id === 'string' ? x.id : 'root',
    slug: typeof x.slug === 'string' ? x.slug : null,
    title: typeof x.title === 'string' ? x.title : null,
    photo_url: typeof x.photo_url === 'string' ? x.photo_url : x.photo_url === null ? null : undefined,
    showOnMap: typeof x.showOnMap === 'boolean' ? x.showOnMap : undefined,
    requiresGeo: typeof x.requiresGeo === 'boolean' ? x.requiresGeo : undefined,
    hasVideo: typeof x.hasVideo === 'boolean' ? x.hasVideo : undefined,
    ads_count: typeof x.ads_count === 'number' ? x.ads_count : undefined,
    children,
    breadcrumbs: breadcrumbs.length > 0 ? breadcrumbs : undefined,
    hasChildren: typeof x.hasChildren === 'boolean' ? x.hasChildren : undefined,
    rootType: typeof x.rootType === 'string' ? x.rootType : x.rootType === null ? null : undefined,
    color: typeof x.color === 'string' ? x.color : x.color === null ? null : undefined,
  };
}

function normalizeCategoriesTreeResponse(input: unknown): CategoriesTreeResponseDto {
  if (!input || typeof input !== 'object') {
    return { market: 'UZ', version: 0, locale: 'ru', root: normalizeCategoryTreeNode(null) };
  }
  const x = input as any;
  const rawTreeRoot = x.tree?.root ?? x.root ?? null;
  return {
    market: typeof x.market === 'string' ? x.market : 'UZ',
    version: typeof x.version === 'number' ? x.version : 0,
    locale: typeof x.locale === 'string' ? x.locale : 'ru',
    root: normalizeCategoryTreeNode(rawTreeRoot),
  };
}

function normalizeCategoryCardResponse(id: string, input: unknown): CategoryCardDto {
  if (!input || typeof input !== 'object') {
    return { id, slug: '', title: '', path: '', children: [], breadcrumbs: [] };
  }
  const x = input as any;
  /** Бэк часто отдаёт `CategoryCardResponseDto` с вложенным `category`. */
  const inner = x.category && typeof x.category === 'object' ? x.category : x;
  const normalizeLeaf = (leaf: any) => ({
    id: typeof leaf?.id === 'string' ? leaf.id : '',
    slug: typeof leaf?.slug === 'string' ? leaf.slug : '',
    title: typeof leaf?.title === 'string' ? leaf.title : '',
  });
  return {
    id: typeof inner.id === 'string' ? inner.id : id,
    slug: typeof inner.slug === 'string' ? inner.slug : '',
    title: typeof inner.title === 'string' ? inner.title : '',
    path: typeof inner.path === 'string' ? inner.path : '',
    children: Array.isArray(inner.children) ? inner.children.map(normalizeLeaf) : [],
    breadcrumbs: Array.isArray(inner.breadcrumbs) ? inner.breadcrumbs.map(normalizeLeaf) : [],
  };
}

export function createCategoriesApi(deps: CategoriesApiDeps = {}) {
  const http = createPublicAxiosClient({ baseUrl: deps.baseUrl });

  async function getCategoriesTree(params: GetCategoriesTreeParams): Promise<CategoriesTreeResponseDto> {
    const resp = await http.get('/categories/tree', {
      params: { market: params.market, locale: params.locale, version: params.version },
    });
    return normalizeCategoriesTreeResponse(resp.data);
  }

  async function getCategoryById(params: GetCategoryByIdParams): Promise<CategoryCardDto> {
    const resp = await http.get(`/categories/${params.id}`, {
      params: { market: params.market, locale: params.locale, version: params.version },
    });
    return normalizeCategoryCardResponse(params.id, resp.data);
  }

  return {
    getCategoriesTree,
    getCategoryById,
  };
}

export const categoriesApi = createCategoriesApi();

export type { CategoriesTreeResponseDto, CategoryTreeNodeDto, CategoryCardDto };
