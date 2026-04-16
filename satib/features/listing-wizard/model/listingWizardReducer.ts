/**
 * Чистая функция переходов: `ListingWizardAction` → новое `ListingWizardState`.
 * Содержит всю бизнес-логику изменения черновика (категория, медиа, цена, шаг пейджера).
 */
import type { ListingWizardAction } from './listingWizardActions';
import {
  clampStepIndex,
  createInitialListingWizardState,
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
      return createInitialListingWizardState(action.market);

    case 'WIZARD_HYDRATE': {
      const { stepIndex: si, payload } = action;
      return {
        stepIndex: si !== undefined ? clampStepIndex(si) : state.stepIndex,
        draft: { ...state.draft, ...payload },
      };
    }

    case 'DRAFT_SET_TITLE':
      return { ...state, draft: { ...state.draft, title: action.title } };

    case 'DRAFT_SET_CATEGORY_PATH': {
      const path = action.path;
      const categoryId = path[0]?.id ?? null;
      const leafId = path.length > 0 ? path[path.length - 1]?.id ?? null : null;
      const subcategoryId = path.length > 1 ? leafId : null;
      return {
        ...state,
        draft: {
          ...state.draft,
          categoryPath: [...path],
          categoryId,
          subcategoryId,
          categoryIdTrail: null,
          categoryBreadcrumbLabel: null,
          characteristics: {},
        },
      };
    }

    case 'DRAFT_SET_CATEGORY':
      return {
        ...state,
        draft: {
          ...state.draft,
          categoryId: action.categoryId,
          categoryPath: action.categoryId === state.draft.categoryId ? state.draft.categoryPath : [],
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

    case 'DRAFT_ADD_MEDIA_ITEMS': {
      const items = action.items;
      const nextMediaById = { ...state.draft.mediaById };
      const nextPhotoIds = [...state.draft.photoIds];
      const nextVideoIds = [...state.draft.videoIds];

      for (const it of items) {
        nextMediaById[it.id] = it;
        if (it.kind === 'photo') nextPhotoIds.push(it.id);
        if (it.kind === 'video') nextVideoIds.push(it.id);
      }

      return {
        ...state,
        draft: { ...state.draft, mediaById: nextMediaById, photoIds: nextPhotoIds, videoIds: nextVideoIds },
      };
    }

    case 'DRAFT_ADD_MEDIA_ITEM': {
      const it = action.item;
      const nextMediaById = { ...state.draft.mediaById, [it.id]: it };
      if (it.kind === 'photo') {
        return { ...state, draft: { ...state.draft, mediaById: nextMediaById, photoIds: [...state.draft.photoIds, it.id] } };
      }
      return { ...state, draft: { ...state.draft, mediaById: nextMediaById, videoIds: [...state.draft.videoIds, it.id] } };
    }

    case 'DRAFT_REMOVE_PHOTO_ID': {
      const id = action.id;
      const nextPhotoIds = state.draft.photoIds.filter((x) => x !== id);
      const nextMediaById = { ...state.draft.mediaById };
      delete nextMediaById[id];
      return { ...state, draft: { ...state.draft, photoIds: nextPhotoIds, mediaById: nextMediaById } };
    }

    case 'DRAFT_REMOVE_VIDEO_ID': {
      const id = action.id;
      const nextVideoIds = state.draft.videoIds.filter((x) => x !== id);
      const nextMediaById = { ...state.draft.mediaById };
      delete nextMediaById[id];
      return { ...state, draft: { ...state.draft, videoIds: nextVideoIds, mediaById: nextMediaById } };
    }

    case 'DRAFT_SET_PHOTO_IDS': {
      const ids = action.ids.filter((id) => state.draft.mediaById[id]?.kind === 'photo');
      return { ...state, draft: { ...state.draft, photoIds: [...ids] } };
    }

    case 'DRAFT_SET_DESCRIPTION':
      return { ...state, draft: { ...state.draft, description: action.description } };

    case 'DRAFT_SET_PRICE_AMOUNT':
      return { ...state, draft: { ...state.draft, priceAmount: action.priceAmount } };

    case 'DRAFT_SET_PRICE_CURRENCY':
      return { ...state, draft: { ...state.draft, priceCurrency: action.priceCurrency } };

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

    case 'DRAFT_SET_CONTACT_TYPE':
      return { ...state, draft: { ...state.draft, contacts: { ...state.draft.contacts, type: action.contactType } } };

    case 'DRAFT_SET_CONTACT_NAME':
      return { ...state, draft: { ...state.draft, contacts: { ...state.draft.contacts, name: action.name } } };

    case 'DRAFT_SET_CONTACT_EMAIL':
      return { ...state, draft: { ...state.draft, contacts: { ...state.draft.contacts, email: action.email } } };

    case 'DRAFT_SET_CONTACT_REALTY_HELP':
      return { ...state, draft: { ...state.draft, contacts: { ...state.draft.contacts, realtyHelpEnabled: action.enabled } } };

    case 'DRAFT_SET_CONTACT_PHONE_COUNTRY':
      return {
        ...state,
        draft: {
          ...state.draft,
          contacts: { ...state.draft.contacts, phone: { ...state.draft.contacts.phone, countryId: action.countryId } },
        },
      };

    case 'DRAFT_SET_CONTACT_PHONE_DIGITS':
      return {
        ...state,
        draft: {
          ...state.draft,
          contacts: { ...state.draft.contacts, phone: { ...state.draft.contacts.phone, nationalDigits: action.nationalDigits } },
        },
      };
  }
}

export {
  createInitialListingWizardState,
  initialListingWizardDraft,
  initialListingWizardState,
  LISTING_WIZARD_STEP_COUNT,
};
