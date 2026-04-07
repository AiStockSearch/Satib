/**
 * Фабрики стабильных id и записей локальных фото/видео до загрузки на сервер.
 * Связывает `expo-image-picker` с полем `draft.mediaById` в редьюсере.
 */
import type { LocalMediaItemId, ListingWizardMediaKind, ListingWizardMediaMeta } from './listingWizardState';

/** Собирает детерминированный id для слота медиа в черновике (assetId приоритетнее uri). */
export function makeLocalMediaItemId(params: { kind: ListingWizardMediaKind; localUri: string; assetId?: string }): LocalMediaItemId {
  // assetId is preferred when available (more stable than uri), but keep uri as fallback to avoid churn
  // until the draft state migrates to id-based storage.
  return `${params.kind}:${params.assetId ?? params.localUri}`;
}

/** Готовая сущность для `DRAFT_ADD_MEDIA_ITEM(S)` в редьюсере. */
export function createLocalMediaItem(params: {
  kind: ListingWizardMediaKind;
  localUri: string;
  meta?: ListingWizardMediaMeta;
}): LocalMediaItem {
  const assetId = params.meta?.assetId;
  return {
    id: makeLocalMediaItemId({ kind: params.kind, localUri: params.localUri, assetId }),
    kind: params.kind,
    localUri: params.localUri,
    meta: params.meta,
  };
}

/** Локальный медиа-объект до появления server-side url. */
export type LocalMediaItem = {
  id: LocalMediaItemId;
  kind: ListingWizardMediaKind;
  localUri: string;
  meta?: ListingWizardMediaMeta;
};

