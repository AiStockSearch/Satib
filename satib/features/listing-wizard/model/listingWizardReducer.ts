import type { ListingWizardAction } from './listingWizardActions';
import {
  clampStepIndex,
  initialListingWizardDraft,
  initialListingWizardState,
  LISTING_WIZARD_STEP_COUNT,
  type ListingWizardState,
} from './listingWizardState';

export function listingWizardReducer(state: ListingWizardState, action: ListingWizardAction): ListingWizardState {
  switch (action.type) {
    case 'WIZARD_GO_STEP':
      return { ...state, stepIndex: clampStepIndex(action.index) };

    case 'WIZARD_NEXT': {
      const next = clampStepIndex(state.stepIndex + 1);
      return { ...state, stepIndex: next };
    }

    case 'WIZARD_BACK': {
      const prev = clampStepIndex(state.stepIndex - 1);
      return { ...state, stepIndex: prev };
    }

    case 'WIZARD_RESET':
      return { ...initialListingWizardState };

    case 'WIZARD_HYDRATE': {
      const { stepIndex: si, payload } = action;
      return {
        stepIndex: si !== undefined ? clampStepIndex(si) : state.stepIndex,
        draft: { ...state.draft, ...payload },
      };
    }

    case 'DRAFT_SET_TITLE':
      return { ...state, draft: { ...state.draft, title: action.title } };

    case 'DRAFT_SET_CATEGORY':
      return {
        ...state,
        draft: {
          ...state.draft,
          categoryId: action.categoryId,
          subcategoryId: action.categoryId === state.draft.categoryId ? state.draft.subcategoryId : null,
          characteristics: action.categoryId === state.draft.categoryId ? state.draft.characteristics : {},
        },
      };

    case 'DRAFT_SET_SUBCATEGORY':
      return { ...state, draft: { ...state.draft, subcategoryId: action.subcategoryId } };

    case 'DRAFT_SET_LOCATION':
      return {
        ...state,
        draft: {
          ...state.draft,
          location: { ...state.draft.location, ...action.location },
        },
      };

    case 'DRAFT_SET_CHARACTERISTIC': {
      const characteristics = { ...state.draft.characteristics, [action.key]: action.value };
      return { ...state, draft: { ...state.draft, characteristics } };
    }

    case 'DRAFT_CLEAR_CHARACTERISTICS':
      return { ...state, draft: { ...state.draft, characteristics: {} } };

    case 'DRAFT_ADD_PHOTO':
      return {
        ...state,
        draft: { ...state.draft, photoUris: [...state.draft.photoUris, action.uri] },
      };

    case 'DRAFT_REMOVE_PHOTO': {
      const next = state.draft.photoUris.filter((_, i) => i !== action.index);
      return { ...state, draft: { ...state.draft, photoUris: next } };
    }

    case 'DRAFT_SET_PHOTOS':
      return { ...state, draft: { ...state.draft, photoUris: [...action.uris] } };

    case 'DRAFT_SET_DESCRIPTION':
      return { ...state, draft: { ...state.draft, description: action.description } };

    case 'DRAFT_SET_PRICE_AMOUNT':
      return { ...state, draft: { ...state.draft, priceAmount: action.priceAmount } };

    case 'DRAFT_SET_OPTION':
      return {
        ...state,
        draft: {
          ...state.draft,
          options: { ...state.draft.options, [action.key]: action.value },
        },
      };

    case 'DRAFT_SET_CONTACT_PHONE':
      return { ...state, draft: { ...state.draft, contactPhone: action.contactPhone } };
  }
}

export { initialListingWizardDraft, initialListingWizardState, LISTING_WIZARD_STEP_COUNT };
