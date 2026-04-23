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
import type {
  AddressSearchSuggestion,
  ListingWizardManualAddressForm,
  ListingWizardMediaMeta,
  LocalMediaItemId,
} from '@/features/listing-wizard';
import type { AddVideoResult } from './useListingWizardMedia';
import type { MediaPolicy } from '../domain/mediaPolicy';
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import type { VehicleResolvedKeys } from '@/features/vehicle-attributes';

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
  profileSellerName?: string;
  profileSellerAvatarUri?: string;
  profileSellerRatingText?: string;
  profileSellerReviewsText?: string;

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
    applyManualAddress: (form: ListingWizardManualAddressForm) => void;
    addressForm: ListingWizardManualAddressForm;
    submitManualAddressToMap: (form: ListingWizardManualAddressForm) => Promise<boolean>;
    manualAddressMapSubmitLoading: boolean;
    manualAddressMapSubmitErrorKey: null | 'empty_query' | 'not_found';
    clearManualAddressMapSubmitError: () => void;
  };

  mediaVm: {
    photoIds: LocalMediaItemId[];
    videoIds: LocalMediaItemId[];
    mediaById: ListingWizardDraft['mediaById'];
    mediaPolicy: MediaPolicy;
    onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
    onRemovePhotoAt: (index: number) => void;
    onReorderPhotos: (ids: LocalMediaItemId[]) => void;
    onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => AddVideoResult;
    onRemoveVideoAt: (index: number) => void;
  };

  step5Mode: PriceContactsWizardMode;
  setStep5Mode: (mode: PriceContactsWizardMode) => void;

  step6Handlers: {};

  /** Каскад марок/моделей (только при наличии year+make+brand в схеме категории). */
  listingVehicleCascade?: {
    keys: VehicleResolvedKeys;
    kind: VehicleKind | null;
    onKindSelect: (kind: VehicleKind) => void;
    onYearSelect: (value: string) => void;
    onMakeSelect: (value: string) => void;
    onModelSelect: (value: string) => void;
  } | null;
};

export function buildCreateListingStepProps(input: BuildCreateListingStepPropsInput): CreateListingWizardStepProps {
  const {
    draft,
    dispatch,
    copy,
    settingsLocale,
    profileSellerName,
    profileSellerAvatarUri,
    profileSellerRatingText,
    profileSellerReviewsText,
    categoryTreeRoot,
    treeQuery,
    schemaQuery,
    schema,
    step1Vm,
    mediaVm,
    step5Mode,
    setStep5Mode,
    step6Handlers: _step6Handlers,
    listingVehicleCascade,
  } = input;

  const step1Copy = copy.step1;
  const step0Copy = copy.step0;
  const step2Copy = copy.step2;
  const step2 = {
    schema: (schema as never) ?? null,
    loading: schemaQuery.isLoading,
    errorText: schemaQuery.isError ? copy.misc.step2GenericErrorText : null,
    characteristics: draft.characteristics,
    onChangeCharacteristic: (key: string, value: unknown) =>
      dispatch({ type: 'DRAFT_SET_CHARACTERISTIC', key, value: value as never }),
    onRetry: () => void schemaQuery.refetch(),
    copy: step2Copy,
    vehicleCascade:
      listingVehicleCascade != null
        ? {
            ...listingVehicleCascade,
            copy: step2Copy.vehicleCascade,
            closeLabel: step2Copy.closeLabel,
            submitLabel: step2Copy.applyLabel,
            searchPlaceholder: step2Copy.pickValueSearchPlaceholder,
          }
        : undefined,
  };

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
      onApplyManualAddress: step1Vm.applyManualAddress,
      addressForm: step1Vm.addressForm,
      onSubmitManualAddressToMap: step1Vm.submitManualAddressToMap,
      manualAddressSubmitLoading: step1Vm.manualAddressMapSubmitLoading,
      manualAddressSubmitError:
        step1Vm.manualAddressMapSubmitErrorKey === 'not_found'
          ? step1Copy.addressModalGeocodeNotFound
          : step1Vm.manualAddressMapSubmitErrorKey === 'empty_query'
            ? step1Copy.addressModalGeocodeEmpty
            : null,
      onClearManualAddressMapSubmitError: step1Vm.clearManualAddressMapSubmitError,
      copy: {
        searchPlaceholder: step1Copy.searchPlaceholder,
        searchAccessibilityLabel: step1Copy.searchAccessibilityLabel,
        addressModalTitle: step1Copy.addressModalTitle,
        addressModalSubtitle: step1Copy.addressModalSubtitle,
        addressFieldPostal: step1Copy.addressFieldPostal,
        addressFieldRegion: step1Copy.addressFieldRegion,
        addressFieldCity: step1Copy.addressFieldCity,
        addressFieldDistrict: step1Copy.addressFieldDistrict,
        addressFieldStreet: step1Copy.addressFieldStreet,
        addressFieldHouse: step1Copy.addressFieldHouse,
        addressFieldHouseRequired: step1Copy.addressFieldHouseRequired,
        addressModalSubmitLabel: step1Copy.addressModalSubmitLabel,
        addressModalCancelLabel: step1Copy.addressModalCancelLabel,
        addressModalCloseLabel: step1Copy.addressModalCloseLabel,
        addressModalGeocodeNotFound: step1Copy.addressModalGeocodeNotFound,
        addressModalGeocodeEmpty: step1Copy.addressModalGeocodeEmpty,
        openAddressEditorAccessibilityLabel: step1Copy.openAddressEditorAccessibilityLabel,
      },
      markerAccessibilityHint: step1Copy.markerHint,
      myLocationAccessibilityLabel: step1Copy.myLocationHint,
    },
    step2,
    step3: {
      photoIds: mediaVm.photoIds,
      videoIds: mediaVm.videoIds,
      mediaById: mediaVm.mediaById,
      mediaPolicy: mediaVm.mediaPolicy,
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
      priceCurrency: draft.priceCurrency,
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
      onChangePriceCurrency: (v) => dispatch({ type: 'DRAFT_SET_PRICE_CURRENCY', priceCurrency: v }),
      onToggleNegotiable: (next: boolean) => {
        dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: next });
      },
      onChangeContactPhone: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_PHONE', contactPhone: v }),
      copy: copy.step5,
    },
    step6: {
      name: draft.contacts.name,
      email: draft.contacts.email,
      phoneCountryId: draft.contacts.phone.countryId,
      phoneDigits: draft.contacts.phone.nationalDigits,
      onChangeName: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_NAME', name: v }),
      onChangeEmail: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_EMAIL', email: v }),
      copy: copy.step6,
    },
    step7: {
      draft: draft as never,
      priceContactsMode: step5Mode,
      schema: (schema as never) ?? null,
      lang: settingsLocale ?? 'ru',
      yesLabel: copy.misc.yesLabel,
      noLabel: copy.misc.noLabel,
      currencyCode: copy.step5.currencyOptions[draft.priceCurrency],
      negotiableLabel: copy.misc.negotiableLabel,
      exchangeLabel: copy.step5.exchangeTabLabel,
      freeLabel: copy.step5.freeTabLabel,
      priceFromPrefix: copy.misc.priceFromPrefix,
      profileSellerName,
      profileSellerAvatarUri,
      profileSellerRatingText,
      profileSellerReviewsText,
      copy: copy.step7,
      onGoToStep: (idx: number) => {
        const safeIdx = Math.max(0, Math.min(7, idx)) as ListingWizardStepIndex;
        dispatch({ type: 'WIZARD_GO_STEP', index: safeIdx });
      },
    },
  };
}

