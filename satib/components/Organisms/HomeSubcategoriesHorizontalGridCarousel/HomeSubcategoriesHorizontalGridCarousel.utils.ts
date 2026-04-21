import type { HomeCategory } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export const SUBCATEGORIES_GRID_COLS = 1;
export const SUBCATEGORIES_GRID_ROWS = 2;
export const SUBCATEGORIES_ITEMS_PER_PAGE = SUBCATEGORIES_GRID_COLS * SUBCATEGORIES_GRID_ROWS as number
export const SUBCATEGORIES_CARD_HEIGHT = s(96);
// В `HomeSubcategoriesCarouselPage` у каждой строки есть `marginBottom: s(8)` (в т.ч. у последней).
export const SUBCATEGORIES_ROW_MARGIN_BOTTOM = s(8);

// Верхний отступ карусели (был marginTop в view, но нужен для коллапса блока в Home.screen).
export const SUBCATEGORIES_CAROUSEL_TOP_SPACING = vs(10);

// Дополнительный paddingBottom внутри ScrollView.
// В view задан как "2" без scale, сохраняем численное значение.
export const SUBCATEGORIES_CAROUSEL_SCROLL_BOTTOM_PADDING = 2;

// `HomeSubcategoriesCarouselDots`: marginTop + dot height.
// Нужен для корректной фиксированной высоты блока, когда появляется 2+ страниц.
export const SUBCATEGORIES_CAROUSEL_DOTS_HEIGHT = s(4) + s(5);

const SUBCATEGORIES_GRID_DOUBLE_ROWS_HEIGHT =
  SUBCATEGORIES_GRID_ROWS * SUBCATEGORIES_CARD_HEIGHT + SUBCATEGORIES_GRID_ROWS * SUBCATEGORIES_ROW_MARGIN_BOTTOM;
const SUBCATEGORIES_GRID_SINGLE_ROW_HEIGHT = SUBCATEGORIES_CARD_HEIGHT + SUBCATEGORIES_ROW_MARGIN_BOTTOM;

// Высоты для 1/2 "роста" (актуально для сценариев до появления пагинации/точек).
export const SUBCATEGORIES_CAROUSEL_SINGLE_HEIGHT = SUBCATEGORIES_GRID_SINGLE_ROW_HEIGHT + SUBCATEGORIES_CAROUSEL_SCROLL_BOTTOM_PADDING;
export const SUBCATEGORIES_CAROUSEL_MIN_HEIGHT = SUBCATEGORIES_GRID_DOUBLE_ROWS_HEIGHT + SUBCATEGORIES_CAROUSEL_SCROLL_BOTTOM_PADDING;

export function chunk(arr: HomeCategory[]): HomeCategory[][] {
  const firstSlice = arr.slice(0, Math.round(arr.length / 2));
  const tailSlice = arr.slice(Math.round(arr.length / 2));

  return firstSlice.reduce((old: HomeCategory[][], item: HomeCategory, index: number) => {
    const newArr = [];
    newArr.push(item);
    tailSlice[index] && newArr.push(tailSlice[index]);
    return [...old, newArr];
  }, []);
}

export function splitPageIntoRows(page: HomeCategory[]): [HomeCategory[], HomeCategory[]] {
  const row0 = page.slice(0, SUBCATEGORIES_GRID_COLS);
  const row1 = page.slice(SUBCATEGORIES_GRID_COLS, SUBCATEGORIES_GRID_COLS * SUBCATEGORIES_GRID_ROWS);
  return [row0, row1];
}

const cardBgPoolRgb = [
  'rgb(233,247,238)',
  'rgb(234,241,255)',
  'rgb(255,240,230)',
  'rgb(233,243,248)',
  'rgb(240,232,255)',
  'rgb(253,239,243)',
];

const categoryPaletteByLabel: Record<string, string> = {
  'недвижимость': '#EEFAE1',
  'электроника': '#ECFAF2',
  'для дома и дачи': '#ECFAF2',
  'мебель': '#F9F2E8',
  'хобби и отдых': '#F9F2E8',
  'строительство': '#F4F4FE',
  'бизнес и оборудование': '#ECFAF2',
  'животные': '#FFFBE3',
  'транспорт': '#EFF4FF',
  'страхование и кредитование': '#FFF7E4',
  'работа': '#E8F6FF',
  'личные вещи': '#E8F6FF',
  'услуги': '#FFF4F4',
};

function normalizeCategoryLabel(label: string): string {
  return label.trim().toLowerCase().replace(/ё/g, 'е');
}


export function getCardBg(id: string, label?: string | null) {
  const normalizedLabel = normalizeCategoryLabel(label ?? '');
  const categoryPaletteColor = categoryPaletteByLabel[normalizedLabel];
  if (categoryPaletteColor) return categoryPaletteColor;

  return '#F5f5f5';
}
