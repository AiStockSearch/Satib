import { vs } from '@/utils/scale';

/** Минимальная высота ячейки сетки офферов (2 колонки); совпадает с `loadingMinHeight` блока рекомендаций. */
export const HOME_OFFER_CARD_GRID_MIN_HEIGHT = vs(245);

/**
 * Средняя высота одной ячейки для FlashList (вертикальная сетка `numColumns={2}`).
 * Не обязана совпадать с пиксель-в-пиксель; близкая оценка ускоряет первый кадр.
 */
export const HOME_OFFER_GRID_FLASH_ESTIMATED_ITEM_SIZE = HOME_OFFER_CARD_GRID_MIN_HEIGHT + vs(20);
