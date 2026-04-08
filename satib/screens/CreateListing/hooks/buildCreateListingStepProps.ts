import type { ListingWizardAction, ListingWizardDraft, ListingWizardStepIndex } from '@/features/listing-wizard';
import {
  LISTING_WIZARD_DESCRIPTION_MAX_LEN,
  LISTING_WIZARD_DESCRIPTION_MIN_LEN,
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
} from '@/features/listing-wizard';

import type { CreateListingCustomText } from './useCreateListingCustomText';
import type { CreateListingWizardStepProps } from '../CreateListing.types';
import type { ListingWizardCategoryNode } from '@/features/listing-wizard/domain/category-tree/types';
import type { PriceContactsWizardMode } from '../components/PriceContactsWizard/types';
import type { AddressSearchSuggestion, ListingWizardMediaMeta, LocalMediaItemId } from '@/features/listing-wizard';

type RefetchableQuery<TData> = {
  data?: TData;
  isLoading: boolean;
  isError: boolean;
  refetch: () => Promise<unknown>;
};

export type BuildCreateListingStepPropsInput = {
  draft: ListingWizardDraft;
  dispatch: (action: ListingWizardAction) => void;
  copy: CreateListingCustomText;
  settingsLocale: string | null | undefined;

  categoryTreeRoot: ListingWizardCategoryNode | null;
  treeQuery: RefetchableQuery<{ root?: unknown }>;

  schemaQuery: RefetchableQuery<{ schema?: unknown }>;
  schema: unknown;

  step1Vm: {
    searchQuery: string;
    setSearchQuery: (v: string) => void;
    suggestions: AddressSearchSuggestion[];
    searchLoading: boolean;
    onSelectSuggestion: (v: AddressSearchSuggestion) => void;
    onMapPickCoordinate: (latitude: number, longitude: number) => void;
    onMyLocationPress: () => void;
  };

  mediaVm: {
    photoIds: LocalMediaItemId[];
    videoIds: LocalMediaItemId[];
    mediaById: ListingWizardDraft['mediaById'];
    onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
    onRemovePhotoAt: (index: number) => void;
    onReorderPhotos: (ids: LocalMediaItemId[]) => void;
    onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => void;
    onRemoveVideoAt: (index: number) => void;
  };

  step5Mode: PriceContactsWizardMode;
  setStep5Mode: (mode: PriceContactsWizardMode) => void;

  step6Handlers: {
    onChangePhoneDigits: (v: string) => void;
    onChangePhoneCountryId: (next: 'uz' | 'ru' | 'kz') => void;
  };
};

export function buildCreateListingStepProps(input: BuildCreateListingStepPropsInput): CreateListingWizardStepProps {
  const {
    draft,
    dispatch,
    copy,
    settingsLocale,
    categoryTreeRoot,
    treeQuery,
    schemaQuery,
    schema,
    step1Vm,
    mediaVm,
    step5Mode,
    setStep5Mode,
    step6Handlers,
  } = input;

  const step1Copy = copy.step1;
  const step0Copy = copy.step0;
  const step2Copy = copy.step2;

  return {
    step0: {
      title: draft.title,
      onTitleChange: (title: string) => dispatch({ type: 'DRAFT_SET_TITLE', title }),
      categoryPath: draft.categoryPath,
      categoryBreadcrumbLabel: draft.categoryBreadcrumbLabel ?? null,
      categoryTreeRoot,
      treeLoading: treeQuery.isLoading,
      treeError: treeQuery.isError,
      onTreeRetry: () => void treeQuery.refetch(),
      copy: step0Copy,
      titleMaxLen: LISTING_WIZARD_TITLE_MAX_LEN,
      titleMinLen: LISTING_WIZARD_TITLE_MIN_LEN,
    },
    step1: {
      searchQuery: step1Vm.searchQuery,
      onSearchQueryChange: step1Vm.setSearchQuery,
      suggestions: step1Vm.suggestions,
      searchLoading: step1Vm.searchLoading,
      onSelectSuggestion: step1Vm.onSelectSuggestion,
      markerLatitude: draft.location.latitude,
      markerLongitude: draft.location.longitude,
      onMapPickCoordinate: step1Vm.onMapPickCoordinate,
      onMyLocationPress: step1Vm.onMyLocationPress,
      copy: {
        searchPlaceholder: step1Copy.searchPlaceholder,
        searchAccessibilityLabel: step1Copy.searchAccessibilityLabel,
      },
      markerAccessibilityHint: step1Copy.markerHint,
      myLocationAccessibilityLabel: step1Copy.myLocationHint,
    },
    step2: {
      schema: (schema as never) ?? null,
      loading: schemaQuery.isLoading,
      errorText: schemaQuery.isError ? copy.misc.step2GenericErrorText : null,
      characteristics: draft.characteristics,
      onChangeCharacteristic: (key: string, value: unknown) =>
        dispatch({ type: 'DRAFT_SET_CHARACTERISTIC', key, value: value as never }),
      onRetry: () => void schemaQuery.refetch(),
      copy: step2Copy,
    },
    step3: {
      photoIds: mediaVm.photoIds,
      videoIds: mediaVm.videoIds,
      mediaById: mediaVm.mediaById,
      onAddPhotos: mediaVm.onAddPhotos,
      onRemovePhotoAt: mediaVm.onRemovePhotoAt,
      onReorderPhotos: mediaVm.onReorderPhotos,
      onAddVideo: mediaVm.onAddVideo,
      onRemoveVideoAt: mediaVm.onRemoveVideoAt,
      copy: copy.step3,
    },
    step4: {
      description: draft.description,
      minLen: LISTING_WIZARD_DESCRIPTION_MIN_LEN,
      maxLen: LISTING_WIZARD_DESCRIPTION_MAX_LEN,
      onDescriptionChange: (v: string) => dispatch({ type: 'DRAFT_SET_DESCRIPTION', description: v }),
      copy: copy.step4,
    },
    step5: {
      mode: step5Mode,
      priceAmount: draft.priceAmount,
      negotiable: draft.options.negotiable,
      exchangePossible: draft.options.exchangePossible,
      contactPhone: draft.contactPhone,
      onChangeMode: (mode: PriceContactsWizardMode) => {
        setStep5Mode(mode);
        if (mode === 'free') {
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: false });
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: false });
          dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
          return;
        }
        if (mode === 'exchange') {
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: true });
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: false });
          dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
          return;
        }
        // mode === 'price'
        dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: false });
      },
      onChangePriceAmount: (v: string) => dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: v }),
      onToggleNegotiable: (next: boolean) => {
        dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: next });
        if (next) {
          dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
        }
      },
      onChangeContactPhone: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_PHONE', contactPhone: v }),
      copy: copy.step5,
    },
    step6: {
      contactType: draft.contacts.type,
      name: draft.contacts.name,
      email: draft.contacts.email,
      phoneCountryId: draft.contacts.phone.countryId,
      phoneDigits: draft.contacts.phone.nationalDigits,
      realtyHelpEnabled: draft.contacts.realtyHelpEnabled,
      onChangeContactType: (next: 'private' | 'business') => dispatch({ type: 'DRAFT_SET_CONTACT_TYPE', contactType: next }),
      onChangeName: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_NAME', name: v }),
      onChangeEmail: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_EMAIL', email: v }),
      onChangePhoneDigits: step6Handlers.onChangePhoneDigits,
      onChangePhoneCountryId: step6Handlers.onChangePhoneCountryId,
      onToggleRealtyHelp: (next: boolean) => dispatch({ type: 'DRAFT_SET_CONTACT_REALTY_HELP', enabled: next }),
      copy: copy.step6,
    },
    step7: {
      draft: draft as never,
      schema: (schema as never) ?? null,
      lang: settingsLocale ?? 'ru',
      yesLabel: copy.misc.yesLabel,
      noLabel: copy.misc.noLabel,
      currencyCode: copy.misc.currencyCode,
      negotiableLabel: copy.misc.negotiableLabel,
      copy: copy.step7,
      onGoToStep: (idx: number) => {
        const safeIdx = Math.max(0, Math.min(7, idx)) as ListingWizardStepIndex;
        dispatch({ type: 'WIZARD_GO_STEP', index: safeIdx });
      },
    },
  };
}

