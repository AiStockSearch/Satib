/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      canGoBack: () => true,
    }),
  };
});

import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { CreateListingView } from '../CreateListing.screen';
import type { CreateListingViewProps } from '../CreateListing.types';

function buildSteps(): CreateListingViewProps['steps'] {
  return [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
    index: i as ListingWizardStepIndex,
    title: `Step title ${i}`,
    testID: `listing-wizard-step-${i}`,
  }));
}

function buildCtaVm(
  override: Partial<CreateListingViewProps['ctaVm']> = {},
): CreateListingViewProps['ctaVm'] {
  return {
    layout: 'nextBack',
    primaryLabel: 'Next',
    secondaryLabel: 'Back',
    showSecondary: false,
    primaryDisabled: false,
    previewLabel: 'Preview',
    ...override,
  };
}

function setup(override: Partial<CreateListingViewProps> = {}) {
  const props: CreateListingViewProps = {
    headerTitle: 'Header A',
    stepIndex: 0,
    steps: buildSteps(),
    stepProps: {
      step0: {
        title: '',
        onTitleChange: jest.fn(),
        categoryPath: [],
        categoryTreeRoot: null,
        treeLoading: false,
        treeError: false,
        onTreeRetry: jest.fn(),
        copy: {
          titleLabel: 'Title',
          titlePlaceholder: 'Placeholder',
          titleMinLengthHint: 'Hint',
          categoryRowLabel: 'Category',
          subcategoryRowLabel: 'Subcategory',
          subcategoryRowPlaceholder: 'Select',
          modalSlot0Title: 'Slot0',
          modalSlot1Title: 'Slot1',
          modalSlot2Title: 'Slot2',
          refineCategoryRowLabel: 'Refine',
          closeLabel: 'Close',
          categoryModalSearchPlaceholder: 'Search',
          retryLabel: 'Retry',
          goHomeLabel: 'Home',
          treeLoadErrorDescription: 'Err',
        },
        titleMaxLen: 30,
        titleMinLen: 2,
      },
      step1: {
        searchQuery: '',
        onSearchQueryChange: jest.fn(),
        suggestions: [],
        searchLoading: false,
        onSelectSuggestion: jest.fn(),
        markerLatitude: null,
        markerLongitude: null,
        onMapPickCoordinate: jest.fn(),
        onMyLocationPress: jest.fn(),
        onApplyManualAddress: jest.fn(),
        onSubmitManualAddressToMap: jest.fn().mockResolvedValue(true),
        manualAddressSubmitLoading: false,
        manualAddressSubmitError: null,
        onClearManualAddressMapSubmitError: jest.fn(),
        addressForm: {
          regionName: '',
          cityName: '',
          districtName: '',
          postalCode: '',
          street: '',
          houseNumber: '',
          apartment: '',
        },
        copy: {
          searchPlaceholder: 'Search',
          searchAccessibilityLabel: 'Search',
          addressModalTitle: 'Address',
          addressModalSubtitle: 'Hint',
          addressFieldPostal: 'Postal',
          addressFieldRegion: 'Region',
          addressFieldCity: 'City',
          addressFieldDistrict: 'District',
          addressFieldStreet: 'Street',
          addressFieldHouse: 'House',
          addressModalSubmitLabel: 'Save',
          addressModalCancelLabel: 'Cancel',
          addressModalCloseLabel: 'Close',
          addressModalGeocodeNotFound: 'Not found',
          addressModalGeocodeEmpty: 'Empty',
          openAddressEditorAccessibilityLabel: 'Open editor',
        },
        markerAccessibilityHint: 'Marker',
        myLocationAccessibilityLabel: 'My location',
      },
      step2: {
        schema: null,
        loading: false,
        errorText: null,
        characteristics: {},
        onChangeCharacteristic: jest.fn(),
        onRetry: jest.fn(),
        copy: {
          emptyTitle: 'Empty',
          emptyDescription: 'Empty desc',
          errorTitle: 'Error',
          retryLabel: 'Retry',
          yesLabel: 'Yes',
          noLabel: 'No',
          pickValueTitle: 'Pick',
          pickValueSearchPlaceholder: 'Search',
          applyLabel: 'Apply',
          closeLabel: 'Close',
          inputSubmitLabel: 'Ok',
          inputCancelLabel: 'Cancel',
        },
      },
      step3: {
        photoIds: [],
        videoIds: [],
        mediaById: {},
        onAddPhotos: jest.fn(),
        onRemovePhotoAt: jest.fn(),
        onReorderPhotos: jest.fn(),
        onAddVideo: jest.fn(),
        onRemoveVideoAt: jest.fn(),
        copy: {
          title: 'Photos',
          hint: 'Hint',
          photosPickLabel: 'Pick',
          photosPickHint: 'Pick hint',
          addPhotoTileTitleLines: ['Add', 'photo'],
          videoPickLabel: 'Video',
          videoPickHint: 'Video hint',
          addVideoTileTitleLines: ['Add', 'video'],
          closeLabel: 'Close',
          cameraLabel: 'Camera',
          galleryLabel: 'Gallery',
          videoCameraLabel: 'Video camera',
          videoGalleryLabel: 'Video gallery',
          removeLabel: 'Remove',
          compressingLabel: 'Compressing',
          coverBadgeLabel: '1 cover',
        },
      },
      step4: {
        description: '',
        minLen: 5,
        maxLen: 2000,
        onDescriptionChange: jest.fn(),
        copy: {
          placeholder: 'Describe',
          minLengthHint: 'Min',
          countText: (n: number) => `${n}/2000`,
        },
      },
      step5: {
        mode: 'price',
        priceAmount: '',
        priceCurrency: 'UZS',
        negotiable: false,
        exchangePossible: false,
        contactPhone: '',
        onChangeMode: jest.fn(),
        onChangePriceAmount: jest.fn(),
        onChangePriceCurrency: jest.fn(),
        onToggleNegotiable: jest.fn(),
        onChangeContactPhone: jest.fn(),
        copy: {
          priceTabLabel: 'Цена',
          freeTabLabel: 'Бесплатно',
          exchangeTabLabel: 'Обмен',
          priceLabel: 'Цена за 1 шт',
          pricePlaceholder: '0',
          currencyLabel: 'Валюта',
          currencyOptions: { UZS: 'сум', KZT: 'тенге', TJS: 'сомони', USD: 'доллар' },
          negotiableLabel: 'Договорная',
          contactPhoneLabel: 'Телефон',
          contactPhonePlaceholder: '+998…',
        },
      },
      step6: {
        name: '',
        email: '',
        phoneCountryId: 'uz',
        phoneDigits: '',
        onChangeName: jest.fn(),
        onChangeEmail: jest.fn(),
        copy: {
          nameLabel: 'Контактное лицо',
          namePlaceholder: 'Введите имя',
          emailLabel: 'Электронная почта',
          emailPlaceholder: 'example@mail.com',
          phoneLabel: 'Номер телефона',
        },
      },
      step7: {
        draft: {
          title: '',
          categoryPath: [],
          categoryId: null,
          subcategoryId: null,
          categoryIdTrail: null,
          categoryBreadcrumbLabel: null,
          location: { latitude: null, longitude: null, addressLabel: '' },
          characteristics: {},
          photoIds: [],
          videoIds: [],
          mediaById: {},
          description: '',
          priceAmount: '',
          options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
          contacts: {
            type: 'private',
            name: '',
            email: '',
            realtyHelpEnabled: false,
            phone: { countryId: 'uz', nationalDigits: '' },
          },
          contactPhone: '',
        },
        priceContactsMode: 'price',
        schema: null,
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
        currencyCode: 'сум',
        negotiableLabel: 'Договорная',
        exchangeLabel: 'Обмен',
        freeLabel: 'Бесплатно',
        priceFromPrefix: 'Цена от',
        copy: {
          titleLabel: 'Название',
          categoryLabel: 'Категория',
          locationLabel: 'Адрес',
          descriptionLabel: 'Описание',
          priceLabel: 'Цена',
          contactsLabel: 'Контакты',
          contactNameLabel: 'Контактное лицо',
          contactEmailLabel: 'Электронная почта',
          contactPhoneLabel: 'Номер телефона',
          realtyHelpLabel: 'Помощь Satib Realty',
        },
      },
    },
    onPressHeaderBack: jest.fn(),
    onPressHeaderHome: jest.fn(),
    headerHomeAccessibilityLabel: 'Home',
    onPressPrimaryCta: jest.fn(),
    onPressSecondaryCta: jest.fn(),
    ctaVm: buildCtaVm(),
    ctaPrimaryDisabled: false,
    moderationModalVisible: false,
    moderationModalTitle: 'Moderation',
    moderationModalDescription: 'Moderation description',
    moderationModalButtonLabel: 'Ok',
    onCloseModerationModal: jest.fn(),
    adBlockedModalVisible: false,
    adBlockedModalTitle: 'Ad blocked',
    adBlockedModalDescription: '',
    adBlockedModalButtonLabel: 'Ok',
    onCloseAdBlockedModal: jest.fn(),
    reverseGeocodeLimitModalVisible: false,
    reverseGeocodeLimitModalTitle: 'Geo limit title',
    reverseGeocodeLimitModalDescription: 'Geo limit description',
    reverseGeocodeLimitModalButtonLabel: 'Ok',
    onCloseReverseGeocodeLimitModal: jest.fn(),
    publishProgressModalVisible: false,
    publishProgressModalMode: 'confirm',
    publishProgressModalConfirmTitle: 'Confirm',
    publishProgressModalConfirmDescription: 'Desc',
    publishProgressModalYesLabel: 'Yes',
    publishProgressModalNoLabel: 'No',
    publishProgressModalRunTitle: 'Run',
    publishProgressModalEntries: [],
    publishProgressModalErrorSummary: null,
    publishProgressModalShowRunFooter: false,
    publishProgressModalRetryEnabled: false,
    publishProgressModalCloseLabel: 'Close',
    publishProgressModalRetryLabel: 'Retry',
    publishProgressModalPublishRunDismissDisabled: false,
    onPublishProgressModalConfirmYes: jest.fn(),
    onPublishProgressModalConfirmNo: jest.fn(),
    onPublishProgressModalClose: jest.fn(),
    onPublishProgressModalRetry: jest.fn(),
    publishProgressModalTestIDPrefix: 'listing-wizard-publish-progress',
    ...override,
  };
  const utils = renderWithRestyle(
    <LinguiProvider>
      <ListingWizardCategoryPickersProvider
        categoryTreeRoot={null}
        treeLoading={false}
        treeError={false}
        categoryPath={[]}
        pickerCloseSignal={0}
        onPickerOpenChange={jest.fn()}
        onSelectLeafPath={jest.fn()}
        onOpenSlotBlocked={jest.fn()}
        modalSlot0Title="Slot0"
        modalSlot1Title="Slot1"
        modalSlot2Title="Slot2"
        closeLabel="Close"
        searchPlaceholder="Search"
      >
        <CreateListingView {...props} />
      </ListingWizardCategoryPickersProvider>
    </LinguiProvider>,
  );
  return { ...utils, props };
}

describe('CreateListingView', () => {
  it('renders header title and first step placeholder', () => {
    const { getByTestId } = setup();
    expect(getByTestId('listing-wizard-header-title')).toHaveTextContent('Step title 0');
    expect(getByTestId('listing-wizard-step-0-root')).toBeTruthy();
  });

  it('omits secondary CTA when showSecondary is false', () => {
    const { queryByTestId } = setup({ ctaVm: buildCtaVm({ showSecondary: false }) });
    expect(queryByTestId('listing-wizard-cta-back')).toBeNull();
  });

  it('renders secondary CTA when showSecondary is true', () => {
    const { getByTestId } = setup({
      stepIndex: 1,
      ctaVm: buildCtaVm({ showSecondary: true }),
    });
    expect(getByTestId('listing-wizard-cta-back')).toBeTruthy();
  });

  it('uses next vs publish testID by layout', () => {
    const { getByTestId, queryByTestId, rerender, props } = setup({
      stepIndex: 2,
      ctaVm: buildCtaVm({ showSecondary: true }),
    });
    expect(getByTestId('listing-wizard-cta-next')).toBeTruthy();
    expect(queryByTestId('listing-wizard-cta-publish')).toBeNull();

    rerender(
      <LinguiProvider>
        <ListingWizardCategoryPickersProvider
          categoryTreeRoot={null}
          treeLoading={false}
          treeError={false}
          categoryPath={[]}
          pickerCloseSignal={0}
          onPickerOpenChange={jest.fn()}
          onSelectLeafPath={jest.fn()}
          onOpenSlotBlocked={jest.fn()}
          modalSlot0Title="Slot0"
          modalSlot1Title="Slot1"
          modalSlot2Title="Slot2"
          closeLabel="Close"
          searchPlaceholder="Search"
        >
          <CreateListingView
            {...props}
            stepIndex={6}
            ctaVm={buildCtaVm({ layout: 'previewPublish', showSecondary: false })}
          />
        </ListingWizardCategoryPickersProvider>
      </LinguiProvider>,
    );
    expect(getByTestId('listing-wizard-cta-publish')).toBeTruthy();
    expect(queryByTestId('listing-wizard-cta-next')).toBeNull();
  });

  it('invokes header back and footer handlers', () => {
    const onPressHeaderBack = jest.fn();
    const onPressHeaderHome = jest.fn();
    const onPressPrimaryCta = jest.fn();
    const onPressSecondaryCta = jest.fn();
    const { getByTestId } = setup({
      stepIndex: 1,
      ctaVm: buildCtaVm({ showSecondary: true }),
      onPressHeaderBack,
      onPressHeaderHome,
      onPressPrimaryCta,
      onPressSecondaryCta,
    });
    fireEvent.press(getByTestId('listing-wizard-header-back'));
    fireEvent.press(getByTestId('listing-wizard-header-home'));
    fireEvent.press(getByTestId('listing-wizard-cta-back'));
    fireEvent.press(getByTestId('listing-wizard-cta-next'));
    expect(onPressHeaderBack).toHaveBeenCalledTimes(1);
    expect(onPressHeaderHome).toHaveBeenCalledTimes(1);
    expect(onPressSecondaryCta).toHaveBeenCalledTimes(1);
    expect(onPressPrimaryCta).toHaveBeenCalledTimes(1);
  });

  it('does not render pager FlatList (step navigation is stack-based)', () => {
    const { queryByTestId } = setup();
    expect(queryByTestId('listing-wizard-pager')).toBeNull();
  });

  it('renders step 2 through presentation boundary with prepared props', () => {
    const { getByTestId } = setup({ stepIndex: 2 });
    expect(getByTestId('listing-wizard-step2-empty')).toBeTruthy();
  });
});
