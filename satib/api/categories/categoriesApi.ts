import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';

type CategoriesApiDeps = {
  baseUrl?: string | null;
};

type CategoryTreeNodeDto = {
  id: string;
  slug?: string | null;
  title?: string | null;
  children?: CategoryTreeNodeDto[];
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
  return {
    id: typeof x.id === 'string' ? x.id : 'root',
    slug: typeof x.slug === 'string' ? x.slug : null,
    title: typeof x.title === 'string' ? x.title : null,
    children,
  };
}

function normalizeCategoriesTreeResponse(input: unknown): CategoriesTreeResponseDto {
  if (!input || typeof input !== 'object') {
    return { market: 'UZ', version: 0, locale: 'ru', root: normalizeCategoryTreeNode(null) };
  }
  const x = input as any;
  return {
    market: typeof x.market === 'string' ? x.market : 'UZ',
    version: typeof x.version === 'number' ? x.version : 0,
    locale: typeof x.locale === 'string' ? x.locale : 'ru',
    root: normalizeCategoryTreeNode(x.root),
  };
}

function normalizeCategoryCardResponse(id: string, input: unknown): CategoryCardDto {
  if (!input || typeof input !== 'object') {
    return { id, slug: '', title: '', path: '', children: [], breadcrumbs: [] };
  }
  const x = input as any;
  const normalizeLeaf = (leaf: any) => ({
    id: typeof leaf?.id === 'string' ? leaf.id : '',
    slug: typeof leaf?.slug === 'string' ? leaf.slug : '',
    title: typeof leaf?.title === 'string' ? leaf.title : '',
  });
  return {
    id: typeof x.id === 'string' ? x.id : id,
    slug: typeof x.slug === 'string' ? x.slug : '',
    title: typeof x.title === 'string' ? x.title : '',
    path: typeof x.path === 'string' ? x.path : '',
    children: Array.isArray(x.children) ? x.children.map(normalizeLeaf) : [],
    breadcrumbs: Array.isArray(x.breadcrumbs) ? x.breadcrumbs.map(normalizeLeaf) : [],
  };
}

export function createCategoriesApi(deps: CategoriesApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });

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
