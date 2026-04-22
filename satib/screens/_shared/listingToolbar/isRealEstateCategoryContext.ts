type IsRealEstateCategoryContextInput = {
  categoryId?: string | null;
  labels?: Array<string | null | undefined>;
};

function normalize(value: string | null | undefined): string {
  return String(value ?? '').trim().toLowerCase();
}

export function isRealEstateCategoryContext(input: IsRealEstateCategoryContextInput): boolean {
  const categoryId = normalize(input.categoryId);
  if (categoryId.includes('real-estate') || categoryId.includes('real_estate') || categoryId.includes('realestate')) {
    return true;
  }

  const labels = (input.labels ?? []).map(normalize).filter(Boolean);
  return labels.some((label) => label.includes('недвиж') || label.includes('real estate') || label.includes('property'));
}
