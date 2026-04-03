export function getCategoriesTreePath(): string {
  return '/categories/tree';
}

export function getCategoryByIdPath(id: string): string {
  return `/categories/${encodeURIComponent(id)}`;
}

