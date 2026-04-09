import type { PagerDotSlot } from './PushNotificationPromptModal.types';

/** Всегда три визуальных слота (точки не размножаются при 15+ элементах). */
export const PAGER_DOT_SLOT_COUNT: 3 = 3;

function range(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i < end; i += 1) out.push(i);
  return out;
}

/**
 * Какой из трёх слотов соответствует текущему индексу (0-based) при длине очереди `total`.
 */
export function activeDotSlot(activeIndex: number, total: number): PagerDotSlot {
  if (total <= 1) return 1;
  if (total === 2) return activeIndex === 0 ? 0 : 2;
  if (total === 3) return activeIndex as PagerDotSlot;
  const r = activeIndex / (total - 1);
  if (r <= 1 / 3) return 0;
  if (r <= 2 / 3) return 1;
  return 2;
}

/**
 * Индексы элементов очереди, попадающие в слот точки (для «все в сегменте просмотрены»).
 */
export function segmentIndicesForSlot(slot: PagerDotSlot, total: number): number[] {
  if (total <= 0) return [];
  if (total === 1) return slot === 1 ? [0] : [];
  if (total === 2) {
    if (slot === 0) return [0];
    if (slot === 2) return [1];
    return [];
  }
  if (total === 3) {
    return slot === 0 ? [0] : slot === 1 ? [1] : [2];
  }
  const b0End = Math.ceil(total / 3);
  const b1End = Math.ceil((2 * total) / 3);
  if (slot === 0) return range(0, b0End);
  if (slot === 1) return range(b0End, b1End);
  return range(b1End, total);
}

export function slotFullyPreviewSeen(
  slot: PagerDotSlot,
  total: number,
  itemIds: readonly string[],
  previewSeenIds: Readonly<Record<string, true>>
): boolean {
  const idxs = segmentIndicesForSlot(slot, total);
  if (idxs.length === 0) return false;
  return idxs.every((i) => {
    const id = itemIds[i];
    return id !== undefined && Boolean(previewSeenIds[id]);
  });
}

