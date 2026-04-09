import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { getCategoryByIdPath, getCategoriesTreePath, getCategorySchemaPath } from '@/api/categories/categoriesEndpoints';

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
  children: Array<{
    id: string;
    slug: string;
    title: string;
    photo_url?: string | null;
    color?: string | null;
    hasChildren?: boolean;
  }>;
  breadcrumbs: Array<{ id: string; slug: string; title: string }>;
};

export type CategoryAttrOptionDto = {
  value: string;
  translations: Record<string, string>;
};

type CategoryAttrCommonDto = {
  code: string;
  order?: number;
  title: Record<string, string>;
  is_required?: boolean;
  hidden?: boolean;
  deprecated?: boolean;
};

export type CategoryAttrDto =
  | (CategoryAttrCommonDto & { type: 'select'; options: CategoryAttrOptionDto[] })
  | (CategoryAttrCommonDto & { type: 'multiselect'; options: CategoryAttrOptionDto[] })
  | (CategoryAttrCommonDto & { type: 'text'; min_length?: number; max_length?: number })
  | (CategoryAttrCommonDto & { type: 'integer'; min?: number; max?: number })
  | (CategoryAttrCommonDto & { type: 'decimal'; min?: number; max?: number; precision?: number })
  | (CategoryAttrCommonDto & { type: 'bool' });

export type GetCategorySchemaResponseDto = {
  category_id: string;
  schema: CategoryAttrDto[];
};

export type GetCategoriesTreeParams = {
  market: string;
  locale: string;
  version?: string;
  /**
   * Ограничивает глубину нормализации `children`.
   * `root` имеет глубину 0.
   *
   * Пример: `normalizeDepth=1` значит:
   * - нормализуем `root.children`
   * - но не рекурсивно идём дальше по вложенным `children`
   */
  normalizeDepth?: number;
};

export type GetCategoryByIdParams = {
  id: string;
  market: string;
  locale: string;
  version?: number;
};

export type GetCategorySchemaParams = {
  id: string;
  /** `lang` в query (пример: `ru`, `uz`). */
  lang?: string;
};

function normalizeCategoryTreeNode(input: unknown, depth: number, maxDepth: number): CategoryTreeNodeDto {
  if (!input || typeof input !== 'object') {
    return { id: 'root', slug: null, title: null, children: [] };
  }
  const x = input as any;
  const children =
    depth < maxDepth && Array.isArray(x.children) ? x.children.map((c: unknown) => normalizeCategoryTreeNode(c, depth + 1, maxDepth)) : [];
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

function normalizeCategoriesTreeResponse(input: unknown, maxDepth: number): CategoriesTreeResponseDto {
  if (!input || typeof input !== 'object') {
    return { market: 'UZ', version: 0, locale: 'ru', root: normalizeCategoryTreeNode(null, 0, maxDepth) };
  }
  const x = input as any;
  const rawTreeRoot = x.tree?.root ?? x.root ?? null;
  return {
    market: typeof x.market === 'string' ? x.market : 'UZ',
    version: typeof x.version === 'number' ? x.version : 0,
    locale: typeof x.locale === 'string' ? x.locale : 'ru',
    root: normalizeCategoryTreeNode(rawTreeRoot, 0, maxDepth),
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
    photo_url: typeof leaf?.photo_url === 'string' ? leaf.photo_url : leaf?.photo_url === null ? null : undefined,
    color: typeof leaf?.color === 'string' ? leaf.color : leaf?.color === null ? null : undefined,
    hasChildren: typeof leaf?.hasChildren === 'boolean' ? leaf.hasChildren : undefined,
  });
  // `GET /categories/:id` в serverApi может отдавать детей в `subcategories` вместо `children`.
  const childrenSource = Array.isArray(inner.children)
    ? inner.children
    : Array.isArray(inner.subcategories)
      ? inner.subcategories
      : [];
  return {
    id: typeof inner.id === 'string' ? inner.id : id,
    slug: typeof inner.slug === 'string' ? inner.slug : '',
    title: typeof inner.title === 'string' ? inner.title : '',
    path: typeof inner.path === 'string' ? inner.path : '',
    children: (childrenSource as unknown[]).map(normalizeLeaf),
    breadcrumbs: Array.isArray(inner.breadcrumbs) ? inner.breadcrumbs.map(normalizeLeaf) : [],
  };
}

export function createCategoriesApi(deps: CategoriesApiDeps = {}) {
  // Для категорий требуется Bearer-авторизация, иначе backend может отдавать 401.
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  async function getCategoriesTree(params: GetCategoriesTreeParams): Promise<CategoriesTreeResponseDto> {
    const resp = await http.get(getCategoriesTreePath(), {
      params: { market: params.market, locale: params.locale, version: Number(params.version) },
    });
    const maxDepth = typeof params.normalizeDepth === 'number' ? params.normalizeDepth : Infinity;
    return normalizeCategoriesTreeResponse(resp.data, maxDepth);
  }

  async function getCategoryById(params: GetCategoryByIdParams): Promise<CategoryCardDto> {
    const resp = await http.get(getCategoryByIdPath(params.id), {
      params: { market: params.market, locale: params.locale, version: params.version },
    });
    return normalizeCategoryCardResponse(params.id, resp.data);
  }

  async function getCategorySchema(params: GetCategorySchemaParams): Promise<GetCategorySchemaResponseDto> {
    const resp = await http.get<GetCategorySchemaResponseDto>(getCategorySchemaPath(params.id), {
      params: { lang: params.lang },
    });
    return resp.data;
  }

  return {
    getCategoriesTree,
    getCategoryById,
    getCategorySchema,
  };
}

export const categoriesApi = createCategoriesApi();

export type { CategoriesTreeResponseDto, CategoryTreeNodeDto, CategoryCardDto };
