export type MenuSubcategoryPressAction =
  | { type: 'drill-down' }
  | { type: 'direct-home'; categoryId: string; title: string };

type ResolveMenuSubcategoryPressInput = {
  id?: string | null;
  title?: string | null;
  children?: unknown;
};

export function resolveMenuSubcategoryPress(
  input: ResolveMenuSubcategoryPressInput,
): MenuSubcategoryPressAction {
  if (Array.isArray(input.children) && input.children.length > 0) {
    return { type: 'drill-down' };
  }

  const categoryId = input.id?.trim() ?? '';
  const title = input.title?.trim() ?? '';

  if (categoryId.length === 0) {
    return { type: 'drill-down' };
  }

  return {
    type: 'direct-home',
    categoryId,
    title,
  };
}
