import type { MediaRule } from '../types';

const VIDEO_ALLOWED_CATEGORY_KEYS = new Set([
  'auto',
  'real-estate',
  'realestate',
  'avto',
  'nedvizhimost',
  'авто',
  'недвижимость',
]);

function normalizeCategorySlug(value: string | null): string | null {
  if (value == null) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  return normalized.length > 0 ? normalized : null;
}

function collectCategoryKeys(context: Parameters<MediaRule>[1]): string[] {
  const fromContext = [
    context.categorySlug ?? null,
    context.categoryId ?? null,
    ...(context.categoryPathIds ?? []),
    ...(context.categoryPathTitles ?? []),
  ];

  const normalized = fromContext
    .map((value) => normalizeCategorySlug(value))
    .filter((value): value is string => value != null)
    .flatMap((value) => [value, value.replaceAll('_', '-'), value.replaceAll('-', ''), value.replaceAll(' ', '-')]);

  return Array.from(new Set(normalized));
}

export const categoryVideoRule: MediaRule = (policy, context) => {
  const isVideoAllowed = collectCategoryKeys(context).some((key) => VIDEO_ALLOWED_CATEGORY_KEYS.has(key));

  return {
    ...policy,
    capabilities: {
      ...policy.capabilities,
      video: {
        enabled: isVideoAllowed,
      },
    },
  };
};
