import type { ListingWizardCategorySegment, ListingWizardCategoryNode } from '@/features/listing-wizard';

export const DEFAULT_TEST_ID_PREFIX = 'category-tree-search-modal';
// 
export function prefixKey(prefix: ListingWizardCategorySegment[]): string {
  return prefix.map((p) => p.id).join('/');
}
export function pathKey(path: ListingWizardCategorySegment[]): string {
  return path.map((p) => p.id).join('/');
}
export function matchesLocalQuery(
  node: ListingWizardCategoryNode,
  path: ListingWizardCategorySegment[],
  normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const title = (node.title || node.id).toLowerCase();
  if (title.includes(normalizedQuery)) return true;
  const joined = path
    .map((p) => (p.title || p.id).toLowerCase())
    .join(' ');
  return joined.includes(normalizedQuery);
}
