import type { ListingWizardDraft, ListingWizardLocation, ListingWizardStepIndex } from './listingWizardState';

export type ListingWizardAction =
  /** Любое целое; редьюсер приводит через clampStepIndex (удобно для FlatList / scroll). */
  | { type: 'WIZARD_GO_STEP'; index: number }
  | { type: 'WIZARD_NEXT' }
  | { type: 'WIZARD_BACK' }
  | { type: 'WIZARD_RESET' }
  | { type: 'WIZARD_HYDRATE'; payload: Partial<ListingWizardDraft>; stepIndex?: ListingWizardStepIndex }
  | { type: 'DRAFT_SET_TITLE'; title: string }
  | { type: 'DRAFT_SET_CATEGORY'; categoryId: string | null }
  | { type: 'DRAFT_SET_SUBCATEGORY'; subcategoryId: string | null }
  | { type: 'DRAFT_SET_LOCATION'; location: Partial<ListingWizardLocation> }
  | { type: 'DRAFT_SET_CHARACTERISTIC'; key: string; value: string }
  | { type: 'DRAFT_CLEAR_CHARACTERISTICS' }
  | { type: 'DRAFT_ADD_PHOTO'; uri: string }
  | { type: 'DRAFT_REMOVE_PHOTO'; index: number }
  | { type: 'DRAFT_SET_PHOTOS'; uris: string[] }
  | { type: 'DRAFT_SET_DESCRIPTION'; description: string }
  | { type: 'DRAFT_SET_PRICE_AMOUNT'; priceAmount: string }
  | { type: 'DRAFT_SET_OPTION'; key: keyof ListingWizardDraft['options']; value: boolean }
  | { type: 'DRAFT_SET_CONTACT_PHONE'; contactPhone: string };
