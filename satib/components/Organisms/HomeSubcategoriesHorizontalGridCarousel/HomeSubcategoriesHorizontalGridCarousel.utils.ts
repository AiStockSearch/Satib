import type { HomeCategory } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';

export const SUBCATEGORIES_GRID_COLS = 3;
export const SUBCATEGORIES_GRID_ROWS = 2;
export const SUBCATEGORIES_ITEMS_PER_PAGE = SUBCATEGORIES_GRID_COLS * SUBCATEGORIES_GRID_ROWS;
export const SUBCATEGORIES_CARD_WIDTH = s(133);
export const SUBCATEGORIES_CARD_HEIGHT= s(96)

export function chunk<T>(arr: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < arr.length; i += size) pages.push(arr.slice(i, i + size));
  return pages;
}

/** Две строки: четные индексы страницы -> первый ряд, нечетные -> второй. */
export function splitPageIntoRows(page: HomeCategory[]): [HomeCategory[], HomeCategory[]] {
  const even = page.filter((_, index) => index % 2 === 0);
  const odd = page.filter((_, index) => index % 2 !== 0);
  return [even, odd];
}

const cardBgPoolRgb = [
  'rgb(233,247,238)',
  'rgb(234,241,255)',
  'rgb(255,240,230)',
  'rgb(233,243,248)',
  'rgb(240,232,255)',
  'rgb(253,239,243)',
];

export function getCardBg(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * 17) % cardBgPoolRgb.length;
  return cardBgPoolRgb[hash] ?? cardBgPoolRgb[0];
}
