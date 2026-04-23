/**
 * @module @/features/listing-wizard
 *
 * **Назначение:** доменный слой **мастера создания объявления** (экранный флоу — `CreateListing`):
 * единый черновик объявления, индекс шага (0…6) и чистые правила валидации/навигации.
 *
 * **Зачем отдельная папка:** граница фичи (Clean Architecture). UI и навигация живут в
 * `screens/CreateListing` и компонентах; здесь — только состояние (`useReducer`), типы
 * `ListingWizardDraft`, диспетчеризация `ListingWizardAction` и доменные функции без React.
 * Так проще тестировать и переиспользовать (например дерево категорий в `CategoryFilters`).
 *
 * **Слои внутри:**
 * - `model/` — редьюсер, контекст `ListingWizardProvider`, черновик и медиа-id
 * - `domain/` — валидаторы шагов, `listingWizardCanGoToStep`, обход дерева категорий
 * - `data/` — контракты адресного поиска и мок-порт до интеграции с бэкендом/геокодером
 *
 * **Импорт снаружи:** только из этого файла (`import { … } from '@/features/listing-wizard'`).
 * Внутренние пути `…/model/…`, `…/data/…` — для кода внутри фичи и тестов рядом с модулем.
 */
export {
  LISTING_WIZARD_DESCRIPTION_MAX_LEN,
  LISTING_WIZARD_DESCRIPTION_MIN_LEN,
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
} from './constants';
export type {
  AddressComponentKind,
  AddressSearchPort,
  AddressSearchSuggestion,
  ReverseGeocodeResult,
} from './data/addressSearchTypes';
export { createMockAddressSearchPort } from './data/mockAddressSearchPort';
export {
  createAddressSearchPortWithFallback,
  createGeoBackendAddressSearchPort,
  createYandexAddressSearchPort,
} from './data/yandexAddressSearchPort';
export {
  categoryPathEndsAtLeaf,
  collectNodesInSubtree,
  findPathByTitleTrail,
  findPathToCategoryId,
  getCategoryOptionsForPrefix,
  getChildNodes,
  mapCategoryTreeDtoToWizardNode,
  nodeIsLeaf,
  pathSegmentsFromCategoryIds,
  splitCategoryBreadcrumbLabel,
  walkToNodeByPrefix,
} from './domain/category-tree';
export type { CategoryNodeWithPath, ListingWizardCategoryNode } from './domain/category-tree';
export {
  buildOrderedDedupedAddressParts,
  composeListingAddressLabel,
} from './domain/address-format/composeListingAddressLabel';
export { isListingWizardStep0Valid, type ListingWizardStep0ValidOpts } from './domain/step0-validation';
export { isListingWizardStep1Valid } from './domain/step1-validation';
export { isListingWizardStep2Valid } from './domain/step2-validation';
export { isListingWizardStep3Valid } from './domain/step3-validation';
export { isListingWizardStep4Valid } from './domain/step4-validation';
export { isListingWizardStep5Valid } from './domain/step5-validation';
export { isListingWizardStep6Valid } from './domain/step6-validation';
export {
  listingWizardCanGoToStep,
  type ListingWizardGoToStepDecision,
  type ListingWizardGoToStepBlockReason,
  type ListingWizardStep2Gate,
} from './domain/go-to-step';
export type { ListingWizardAction } from './model/listingWizardActions';
export { ListingWizardProvider, useListingWizard } from './model/ListingWizardContext';
export type { ListingWizardContextValue } from './model/ListingWizardContext';
export { createLocalMediaItem, makeLocalMediaItemId } from './model/localMediaItem';
export type { LocalMediaItem } from './model/localMediaItem';
export {
  createInitialListingWizardState,
  initialListingWizardDraft,
  initialListingWizardState,
  listingWizardReducer,
  LISTING_WIZARD_STEP_COUNT,
} from './model/listingWizardReducer';
export { defaultListingWizardCurrencyForMarket } from './model/listingWizardState';
export { hasListingWizardDraftProgress } from './model/listingWizardState';
export type {
  ListingWizardCategorySegment,
  ListingWizardCharacteristicValue,
  ListingWizardContactType,
  ListingWizardContactsDraft,
  ListingWizardDraft,
  ListingWizardMarket,
  ListingWizardLocation,
  ListingWizardManualAddressForm,
  ListingWizardMediaKind,
  ListingWizardMediaMeta,
  LocalMediaItemId,
  ListingWizardState,
  ListingWizardStepIndex,
} from './model/listingWizardState';
