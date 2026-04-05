# Feature hub: React Cosmos — максимальное покрытие

**task_id:** `react-cosmos-coverage-max-2026-04-06`  
**RFC:** [`memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md`](../../rfc/rfc-react-cosmos-coverage-max-2026-04-06.md)  
**Статус:** Phase 0 — очередь = **единственный канон** (см. ниже).

## Ссылки

- Политика новых UI-фикстур: `memory-bank/progress.md` § SC-M7  
- Образец Jest-smoke: `satib/cosmos/sc-m6-screen-decomposition.fixture.test.tsx`; волны эпика: `cc-w1-wave1`, `cc-w2-wave2`, `cc-w3-wave3`, `cc-w4-wave4` в `satib/cosmos/`  
- Restyle в тестах: `satib/test-utils/renderWithRestyle.tsx`  
- Cosmos: `satib/App.cosmos.tsx`, `memory-bank/systemPatterns.md` (React Cosmos)

## Источник правды по очереди

**Канон эпика:** только таблица в этом README (якорь [#queue](#queue)). Пути в scope RFC: `satib/components/Molecules/**/*.tsx`, `Organisms/**/*.tsx`, `satib/screens/**/components/**/*.tsx` — без `*.test.*` / `*.fixture.*` / `*integration*`, только файлы с JSX.

### Сводка инвентаризации (**CC-M0.2**, 2026-04-05)

| Метрика | Значение |
|---------|----------|
| Кандидатов (строк в таблице) | **172** |
| Уже с колокированной `*.fixture.tsx` | **132** |
| Без фикстуры (очередь на Cosmos + Jest) | **40** |

Колонки **priority** / **wave** заполняются при планировании волн (**CC-W1.1** и далее). **jestMount:** по умолчанию `all` (RFC § Edge Cases); для будущих тяжёлых фикстур — `subset` + причина в **notes**.

## Allowlist исключений (v0 — **CC-M0.3**)

Пути **вне** обязательного покрытия фикстурами (RFC § Scope): только с явной причиной. На старте **пусто** — все строки таблицы ниже попали в инвентаризацию по правилам **CC-M0.2** (вкл. демо `AppTextField*Demo`: низкий приоритет задаётся в **CC-W1.1**, не через allowlist).

| path | reason |
|------|--------|
| — | — |

## Отложено (**CC-M0.4**)

Общий хелпер **`wrapForFixtureUi`** / расширение **`renderWithRestyle`** (Lingui + `NavigationContainer`) — **defer** до **CC-W1.3**: текущий образец — `satib/cosmos/sc-m6-screen-decomposition.fixture.test.tsx` + `satib/test-utils/renderWithRestyle.tsx`.

<a id="queue"></a>
### Таблица очереди

| path | hasFixture | priority | wave | jestMount | notes |
|------|------------|----------|------|-----------|-------|
| `satib/components/Molecules/AdvertisementCard/AdvertisementCard.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AdvertisementFilterRow/AdvertisementFilterRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AdvertisementHeader/AdvertisementHeader.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AdvertisementListingCountsRow/AdvertisementListingCountsRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AppImage/AppImage.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AppImage/AppImageBackground.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/components/Molecules/AppTextField/AppTextField.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AppTextField/AppTextFieldFlatListDemo.tsx` | no | — | — | — | |
| `satib/components/Molecules/AppTextField/AppTextFieldFocusChainDemo.tsx` | no | — | — | — | |
| `satib/components/Molecules/AppTextField/AppTextFieldScrollViewDemo.tsx` | no | — | — | — | |
| `satib/components/Molecules/AppTextField/AppTextFieldSectionListDemo.tsx` | no | — | — | — | |
| `satib/components/Molecules/AppTextField/AppTextFieldZodValidationDemo.tsx` | no | — | — | — | |
| `satib/components/Molecules/AuthFlagSelectModal/AuthFlagSelectModal.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AuthResendTimerChip/AuthResendTimerChip.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AuthSegmentedTabs/AuthSegmentedTabs.tsx` | yes | — | — | all | |
| `satib/components/Molecules/AvatarUpload/AvatarUpload.connected.tsx` | no | — | — | — | |
| `satib/components/Molecules/AvatarUpload/AvatarUpload.view.tsx` | no | — | — | — | |
| `satib/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl.tsx` | yes | — | — | all | |
| `satib/components/Molecules/CtaButton/CtaButton.tsx` | yes | — | — | all | |
| `satib/components/Molecules/FilterSelectField/FilterSelectField.tsx` | yes | — | — | all | |
| `satib/components/Molecules/FiltersActionButton/FiltersActionButton.tsx` | yes | — | — | all | |
| `satib/components/Molecules/GeoPermissionModal/GeoPermissionModal.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeAccordionCard/HomeAccordionCard.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeOfferCard/HomeOfferCard.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeOfferCard/HomeOfferCardGrid.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeOfferRow/HomeOfferRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeSectionHeader/HomeSectionHeader.tsx` | yes | — | — | all | |
| `satib/components/Molecules/HomeSubcategoriesCarouselDots/HomeSubcategoriesCarouselDots.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/components/Molecules/HomeSubcategoriesCarouselPage/HomeSubcategoriesCarouselPage.tsx` | no | — | — | — | |
| `satib/components/Molecules/HomeSubcategoryCard/HomeSubcategoryCard.tsx` | yes | — | — | all | |
| `satib/components/Molecules/ImageCornerBadge/ImageCornerBadge.tsx` | yes | — | — | all | |
| `satib/components/Molecules/ListingActiveActionsRow/ListingActiveActionsRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/ListingModerationActionsRow/ListingModerationActionsRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/MapClusterBubbleMarker/MapClusterBubbleMarker.tsx` | yes | — | — | all | |
| `satib/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.tsx` | yes | — | — | all | |
| `satib/components/Molecules/MarketingContactsButton/MarketingContactsButton.tsx` | yes | — | — | all | |
| `satib/components/Molecules/MarketingContactsRow/MarketingContactsRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/Modal/ModalAppHeader.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Molecules/Modal/ModalButtonRow.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Molecules/Modal/ModalOptionRow.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Molecules/Modal/ModalState.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/components/Molecules/ModalTextField/ModalTextField.tsx` | yes | — | — | all | |
| `satib/components/Molecules/NumericRangeInputs/NumericRangeInputs.tsx` | yes | — | — | all | |
| `satib/components/Molecules/Otp6Input/Otp6Input.tsx` | yes | — | — | all | |
| `satib/components/Molecules/PhoneField/PhoneField.tsx` | yes | — | — | all | |
| `satib/components/Molecules/PriceRangeSlider/PriceRangeSlider.tsx` | yes | — | — | all | |
| `satib/components/Molecules/ProfileSummary/ProfileSummary.tsx` | yes | — | — | all | |
| `satib/components/Molecules/RoundedThumbnail/RoundedThumbnail.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SettingsActionRow/SettingsActionRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SettingsDescriptionText/SettingsDescriptionText.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SettingsFormCheckboxRow/SettingsFormCheckboxRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SettingsFormSelectRow/SettingsFormSelectRow.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SmoothToggleSwitch/SmoothToggleSwitch.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SortSelectWithSearch/SortSelectWithSearch.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SymbolCornerMenuButton/SymbolCornerMenuButton.tsx` | yes | — | — | all | |
| `satib/components/Molecules/SymbolStatInline/SymbolStatInline.tsx` | yes | — | — | all | |
| `satib/components/Molecules/WalletAmountChip/WalletAmountChip.tsx` | yes | — | — | all | |
| `satib/components/Molecules/WalletMethodOption/WalletMethodOption.tsx` | yes | — | — | all | |
| `satib/components/Molecules/WalletStepBadge/WalletStepBadge.tsx` | yes | — | — | all | |
| `satib/components/Organisms/AdvertisementList/AdvertisementList.tsx` | yes | — | — | all | |
| `satib/components/Organisms/BlocksSectionList/BlocksSectionList.tsx` | yes | — | — | all | |
| `satib/components/Organisms/FilterAccordionBlock/FilterAccordionBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeAccordionBlock/HomeAccordionBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel.tsx` | no | — | — | — | |
| `satib/components/Organisms/HomeBlockLoadingState/HomeBlockLoadingState.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Organisms/HomeFeaturedHorizontal/HomeFeaturedHorizontal.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeGlobalEmptyState/HomeGlobalEmptyState.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Organisms/HomeHeroCarousel/HomeHeroCarousel.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeInitialLoadingState/HomeInitialLoadingState.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Organisms/HomeOffersGrid/HomeOffersGrid.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeRecommendationsLoadMore/HomeRecommendationsLoadMore.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeRefreshOverlay/HomeRefreshOverlay.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/components/Organisms/HomeSearchFakeHeader/HomeSearchFakeHeader.tsx` | yes | — | — | all | |
| `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.connected.tsx` | no | — | — | — | |
| `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.controller.tsx` | no | — | — | — | |
| `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.tsx` | no | — | — | — | |
| `satib/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.connected.tsx` | no | — | — | — | |
| `satib/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.view.tsx` | no | — | — | — | |
| `satib/components/Organisms/IllustratedEmptyState/IllustratedEmptyState.tsx` | yes | — | — | all | |
| `satib/components/Organisms/LegalFooter/LegalFooter.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/ListingDetailsContent.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/ListingDetailsAskChatPreviewPanel.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/ListingDetailsAskChatPreviewRow.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/ListingDetailsAskCompose.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/ListingDetailsAskSection.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/ListingDetailsAskSectionFooter.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsAskSection/listingDetailsAskFixtureShell.tsx` | no | — | — | — | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsCharacteristicsSection.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsDescriptionSection.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsHeroSection.tsx` | no | — | — | — | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsLocationSection.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsMainSection.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsSellerSection.tsx` | no | — | — | — | |
| `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsSimilarSection.tsx` | no | — | — | — | |
| `satib/components/Organisms/ListingImagePreviewModal/ListingImagePreviewModal.tsx` | no | — | — | — | |
| `satib/components/Organisms/Marketing/MarketingAboutBlock/MarketingAboutBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingDownloadBlock/MarketingDownloadBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingFeaturesBlock/MarketingFeaturesBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapCaption.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapPin.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/Marketing/MarketingValuesBlock/MarketingValuesBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/PriceFilterBlock/PriceFilterBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ProcessorAccordionBlock/ProcessorAccordionBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ResilientBlockShell/ResilientBlockShell.tsx` | yes | — | — | all | |
| `satib/components/Organisms/ScreenOverlayState/ScreenOverlayState.tsx` | yes | — | — | all | |
| `satib/components/Organisms/SettingsActionBlock/SettingsActionBlock.tsx` | yes | — | — | all | |
| `satib/components/Organisms/SettingsFlatListScreen/SettingsFlatListScreen.tsx` | yes | — | — | all | |
| `satib/components/Organisms/WalletBalanceCard/WalletBalanceCard.tsx` | yes | — | — | all | |
| `satib/components/Organisms/WalletTopUpAmountSection/WalletTopUpAmountSection.tsx` | yes | — | — | all | |
| `satib/components/Organisms/WalletTopUpFooter/WalletTopUpFooter.tsx` | yes | — | — | all | |
| `satib/components/Organisms/WalletTopUpMethodSection/WalletTopUpMethodSection.tsx` | yes | — | — | all | |
| `satib/screens/About/components/AboutContent.tsx` | no | — | — | — | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerCoordinatePanel/CategoryFiltersMapPickerCoordinatePanel.tsx` | yes | — | — | all | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerExploreOpenPill/CategoryFiltersMapPickerExploreOpenPill.tsx` | yes | — | — | all | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerExploreSheet/CategoryFiltersMapPickerExploreSheet.tsx` | no | — | — | — | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerLocationModal/CategoryFiltersMapPickerLocationModal.tsx` | no | — | — | — | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx` | no | — | — | — | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapEngine.tsx` | no | — | — | — | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerScreenFooter/CategoryFiltersMapPickerScreenFooter.tsx` | yes | — | — | all | |
| `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerTopBar/CategoryFiltersMapPickerTopBar.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker/MapPickerPickPointMarker.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/ChatDialog/components/ChatDialogComposer/ChatDialogComposer.tsx` | yes | — | — | all | |
| `satib/screens/ChatDialog/components/ChatDialogMessageRow/ChatDialogMessageRow.tsx` | yes | — | — | all | |
| `satib/screens/ChatDialog/components/ChatDialogMessagesList/ChatDialogMessagesList.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/Chats/components/ChatListItem.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/Chats/components/ChatSupportCard.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Contacts/components/ContactsContent.tsx` | no | — | — | — | |
| `satib/screens/Favorites/components/FavoriteCard.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Favorites/components/FavoritesContent.tsx` | no | — | — | — | |
| `satib/screens/Favorites/components/FavoritesEmptyState.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/Favorites/components/FavoritesHeader.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/Favorites/components/FavoritesTabs.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/Favorites/components/SavedSearchActionsSheet/SavedSearchActionsSheet.tsx` | no | — | — | — | |
| `satib/screens/Favorites/components/SavedSearchCard.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Favorites/components/WrapperFlatList.tsx` | no | — | — | — | |
| `satib/screens/Home/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx` | no | — | — | — | |
| `satib/screens/Home/components/PushNotificationPromptModal/PushNotificationPromptModal.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/HowToOrder/components/HowToOrderContent.tsx` | no | — | — | — | |
| `satib/screens/HowToOrder/components/HowToOrderStepSection.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/HowToOrder/components/HowToOrderSupportCard.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/HowToOrder/components/InfoNote.tsx` | yes | P1 | 1 | all | CC-W1 |
| `satib/screens/NotFound/components/NotFoundContent.tsx` | no | — | — | — | |
| `satib/screens/NotFound/components/NotFoundIllustration.tsx` | yes | — | — | all | |
| `satib/screens/Notifications/components/NotificationFeedItem/NotificationFeedItem.tsx` | yes | — | — | all | |
| `satib/screens/Notifications/components/NotificationFeedItem/NotificationFeedItemVisual.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/OurCompany/components/OurCompanyContent.tsx` | no | — | — | — | |
| `satib/screens/Payments/components/PaymentHistoryCard/PaymentHistoryCard.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Payments/components/PaymentsSearchModal/PaymentsSearchModal.tsx` | no | — | — | — | |
| `satib/screens/Policy/components/PolicyContent.tsx` | no | — | — | — | |
| `satib/screens/RealEstateCategory/components/RealEstateBlocksRenderers/RealEstateBlocksRenderers.tsx` | no | — | — | — | |
| `satib/screens/RealEstateCategory/components/RealEstateSortFilterToolbar/RealEstateSortFilterToolbar.tsx` | yes | — | — | all | |
| `satib/screens/Reviews/components/ReviewItemCard.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/Reviews/components/ReviewsHubScrollBody/ReviewsHubScrollBody.tsx` | no | — | — | — | |
| `satib/screens/Reviews/components/ReviewsHubTabs.tsx` | yes | P1 | 3 | all | CC-W3 |
| `satib/screens/Reviews/components/ReviewsListHeader/ReviewsListHeader.tsx` | yes | — | — | all | |
| `satib/screens/Reviews/components/ReviewsScreenModals/ReviewsScreenModals.tsx` | no | — | — | — | |
| `satib/screens/Reviews/components/ReviewsSummaryCard.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/advertisement-screen/components/AdvertisementMyAdsListEmptyState/AdvertisementMyAdsListEmptyState.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/advertisement-screen/components/AdvertisementMyAdsPaginatedList/AdvertisementMyAdsPaginatedList.tsx` | yes | — | — | all | |
| `satib/screens/advertisement-screen/components/AdvertisementScreenFilterBar/AdvertisementScreenFilterBar.tsx` | yes | P1 | 4 | all | CC-W4 |
| `satib/screens/advertisement-screen/components/AdvertisementScreenListItem/AdvertisementScreenListItem.tsx` | no | — | — | — | |
| `satib/screens/advertisement-screen/components/AdvertisementScreenListSeparator/AdvertisementScreenListSeparator.tsx` | yes | P1 | 2 | all | CC-W2 |
| `satib/screens/advertisement-screen/components/AdvertisementScreenModals/AdvertisementScreenModals.tsx` | no | — | — | — | |
| `satib/screens/advertisement-screen/components/AdvertisementTitleSearchModal/AdvertisementTitleSearchModal.tsx` | no | — | — | — | |
