/**
 * Фича: мастер размещения объявления (7 шагов).
 * UI и навигация подключаются отдельно; здесь — модель + контекст.
 */
export type { ListingWizardAction } from './model/listingWizardActions';
export { ListingWizardProvider, useListingWizard } from './model/ListingWizardContext';
export type { ListingWizardContextValue } from './model/ListingWizardContext';
export {
  initialListingWizardDraft,
  initialListingWizardState,
  listingWizardReducer,
  LISTING_WIZARD_STEP_COUNT,
} from './model/listingWizardReducer';
export type {
  ListingWizardDraft,
  ListingWizardLocation,
  ListingWizardState,
  ListingWizardStepIndex,
} from './model/listingWizardState';
