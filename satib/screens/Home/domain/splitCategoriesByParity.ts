export type CategoriesByParity<T> = {
  topRow: T[];
  bottomRow: T[];
};

export function splitCategoriesByParity<T>(items: T[]): CategoriesByParity<T> {
  const topRow: T[] = [];
  const bottomRow: T[] = [];

  items.forEach((item, index) => {
    if (index % 2 === 0) {
      topRow.push(item);
      return;
    }
    bottomRow.push(item);
  });

  return { topRow, bottomRow };
}
