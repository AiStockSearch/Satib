/**
 * Дискриминированное объединение всех событий, меняющих `ListingWizardState`.
 * UI и хуки шлют только эти экшены; редьюсер — единственное место мутации черновика.
 */
import type {
  ListingWizardCategorySegment,
  ListingWizardCharacteristicValue,
  ListingWizardContactType,
  ListingWizardDraft,
  ListingWizardLocation,
  LocalMediaItemId,
  ListingWizardStepIndex,
} from './listingWizardState';
import type { LocalMediaItem } from './localMediaItem';

export type ListingWizardAction =
  /** Любое целое; редьюсер приводит через clampStepIndex (удобно для FlatList / scroll). */
  | { type: 'WIZARD_GO_STEP'; index: number }
  | { type: 'WIZARD_NEXT' }
  | { type: 'WIZARD_BACK' }
  | { type: 'WIZARD_RESET'; market?: string | null }
  | { type: 'WIZARD_HYDRATE'; payload: Partial<ListingWizardDraft>; stepIndex?: ListingWizardStepIndex }
  | { type: 'DRAFT_SET_TITLE'; title: string }
  | { type: 'DRAFT_SET_CATEGORY_PATH'; path: ListingWizardCategorySegment[] }
  | { type: 'DRAFT_SET_CATEGORY'; categoryId: string | null }
  | { type: 'DRAFT_SET_SUBCATEGORY'; subcategoryId: string | null }
  | { type: 'DRAFT_SET_LOCATION'; location: Partial<ListingWizardLocation> }
  | { type: 'DRAFT_SET_CHARACTERISTIC'; key: string; value: ListingWizardCharacteristicValue }
  | { type: 'DRAFT_CLEAR_CHARACTERISTICS' }
  | { type: 'DRAFT_ADD_MEDIA_ITEMS'; items: LocalMediaItem[] }
  | { type: 'DRAFT_ADD_MEDIA_ITEM'; item: LocalMediaItem }
  | { type: 'DRAFT_REMOVE_PHOTO_ID'; id: LocalMediaItemId }
  | { type: 'DRAFT_REMOVE_VIDEO_ID'; id: LocalMediaItemId }
  | { type: 'DRAFT_SET_PHOTO_IDS'; ids: LocalMediaItemId[] }
  | { type: 'DRAFT_SET_DESCRIPTION'; description: string }
  | { type: 'DRAFT_SET_PRICE_AMOUNT'; priceAmount: string }
  | { type: 'DRAFT_SET_PRICE_CURRENCY'; priceCurrency: ListingWizardDraft['priceCurrency'] }
  | { type: 'DRAFT_SET_OPTION'; key: keyof ListingWizardDraft['options']; value: boolean }
  | { type: 'DRAFT_SET_CONTACT_PHONE'; contactPhone: string }
  | { type: 'DRAFT_SET_CONTACT_TYPE'; contactType: ListingWizardContactType }
  | { type: 'DRAFT_SET_CONTACT_NAME'; name: string }
  | { type: 'DRAFT_SET_CONTACT_EMAIL'; email: string }
  | { type: 'DRAFT_SET_CONTACT_REALTY_HELP'; enabled: boolean }
  | { type: 'DRAFT_SET_CONTACT_PHONE_COUNTRY'; countryId: ListingWizardDraft['contacts']['phone']['countryId'] }
  | { type: 'DRAFT_SET_CONTACT_PHONE_DIGITS'; nationalDigits: string };
