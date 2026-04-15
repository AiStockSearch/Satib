import type { HomeCategory } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export const SUBCATEGORIES_GRID_COLS = 1;
export const SUBCATEGORIES_GRID_ROWS = 2;
export const SUBCATEGORIES_ITEMS_PER_PAGE = SUBCATEGORIES_GRID_COLS * SUBCATEGORIES_GRID_ROWS;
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
  arr.sort((a,b)=>a.label.localeCompare(b.label))
  const firstSlice=arr.slice(0,Math.round(arr.length/2))
  const tailSlice=arr.slice(Math.round(arr.length/2))

  return firstSlice.reduce((old:HomeCategory[][],item:HomeCategory,index:number)=>{
      let newArr=[]
      newArr.push(item)
      tailSlice[index] && newArr.push(tailSlice[index])
      return [...old,newArr]
  },[])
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

function getKeywordCardBg(label: string): string | null {
  const normalized = label.trim().toLowerCase();
  if (!normalized) return null;

  if (
    normalized.includes('электрон') ||
    normalized.includes('техник') ||
    normalized.includes('гаджет') ||
    normalized.includes('digital')
  ) {
    return 'rgb(234,241,255)';
  }
  if (
    normalized.includes('услуг') ||
    normalized.includes('service') ||
    normalized.includes('сервис')
  ) {
    return 'rgb(233,247,238)';
  }
  if (
    normalized.includes('транспорт') ||
    normalized.includes('авто') ||
    normalized.includes('машин') ||
    normalized.includes('car')
  ) {
    return 'rgb(255,240,230)';
  }
  if (
    normalized.includes('недвиж') ||
    normalized.includes('дом') ||
    normalized.includes('квартир') ||
    normalized.includes('estate')
  ) {
    return 'rgb(240,232,255)';
  }

  return null;
}

export function getCardBg(id: string, label?: string | null) {
  const keywordBg = getKeywordCardBg(label ?? '');
  if (keywordBg) return keywordBg;

  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * 17) % cardBgPoolRgb.length;
  return cardBgPoolRgb[hash] ?? cardBgPoolRgb[0];
}
