- 2026-04-23 — **`/build` Phase 1b + Phase 2 `create-listing-wizard-promotion-ux-epic-2026-04-23` (CL-PUX-A1, A2, A6, A7):** **A1** — `AddressModal`: `buildAddressModalFieldOrder` / `getAddressModalFieldValue`, динамический focus chain, `initialFocusField` + таймаут фокуса, `titleEmphasis` в `ModalAppHeader`. **A2** — `MapsSelectWizard/connected`: чипы адреса, `openAddressModal(focus)`, один mount модалки с `key` session. **A6** — `ListingPreviewWizard.connected`: корректные `onGoToStep` (1/2/4/6 вместо 0/1/3/5). **A7** — `buildServiceRows` без `reels`; `PaidServicesPromotionPreviewModeSwitch` `showReelsOption` по умолчанию false; clamp `reels`→`mobile` + `promotion/set` при legacy channel; `PaidServicesPromotion.screen` `previewModeSafe`; добавлен `PaidServicesPromotionView.fixture.tsx`; тесты: `AddressModal.order`, `MapsSelectWizard.connected`, `paidServicesPromotion.config`, `usePaidServicesPromotionConfig`, connected + fixture + preview organism. **Осталось:** Phase 3 (A3–A4), Wave B.

- 2026-04-23 — **`/build` Phase 1 `create-listing-wizard-promotion-ux-epic-2026-04-23` (CL-PUX-A5, A8, A9):** A5 — `PublishListingProgressModal` режим `confirm` через `ModalWrapper` + `bottomSheet`, `maxHeight` ~48% окна; `Keyboard.dismiss` в `requestPublish` (`useCreateListingStepPropsVm`). A8 — `PaidServicesPromotion.connected` back → `navigate(APP_ROUTER.Advertisement)`. A9 — `isAdSelectable`: `active`|`advertised`; toast на disabled row; `filterSelectedAdIdsForPromotionApi` + guard перед `promoteAd`/`promoteGroup`; при proceed синк selection если отфильтровано; сумма оплаты = `pricingPerAdRaw * filteredCount`. Тесты: `adSelectionRules`, `PaidServicesPromotionAdSelect.connected`, displayModel, `PaidServicesPromotion.connected`, `PublishListingProgressModal`.

- 2026-04-23 — **`/microtasks` `create-listing-wizard-promotion-ux-epic-2026-04-23`:** микротаски в `tasks.md` нормализованы по skill: **Phase 1** (A5, A8, A9), **Phase 1b** (A1→A2), **Phase 2** (A6, A7), **Phase 3** blocked (A3, A4), **Wave B** (B1–B3); у каждой строки **DoD + deps + tags**; RFC **Document links** уточнён; в `## Backlog` добавлены docs follow-ups `[discovered-by: microtasks]`. Следующий шаг: **аппрув RFC** → `/build`.

- 2026-04-23 — **`/sync_rfc` `create-listing-wizard-promotion-ux-epic-2026-04-23`:** RFC `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md` помечен **synced**; в `tasks.md` расширены микротаски **CL-PUX-A1…A9**, **CL-PUX-B1…B3** (paths, scope, deps, blocked-by product); backlog step2_scan пункт про client guard **свернут** в `CL-PUX-A9`. Добавлен planning ADR `memory-bank/decisions/adr-20260423-create-listing-promotion-ux-rfc-sync.md`. Следующий шаг: **аппрув RFC** → `/build` по §8 RFC (или частичные PR).

- 2026-04-23 — **`/sync_rfc` `create-listing-geo-backend-yandex-replacement-2026-04-23`:** синхронизирован RFC `memory-bank/rfc/rfc-create-listing-geo-backend-yandex-replacement-2026-04-23.md` с state machine: в `tasks.md` зафиксированы `/generate_rfc` + `/sync_rfc`, добавлен набор microtasks `CL-GEO-B1...B7` (adapters -> pipeline -> integration -> tests -> telemetry). Оформлены новые артефакты решения: ADR `memory-bank/decisions/adr-20260423-create-listing-geo-backend-primary-provider.md` и R&D `memory-bank/creative/rnd-create-listing-geo-backend-provider-migration-2026-04-23.md`. Следующий execution step: `/build` с implementation order по microtasks.

- 2026-04-22 — **`/reflect` `details-complaint-submit-contract-alignment-2026-04-22`:** завершён debrief по фиксу complaints-flow в `Details`: устранён неверный fallback copy из chat-domain, выровнен API контракт `createComplaint` под runtime backend (`objectType/objectId/reason` вместо legacy `type/text`), обновлён mapper `buildListingComplaintBody` и тесты (`listingReportComplaint`, `useDetailsReportComplaintFlow`). Подтверждение по runtime probe: legacy payload даёт `400`, новый payload — `201` и success message. Созданы артефакты: reflection `memory-bank/reflection/reflection-details-complaint-submit-contract-alignment-2026-04-22.md`, ADR `memory-bank/decisions/adr-20260422-details-complaint-submit-contract-alignment.md`, R&D `memory-bank/creative/rnd-details-complaint-submit-contract-alignment-2026-04-22.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-details-complaint-submit-contract-alignment-2026-04-22.md`.

- 2026-04-22 — **`/reflect` `home-recommendations-photo-tap-navigation-2026-04-22`:** завершён debrief по UX-фиксу карточек рекомендаций на Home: устранён конфликт tap-handler’ов, из-за которого multi-image фото перехватывало нажатие и мешало переходу в детали объявления. В `AppImage` добавлены управляемые пропсы `onPress` и `carouselTapBehavior ('next' | 'none')`, в `HomeOfferCardGrid` установлен приоритет навигации (`onPress={onPress}`, `carouselTapBehavior='none'`). Созданы артефакты: reflection `memory-bank/reflection/reflection-home-recommendations-photo-tap-navigation-2026-04-22.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-home-recommendations-photo-tap-navigation-2026-04-22.md`; Level 1 (без отдельного ADR/R&D).

- 2026-04-22 — **`/archive` `location-kit-unified-history-cache-2026-04-22`:** создан immutable snapshot `memory-bank/archive/2026-04-22T2350-location-kit-unified-history-cache-2026-04-22/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- --runInBand core/location-kit/__tests__/locationCacheStore.test.ts core/location-kit/__tests__/forwardGeocodeFactory.test.ts core/location-kit/__tests__/reverseGeocodeChain.test.ts` — targeted suites green. Канон артефактов остаётся в `memory-bank/`; follow-up добавлены в `tasks.md` с тегом `[discovered-by: archive 2026-04-22]`.

- 2026-04-22 — **`/reflect` `location-kit-unified-history-cache-2026-04-22`:** завершён debrief по рефакторингу `location-kit` cache-слоя: внедрён typed `LocationCacheStore` (TTL/LRU/dedup/schemaVersion), reverse/forward history переведены на единый singleton policy (`locationCacheSingleton`), убрано дублирование map-level cache конфигов. Добавлены артефакты reflection/ADR/cursor proposal: `memory-bank/reflection/reflection-location-kit-unified-history-cache-2026-04-22.md`, `memory-bank/decisions/adr-20260422-location-kit-unified-history-cache.md`, `memory-bank/reflection/cursor-update-proposal-location-kit-unified-history-cache-2026-04-22.md`; R&D-привязка: `memory-bank/creative/rnd-listing-location-persistence-and-cache-validation-2026-04-22.md`. Верификация: таргетные suite `locationCacheStore`, `forwardGeocodeFactory`, `reverseGeocodeChain` — all green.

- **2026-04-21 `/build` — `my-ads-screen-followup-2026-04-05` (MA-FU-M8.1…M8.4 + verify pass):**
  - В `My Ads` добавлен feature-level resolver `getAllowedPaymentMethodsForSurface('my-ads')`, ограничивающий методы оплаты до `wallet` и `payme`.
  - `PaymentMethodModal` для `AdvertisementScreen` теперь получает методы из VM (`paymentMethodModalMethods`) и показывает только `wallet/payme`.
  - Submit-пайплайн `onPayAdvertise` усилен guard-логикой: неподдерживаемые `methodId` блокируются controlled-path без краша; `wallet` маппится в `INTERNAL`, `payme` — в `PAYME`.
  - Для внешнего метода добавлен browser-return orchestration через `useExternalBrowserFlow` (redirect URL -> open external -> invalidate on return).
  - Тесты: `pnpm --dir satib test -- useAdvertisementActions.test.tsx` ✅ (7/7), включая кейсы resolver + `wallet/payme/unsupported`.
  - Type-check: `pnpm --dir satib exec tsc --noEmit` ❌ (pre-existing вне scope, например `screens/Profile/*`, `screens/RequisitesSettings/*`, `wrapper/*`).
- 2026-04-21 — **`/reflect` `home-search-tag-removal-home-refresh-overlay-2026-04-21`:** закрыт двойной remediation-pass по HomeSearch/Home. Для `HomeSearch` зафиксирована merge-safe политика очистки route params (`setParams` + `undefined` вместо `delete`) с диагностическим trace (`home.search.tags.built`, `home.search.tag.remove.start`, `home.search.tag.remove.next-params`), что устранило re-appearance последнего dynamic tag. Для `Home` refresh overlay переведен в non-blocking режим через `pointerEvents='none'` в `ScreenOverlayState(mode='refreshing')`, сохранен визуальный индикатор обновления без блокировки интеракций. Созданы артефакты: reflection `memory-bank/reflection/reflection-home-search-tag-removal-home-refresh-overlay-2026-04-21.md`, ADR `memory-bank/decisions/adr-20260421-home-search-route-params-clearing-and-nonblocking-refresh.md`, R&D `memory-bank/creative/rnd-home-search-tag-removal-and-home-refresh-overlay-2026-04-21.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-home-search-tag-removal-home-refresh-overlay-2026-04-21.md`.

- 2026-04-16 — **`/archive` `faq-grouped-my-profile-2026-04-16`:** создан immutable snapshot `memory-bank/archive/2026-04-16T1500-faq-grouped-my-profile-2026-04-16/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress/spec/plan). Перед архивом подтверждён verify: FAQ targeted suite (`Faq.screen`, `Faq.connected`, `filterFaqSections`) — all pass (12 tests total), `ReadLints` по `satib/screens/Faq` — clean. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-16]`.

- 2026-04-16 — **`/reflect` `faq-grouped-my-profile-2026-04-16`:** завершён reflect-проход по FAQ nested accordion задаче: `Мой профиль` переведён на grouped section contract (`mode: grouped`, `groupItems`), добавлены search/filter ветки для grouped контента, connected state split (`expandedSectionId` + `expandedGroupedItemId`) и screen rendering branch (`flat`/`grouped`). Закрыты целевые проверки: `Faq.screen`, `Faq.connected`, `filterFaqSections` tests — green; `ReadLints` по `satib/screens/Faq` — clean. Созданы артефакты: reflection `memory-bank/reflection/reflection-faq-grouped-my-profile-2026-04-16.md`, ADR `memory-bank/decisions/adr-20260416-faq-grouped-my-profile-nested-accordion.md`, R&D `memory-bank/creative/rnd-faq-grouped-my-profile-2026-04-16.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-faq-grouped-my-profile-2026-04-16.md`; follow-up пункты вынесены в `tasks.md` с тегом `[discovered-by: reflect 2026-04-16]`.

- 2026-04-16 — **`/archive` `create-listing-help-faq-review-remediation-2026-04-16`:** создан immutable snapshot `memory-bank/archive/2026-04-16T1435-create-listing-help-faq-review-remediation-2026-04-16/README.md` (+ snapshots reflection/ADR/R&D/cursor proposal/tasks/progress excerpts). Перед архивом подтверждён verify: `pnpm --dir satib test -- screens/CreateListing/__tests__/useCreateListingStepPropsVm.test.tsx screens/CreateListing/__tests__/CreateListing.screen.test.tsx` — 2 suites / 20 tests passed. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-16]`.

- 2026-04-16 — **`/reflect` `create-listing-help-faq-review-remediation-2026-04-16`:** закрыта remediation-волна после code-review: исправлен compile blocker `HelpViewBlockProps`, введён conditional `useUserMeQuery` gating в `useCreateListingStepPropsVm` (`enabled` только для `step7` + пустой `contacts.name`), удалён debug log из `Faq.screen`, расширено preview test coverage для `freeLabel/exchangeLabel`, синхронизирован `CreateListing.screen.test` с актуальным `step2` testID. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-help-faq-review-remediation-2026-04-16.md`, ADR `memory-bank/decisions/adr-20260416-create-listing-help-faq-review-remediation.md`, R&D `memory-bank/creative/rnd-create-listing-help-faq-review-remediation-2026-04-16.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-help-faq-review-remediation-2026-04-16.md`; follow-up backlog добавлен в `tasks.md` (`[discovered-by: reflect 2026-04-16]`).

- 2026-04-16 — **`/archive` `create-listing-attributes-mixed-contract-2026-04-16`:** создан immutable snapshot `memory-bank/archive/2026-04-16T1305-create-listing-attributes-mixed-contract-2026-04-16/README.md` (+ snapshots reflection/ADR/R&D/cursor proposal/tasks/progress excerpts). Перед архивом подтверждён verify: `pnpm --dir satib test -- --watchman=false screens/CreateListing/__tests__/domain.normalizeListingAttributesForAdsApi.test.ts screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx` — 2 suites / 14 tests passed. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-16]`.

- 2026-04-16 — **`/reflect` `create-listing-attributes-mixed-contract-2026-04-16`:** зафиксирован mixed-contract fix для публикации `CreateListing`: в `normalizeListingAttributesForAdsApi` введена гибридная сериализация (`integer/decimal -> number`, string-only exceptions `capacity_kg/shutter_count/plant_type/size/features -> string`), в `CharacteristicWizard` синхронизирована numeric regex-валидация через `isNumericStringAttributeKey`, обновлены unit-тесты на transport policy. Дополнительно закрыт импортный баг FAQ entrypoint (`Faq.connected` -> `Faq.screen`). Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-attributes-mixed-contract-2026-04-16.md`, ADR `memory-bank/decisions/adr-20260416-create-listing-attributes-mixed-contract.md`, R&D `memory-bank/creative/rnd-create-listing-attributes-mixed-contract-2026-04-16.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-attributes-mixed-contract-2026-04-16.md`; follow-up добавлены в `tasks.md` с `[discovered-by: reflect 2026-04-16]`.

- 2026-04-16 — **`/archive` `create-listing-step5-mode-state-sync-2026-04-16`:** создан immutable snapshot `memory-bank/archive/2026-04-16T1230-create-listing-step5-mode-state-sync-2026-04-16/README.md` (+ snapshots reflection/ADR/R&D/tasks/progress excerpts). Перед архивом подтверждён verify: `pnpm --dir satib test -- useCreateListingStepPropsVm.step5Mode PreviewCardViewModelBuilder draftToPreviewDetailsVm` — 3 suites / 17 tests passed. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-16]`.

- 2026-04-16 — **`/reflect` `create-listing-step5-mode-state-sync-2026-04-16`:** закрыт state-sync инцидент шага `Цена и контакты` в `CreateListing`: после цикла `preview -> back` локальный `step5Mode` больше не дрейфует относительно `draft.options/priceAmount`. В `useCreateListingStepPropsVm` добавлен deterministic resolver `resolveStep5ModeFromDraft(...)` и reconciliation-effect; добавлен regression suite `useCreateListingStepPropsVm.step5Mode.test.ts`. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-step5-mode-state-sync-2026-04-16.md`, ADR `memory-bank/decisions/adr-20260416-create-listing-step5-mode-state-sync.md`, R&D `memory-bank/creative/rnd-create-listing-step5-mode-state-sync-2026-04-16.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-step5-mode-state-sync-2026-04-16.md`; follow-up добавлены в `tasks.md` с `[discovered-by: reflect 2026-04-16]`.

- 2026-04-16 — **`/reflect` `create-listing-preview-vm-builder-2026-04-16`:** завершен reflect-проход по Preview VM Builder в `CreateListing`: card-level данные (`title/price/image/seller`) формализованы через `PreviewCardViewModelBuilder`, в `ListingPreviewWizard/connected` зафиксирован dual-source merge с защитой mode-aware цены (`negotiable/exchange/free`), расширены unit+integration проверки fallback matrix. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-preview-vm-builder-2026-04-16.md`, ADR `memory-bank/decisions/adr-20260416-create-listing-preview-card-vm-builder.md`, R&D `memory-bank/creative/rnd-create-listing-preview-card-vm-builder-2026-04-16.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-preview-vm-builder-2026-04-16.md`; follow-up риски перенесены в `tasks.md` с `[discovered-by: reflect 2026-04-16]`.

- 2026-04-15 — **`/archive` `create-listing-post-review-fixes-2026-04-15`:** создан immutable snapshot `memory-bank/archive/2026-04-15T2345-create-listing-post-review-fixes-2026-04-15/README.md` (+ snapshot copies reflection/ADR/R&D/RFC-note/tasks/progress excerpts). Перед архивом подтверждён verify: `pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx screens/CreateListing/__tests__/usePublishListing.test.tsx screens/CreateListing/__tests__/CreateListing.integration.test.tsx screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx` — 4 suites / 42 tests passed; scoped eslint по runtime файлам — 0 errors. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-15]`.

- 2026-04-15 — **`/reflect` `create-listing-post-review-fixes-2026-04-15`:** закрыт post-review stabilization pass для `CreateListing` после flow/domain/steps реорганизации: восстановлен silent-cancel контракт в `MediaDocumentsWizard`, зафиксирован mode-aware success branch публикации (`create` -> paid promotion, `edit/republish` -> moderation path), стабилизированы provider wrappers для `usePublishListing` tests, и currency tabs переведены на `copy.currencyOptions` как source-of-truth. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-post-review-fixes-2026-04-15.md`, ADR `memory-bank/decisions/adr-20260415-create-listing-post-review-fixes.md`, R&D `memory-bank/creative/rnd-create-listing-post-review-fixes-2026-04-15.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-post-review-fixes-2026-04-15.md`; follow-up риски вынесены в `tasks.md` с `[discovered-by: reflect 2026-04-15]`.

- 2026-04-15 — **`/archive` `create-listing-domain-logic-hardening-wave2-2026-04-15`:** создан immutable snapshot `memory-bank/archive/2026-04-15T2355-create-listing-domain-logic-hardening-wave2-2026-04-15/README.md` (+ snapshot copies reflection/ADR/R&D/cursor/tasks/progress excerpts). Перед архивом выполнена обязательная verify-проверка: `pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx screens/CreateListing/__tests__/domain.characteristicPresentation.test.ts screens/CreateListing/__tests__/domain.characteristicWizardLogic.test.ts screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx screens/CreateListing/__tests__/domain.mediaDocumentsWizardLogic.test.ts` — 5 suites / 35 tests passed. Follow-up backlog добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-15]`.

- 2026-04-15 — **`/reflect` `create-listing-domain-logic-hardening-wave2-2026-04-15`:** зафиксирован follow-up hardening после `/code-reviewer` для `CreateListing` Step2/Step3: усилены runtime guards для malformed schema/options и malformed media picker payload, закрыты empty-modal и silent-skip сценарии, расширено domain-first decision покрытие в `CharacteristicWizardLogic`/`MediaDocumentsWizardLogic` и соответствующих connected boundaries. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-domain-logic-hardening-wave2-2026-04-15.md`, ADR `memory-bank/decisions/adr-20260415-create-listing-domain-logic-runtime-guard-extensions.md`, R&D `memory-bank/creative/rnd-create-listing-domain-logic-runtime-guards-wave2-2026-04-15.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-domain-logic-hardening-wave2-2026-04-15.md`; follow-up риски вынесены в `tasks.md` с `[discovered-by: reflect 2026-04-15]`.

- 2026-04-15 — **`/archive` `create-listing-domain-logic-hardening-2026-04-15`:** создан immutable snapshot `memory-bank/archive/2026-04-15T2306-create-listing-domain-logic-hardening-2026-04-15/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx screens/CreateListing/__tests__/domain.characteristicWizardLogic.test.ts screens/CreateListing/__tests__/domain.mediaDocumentsWizardLogic.test.ts` — 3 suites / 18 tests passed. Канон документов остаётся в `memory-bank/`; follow-up добавлены в `tasks.md` с тегом `[discovered-by: archive 2026-04-15]`.

- 2026-04-15 — **`/reflect` `create-listing-domain-logic-hardening-2026-04-15`:** зафиксирован рефактор `CreateListing` в сторону domain-first wizard architecture: `CharacteristicWizardLogic` и `MediaDocumentsWizardLogic` используются как единые decision contracts, а `connected`-слои сведены к orchestration. Проведена безопасная миграция нейминга (`Characteristic*` canonical + временные alias для `Characterisctic*`), а также объединены cursor-rules по domain extraction / naming safety в единый rule source. Созданы артефакты: reflection `memory-bank/reflection/reflection-create-listing-domain-logic-hardening-2026-04-15.md`, ADR `memory-bank/decisions/adr-20260415-create-listing-domain-logic-extraction-and-safe-rename.md`, R&D `memory-bank/creative/rnd-create-listing-domain-logic-extraction-2026-04-15.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-domain-logic-hardening-2026-04-15.md`; follow-up риски вынесены в `tasks.md` с `[discovered-by: reflect 2026-04-15]`.

- 2026-04-14 — **`/archive` `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T1905-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: parity + connected/integration suite (`HomeSubcategories`, `Favorites`) — all pass. Канон reflection/ADR/R&D/cursor остаётся в `memory-bank/`; follow-up перенесены в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`:** зафиксирован rollout unified `listingDisplay` слоя для `HomeSubcategories` + `Favorites`: доменные factory boundaries (price/address/tone), расширенный VM контракт (`images[]`, `addressText`, `promotionToneKey`) с legacy shim, нормализация promotion/price parsing и regression coverage. Созданы артефакты: reflection `reflection-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`, ADR `adr-20260414-listing-display-factories-rollout-home-subcategories-favorites.md`, R&D `rnd-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`, cursor proposal `cursor-update-proposal-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`; follow-up добавлены в `tasks.md` (`fixture matrix`, `factory initialization policy`).

- 2026-04-14 — **`/archive` `paid-services-business-logic-review-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T2348-paid-services-business-logic-review-2026-04-14/README.md` (+ snapshots reflection/ADR/R&D/cursor/review-report/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- PaidServicesFlowStack` — 1 suite / 2 tests passed; `ReadLints` — clean. Канон артефактов остаётся в `memory-bank/`; follow-up перенесён в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `paid-services-business-logic-review-2026-04-14`:** выполнен business-logic review для `satib/screens/PaidServices` с созданием checklist/fix-plan/review-report и точечным hardening observability: в `PaidServicesFlowStack` добавлены structured lifecycle events `paid_services_flow.open`/`paid_services_flow.close`. Созданы артефакты: reflection, ADR, R&D и cursor update proposal; follow-up в backlog — route-step telemetry (`step_enter/step_exit`) на уровне flow stack. Верификация: `pnpm --dir satib test -- PaidServicesFlowStack` — 1 suite / 2 tests passed; `ReadLints` по изменённым файлам — clean.

- 2026-04-14 — **`/reflect` `paid-services-packages-business-logic-review-2026-04-14`:** выполнен полный цикл `satib-business-logic-review` для `satib/screens/PaidServicesPackages`: checklist + fix-plan + review-report, внедрены contracts `useCustomText -> copy`, `useCustomStyle -> customStyles`, добавлен `stateModel` (L/E/E), добавлены `PaidServicesPackages.fixture.tsx`, `PaidServicesPackages.fixture.test.tsx`, `PaidServicesPackages.screen.test.tsx`, обновлён connected test. Верификация: `pnpm --dir satib test -- PaidServicesPackages.fixture.test.tsx PaidServicesPackages.screen.test.tsx PaidServicesPackages.connected.test.tsx --watchAll=false` — 3 suites / 8 tests passed; `ReadLints` — clean. Артефакты reflection/ADR/R&D/cursor proposal созданы; follow-up в backlog: light/dark fixture matrix + svg warning DX hygiene.
- 2026-04-14 — **`/archive` `paid-services-promotion-full-component-cosmos-tests-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T2359-paid-services-promotion-full-component-cosmos-tests-2026-04-14/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- satib/screens/PaidServicesPromotion` (13 suites / 50 tests passed) и fixture smoke `pnpm --dir satib test -- PaidServicesPromotionStepper.fixture.test.tsx TopDaysModal.fixture.test.tsx PaidServicesPromotionServiceRow.fixture.test.tsx PaidServicesPromotionView.fixture.test.tsx` (4 suites / 11 tests passed). Канон reflection/ADR/R&D/cursor остаётся в `memory-bank/`; follow-up перенесён в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `paid-services-promotion-full-component-cosmos-tests-2026-04-14`:** завершён full testability-проход для `PaidServicesPromotion`: добавлены fixtures для `PaidServicesPromotionView` и локальных компонентов (`TopDaysModal`, `PaidServicesPromotionStepper`, `PaidServicesPromotionServiceRow`), усилены fixture-тесты (render-based state assertions), расширены view/connected/integration тесты, закрыт critical review finding по `step1Subtitle` в stepper. Верификация: `pnpm --dir satib test -- satib/screens/PaidServicesPromotion` — 13 suites / 50 tests passed; lint diagnostics по изменённым файлам — clean. Артефакты: reflection + ADR + R&D + cursor proposal; backlog пополнен follow-up по provider helper и SVG warning hygiene.

- 2026-04-14 — **`/archive` `paid-services-promotion-config-hardening-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T1233-paid-services-promotion-config-hardening-2026-04-14/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib exec jest screens/PaidServicesPromotion/__tests__/paidServicesPromotion.config.test.ts screens/PaidServicesPromotion/__tests__/usePaidServicesPromotionConfig.test.ts --runInBand --watchAll=false` — 2 suites / 12 tests passed. Канон reflection/ADR/R&D/cursor остаётся в `memory-bank/`; follow-up перенесён в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `paid-services-promotion-config-hardening-2026-04-14`:** завершён hardening `satib/screens/PaidServicesPromotion`: presenter/config/customText границы зафиксированы, plural/day labels переведены на locale-aware runtime (`Intl.PluralRules` + `dayWordForms`), усилена типизация derived label-maps, добавлены hook-level `renderHook` тесты и plural edge-case unit coverage. Созданы артефакты reflection + ADR + R&D + cursor proposal; backlog пополнен пунктами по locale-switch integration test и contract test `serviceMetaByKey ↔ serviceLabelByField`.

- 2026-04-14 — **`/archive` `paid-services-promotion-preview-global-organism-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T1201-paid-services-promotion-preview-global-organism-2026-04-14/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- PaidServicesPromotionPreview.test.tsx` (4/4), `PaidServicesPromotionPreviewHost.test.tsx` (3/3), `PaidServicesPromotion.connected.test.tsx` (4/4), `PaidServicesPromotion.screen.integration.test.tsx` (1/1). Канон reflection/ADR/R&D/cursor остаётся в `memory-bank/`; follow-up перенесён в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `paid-services-promotion-preview-global-organism-2026-04-14`:** завершён перенос `PaidServicesPromotionPreview*` в global organism (`satib/components/Organisms/PaidServicesPromotionPreview`) с triple split (`index/connected/view`), typed model boundary (`model/preview.model.ts`) и удалением `unknown/as never` bridge. Экран `PaidServicesPromotion` переведён на публичный API organism, добавлен integration тест без мока `PaidServicesPromotion.screen`, актуализированы Jest/Cosmos артефакты. Созданы reflection + ADR + R&D + cursor proposal; follow-up добавлен в `tasks.md` как `[discovered-by: reflect 2026-04-14]`.

- 2026-04-14 — **`/archive` `paid-services-top-days-modal-wrapper-alignment-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T0330-paid-services-top-days-modal-wrapper-alignment-2026-04-14/README.md` (+ snapshots reflection/cursor/tasks/progress excerpt). Перед архивом подтверждён verify: `pnpm --dir satib test TopDaysModal.test.tsx` (2/2), `pnpm --dir satib test wrapper.modal.test.tsx` (7/7), lint diagnostics по изменённым файлам — clean. Канон reflection/cursor остаётся в `memory-bank/`; follow-up добавлен в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `paid-services-top-days-modal-wrapper-alignment-2026-04-14`:** `TopDaysModal` переведён с локального `react-native Modal` на каноничный `ModalWrapper` + `ModalAppHeader`; локальный backdrop-тест удалён из feature-теста и централизован в `wrapper/Modal/wrapper.modal.test.tsx`; в `ModalWrapper` добавлен `testID` `modal-wrapper-backdrop` для стабильного инфраструктурного покрытия. Верификация: `pnpm --dir satib test TopDaysModal.test.tsx` (2/2), `pnpm --dir satib test wrapper.modal.test.tsx` (7/7), lint по изменённым файлам — clean. Артефакты: reflection `memory-bank/reflection/reflection-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md` + cursor proposal `memory-bank/reflection/cursor-update-proposal-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md` (Level 1, без ADR/R&D).

- 2026-04-14 — **`/archive` `locales-untranslated-keys-translation-2026-04-14`:** создан immutable snapshot `memory-bank/archive/2026-04-14T0145-locales-untranslated-keys-translation-2026-04-14/README.md` (+ snapshots reflection/cursor/tasks/progress excerpt). Перед архивом подтверждён verify: completeness-check локалей (`ru/en/kk/uz/tg` -> `0` missing), `pnpm --dir satib lingui compile` — pass, lint diagnostics для `satib/locales` — no errors. Канон reflection/cursor остаётся в `memory-bank/`; follow-up перенесены в `tasks.md` с тегом `[discovered-by: archive 2026-04-14]`.

- 2026-04-14 — **`/reflect` `locales-untranslated-keys-translation-2026-04-14`:** закрыт локализационный инкремент по `satib/locales`: обнаружены и заполнены все непреведённые записи в `en/kk/uz/tg.json` (включая кейсы, где `translation` содержал message id), выполнен `pnpm --dir satib lingui compile` для синхронизации `*.js`; итоговая проверка: missing translations = 0 по всем локалям (`ru/en/kk/uz/tg`). Артефакты: reflection `memory-bank/reflection/reflection-locales-untranslated-keys-translation-2026-04-14.md` + cursor proposal `memory-bank/reflection/cursor-update-proposal-locales-untranslated-keys-translation-2026-04-14.md`; Level 1 (без ADR/R&D).

- 2026-04-14 — **`/archive` `paid-services-promotion-icons-toggle-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-14T0005-paid-services-promotion-icons-toggle-2026-04-13/README.md` (+ snapshots reflection/cursor/tasks/progress excerpt). Перед архивом: `pnpm --dir satib test -- PaidServicesPromotionServiceRow --watchAll=false` — 1 suite / 1 test passed. Канон reflection/cursor остаётся в `memory-bank/`; follow-up — § **Backlog (Future Sprints)** в `tasks.md` (`SmoothToggleSwitch` токены, glyph «в топ», Cosmos строки).

- 2026-04-13 — **`/archive` `paid-services-flow-context-promotion-calculator-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T2325-paid-services-flow-context-promotion-calculator-2026-04-13/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib exec jest screens/PaidServices/flow/__tests__/paidServicesFlowReducer.test.ts screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx --runInBand --watchAll=false` — 3 suites / 15 tests passed. Канон reflection/ADR/R&D/cursor остаётся в `memory-bank/`; follow-up — § **Backlog** в `tasks.md` (`[discovered-by: reflect]` + `[discovered-by: archive]`).

- 2026-04-13 — **`/archive` `paid-services-promotion-step1-modals-locale-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом: `pnpm --dir satib test -- promotionDraft.test TopDaysModal.test PaidServicesPromotion.connected.test --watchAll=false` — 3 suites / 14 tests passed. Канон reflection/ADR/R&D в `memory-bank/`; follow-up в `tasks.md` § **Backlog (Future Sprints)** и `[discovered-by: archive]` в § **Archive complete**.

- 2026-04-13 — **`/reflect` `paid-services-promotion-step1-modals-locale-2026-04-13`:** шаг «Продвижение» — выбор дней «в топ» через **`TopDaysModal`** на **`Modal`**, каталог **`PAID_SERVICES_TOP_DAY_OPTIONS`** в `promotionDraft`, открытие только по тапу на строку дней (не на toggle), **`onCloseTopDaysModal`** сбрасывает **`pendingTopDays`**, Lingui для connected-строк, Jest (`promotionDraft`, `TopDaysModal`, `PaidServicesPromotion.connected`). Артефакты: reflection + ADR `adr-20260413-paid-services-promotion-top-days-modal-and-options.md` + R&D `rnd-paid-services-promotion-top-days-modal-stacking-2026-04-13.md` + cursor proposal; follow-up в `tasks.md` § Backlog (переводы kk/tg/uz, API пакетов, Maestro, Cosmos).

- 2026-04-13 — **`/reflect` `paid-services-flow-context-promotion-calculator-2026-04-13`:** зафиксирован эпик in-memory флоу Paid Services: `PaidServicesFlowProvider` + `useReducer` на корне группы стеков, доменный `paidServicesAppliedCalculator`, organisms калькулятора и блока услуг продвижения, тесты редьюсера/калькулятора/connected; ADR по Context vs params/store, R&D по слою UI, cursor proposal по границам `Organisms → screens` и моку `useFocusEffect`. Артефакты: `memory-bank/reflection/reflection-paid-services-flow-context-promotion-calculator-2026-04-13.md`, `decisions/adr-20260413-paid-services-flow-in-memory-context.md`, `creative/rnd-paid-services-flow-state-and-ui-layering-2026-04-13.md`, `reflection/cursor-update-proposal-paid-services-flow-context-promotion-calculator-2026-04-13.md`; follow-up в `tasks.md` § Reflect backlog (dependency cleanup, a11y top-days, Cosmos, тест флага).

- 2026-04-13 — **`/reflect` `paid-services-promotion-icons-toggle-2026-04-13`:** Figma-fill SVG для услуг продвижения (`promotion*Glyph` + `getModalIcon`), единый вид в `PaidServicesPromotionServiceRow` и `ActivePromotionsModal` / каталог объявлений; `SmoothToggleSwitch` вместо RN `Switch`; правка `createPaidServicesPromotionServiceRowStyles` (единый `paint`, фон `iconBox`, токены price/badge). Артефакты: `memory-bank/reflection/reflection-paid-services-promotion-icons-toggle-2026-04-13.md`, `cursor-update-proposal-paid-services-promotion-icons-toggle-2026-04-13.md`; Level 1 (без ADR/R&D); follow-up в `tasks.md` § Backlog.

- 2026-04-13 — **`/archive` `create-listing-step1-osm-reverse-geocode-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T2140-create-listing-step1-osm-reverse-geocode-2026-04-13/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib test -- useListingWizardStep1.test.tsx --runInBand --watchAll=false` — 1 suite / 11 tests passed. Канон артефактов остаётся в `memory-bank/`; follow-up вынесен в `tasks.md` (`[discovered-by: archive]`: Nominatim policy/compliance guard).

- 2026-04-13 — **`/reflect` `create-listing-step1-osm-reverse-geocode-2026-04-13`:** закрыт инцидент с техническим `Mock ...` адресом в Step1 (`CreateListing`): reverse geocode policy переведён на `OSM -> expo-location -> coordinates fallback`; добавлен in-memory cache OSM (TTL 5 min), тестовый reset cache hook, расширены unit-тесты `useListingWizardStep1` (11/11 green). Артефакты: reflection `memory-bank/reflection/reflection-create-listing-step1-osm-reverse-geocode-2026-04-13.md`, ADR `memory-bank/decisions/adr-20260413-create-listing-step1-osm-reverse-geocode-priority.md`, R&D `memory-bank/creative/rnd-create-listing-step1-osm-reverse-geocode-2026-04-13.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-step1-osm-reverse-geocode-2026-04-13.md`; follow-up вынесены в `tasks.md` (`[discovered-by: reflect]`).

- 2026-04-13 — **`/archive` `ui-polish-profile-menu-create-listing-modals-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T1855-ui-polish-profile-menu-create-listing-modals-2026-04-13/README.md` (+ snapshot-excerpts tasks/progress и reflection reference). Для Level 1 UI-polish подтверждена проверка через lint по измененным файлам; follow-up вынесен в `tasks.md` (`[discovered-by: archive]`): device smoke light/dark для Step3 media tiles.

- 2026-04-13 — **`/reflect` `ui-polish-profile-menu-create-listing-modals-2026-04-13`:** зафиксирован пакет UI-polish изменений по `Profile/Menu/CreateListing`: убраны row separators на action-экранах, обновлены модальные отступы и ширина `SearchableListModal`, для `MediaDocumentsWizard` усилен remove badge (красный фон + белый контрастный крестик), добавлен бейдж `1 обложка`, выровнена визуальная геометрия первого фото без inset-рамки, а также скорректирована типографика add-photo tile. Артефакты: `memory-bank/reflection/reflection-ui-polish-profile-menu-create-listing-modals-2026-04-13.md` и `memory-bank/reflection/cursor-update-proposal-ui-polish-profile-menu-create-listing-modals-2026-04-13.md`; Level 1 (без ADR/R&D), follow-up вынесен в `tasks.md` § Reflect backlog.

- 2026-04-13 — **`/archive` `home-critical-first-loading-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T2230-home-critical-first-loading-2026-04-13/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress/spec/plan). Перед архивом подтверждён verify: `pnpm --dir satib test -- screens/Home --no-cache` — 19 suites / 115 tests passed. Канон артефактов остаётся в `memory-bank/`; follow-up зафиксирован в `tasks.md` (§ Backlog: observability, SWR policy hardening, manual smoke matrix).

- 2026-04-13 — **`/archive` `my-wallet-hide-bottom-tabs-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T1827-my-wallet-hide-bottom-tabs-2026-04-13/README.md` (+ snapshots reflection/cursor/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib exec jest screens/MyWallet/MyWallet.connected.test.tsx` — 1 suite / 2 tests passed. Канон артефактов остаётся в `memory-bank/`; follow-up добавлен в `tasks.md` (§ Backlog: wallet/payment tab-bar visibility smoke).

- 2026-04-13 — **`/reflect` `my-wallet-hide-bottom-tabs-2026-04-13`:** выполнен точечный UX-fix для `MyWallet`: нижний tab bar скрывается на фокусе экрана и возвращается при уходе через каноничный паттерн `useBottomTabsVisibility` + `useFocusEffect` в connected-слое. Артефакты: `memory-bank/reflection/reflection-my-wallet-hide-bottom-tabs-2026-04-13.md` и `memory-bank/reflection/cursor-update-proposal-my-wallet-hide-bottom-tabs-2026-04-13.md`. Level 1 (без отдельного ADR/R&D); backlog — regression smoke на visibility tab bar для wallet/payment flow.

- 2026-04-13 — **`/reflect` `home-critical-first-loading-2026-04-13`:** выполнен переход `Home` на `critical-first + SWR` для post-first-render UX: убран waterfall `categories -> ads`, критические блоки (`featured`/`ads-feed`) стартуют сразу, повторный вход использует cache-first рендер с background revalidate; обновлены интеграционные тесты `useHomeBackendViewModel`, стабилизированы `Home`/`HomeSubcategories` screen tests через mock `useNavigation`, `screens/Home --no-cache` снова полностью green. Артефакты: reflection `memory-bank/reflection/reflection-home-critical-first-loading-2026-04-13.md`, ADR `memory-bank/decisions/adr-20260413-home-critical-first-loading-and-swr.md`, R&D `memory-bank/creative/rnd-home-critical-first-loading-2026-04-13.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-home-critical-first-loading-2026-04-13.md`; backlog пополнен follow-up по observability/SWR policy/prefetch.

- 2026-04-13 — **`/archive` `create-listing-android-map-crash-osm-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T1915-create-listing-android-map-crash-osm-2026-04-13/README.md` (+ snapshots reflection/ADR/R&D/cursor/tasks/progress/design/plan). Перед архивом подтверждён verify: `pnpm --dir satib exec jest screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx` — 1 suite / 8 tests passed. Канон артефактов остаётся в `memory-bank/`; follow-up зафиксирован в `tasks.md` (§ Backlog: OSM parity, Android no-key smoke, shared map engine guard utility).

- 2026-04-13 — **`/reflect` `create-listing-android-map-crash-osm-2026-04-13`:** закрыт Android crash hardening для шага `CreateListing` «Адрес на карте»: guard по `EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY`, fallback-ветка без монтирования Google provider, runtime-safe wrapper `withRuntimeSafeBlock`, и telemetry (`create_listing_step1_map_engine_selected`, `create_listing_step1_map_fallback_activated`). Артефакты: reflection `memory-bank/reflection/reflection-create-listing-android-map-crash-osm-2026-04-13.md`, ADR `memory-bank/decisions/adr-20260413-create-listing-android-map-crash-osm-fallback.md`, R&D `memory-bank/creative/rnd-create-listing-android-map-crash-osm-2026-04-13.md`, cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-android-map-crash-osm-2026-04-13.md`; backlog пополнен пунктами OSM parity и Android no-key e2e smoke.

- 2026-04-13 — **`/archive` `favorites-theme-background-consistency-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T1810-favorites-theme-background-consistency-2026-04-13/README.md` (+ snapshots reflection/cursor/spec/tasks/progress). Перед архивом подтверждён verify: `pnpm --dir satib exec jest screens/Favorites/components/WrapperFlatList.test.tsx screens/Favorites/Favorites.integration.test.tsx` — 2 suites / 5 tests passed.

- 2026-04-13 — **`/reflect` `favorites-theme-background-consistency-2026-04-13`:** для `Favorites` выровнен canvas по канону `Home`: единый `backgroundSurface` для root/list/empty/footer-spacer, устранён нижний «серый хвост» над/под floating tab bar. Артефакты: reflection `memory-bank/reflection/reflection-favorites-theme-background-consistency-2026-04-13.md` + cursor proposal `memory-bank/reflection/cursor-update-proposal-favorites-theme-background-consistency-2026-04-13.md`. Level 1 (без отдельного ADR/R&D); backlog — visual regression matrix по состояниям `loading/error/content/empty` в light/dark и аудит tab-экранов на footer/spacer canvas parity.

- 2026-04-13 — **`/archive` `create-listing-category-picker-keyboard-dismiss-2026-04-13`:** создан immutable snapshot `memory-bank/archive/2026-04-13T1755-create-listing-category-picker-keyboard-dismiss-2026-04-13/README.md` (+ snapshots reflection/cursor/tasks/progress). Проверка тестов перед архивом: `pnpm --dir satib exec jest screens/CreateListing/__tests__/CatalogSelectWizardView.step.test.tsx` — 10/10 passed. Канон документов остаётся в `memory-bank/`; follow-up — keyboard regression matrix в `tasks.md` § Backlog.

- 2026-04-13 — **`/archive` `android-prebuild-package-hardening-2026-04-13`:** immutable snapshot создан в `memory-bank/archive/2026-04-13T1817-android-prebuild-package-hardening-2026-04-13/README.md` (README + snapshots reflection/ADR/R&D/cursor/tasks/progress). Верификация перед архивом: `pnpm --dir satib run android:verify-config` и `cd satib/android && ./gradlew assembleRelease` — PASS.

- 2026-04-13 — **`/reflect` `create-listing-category-picker-keyboard-dismiss-2026-04-13`:** для шага выбора категории в Create Listing закрыт keyboard UX: `Keyboard.dismiss()` при `onPickComplete` в `ListingWizardCategoryPickersContext`, а в поле заголовка (`CatalogSelectWizardView`) включены `blurOnSubmit` + `returnKeyType='done'`. Создан reflection: `memory-bank/reflection/reflection-create-listing-category-picker-keyboard-dismiss-2026-04-13.md`; Level 1 (без ADR/R&D). Follow-up в backlog: интеграционный regression test на keyboard lifecycle Step0.

- 2026-04-13 — **`/reflect` `android-prebuild-package-hardening-2026-04-13`:** закрыт контур стабилизации Android package после `expo prebuild`: plugin hardening (`withAndroidPackageHardening`), targeted Gradle patch `ReactNativeApplicationEntryPoint`, verify script (`android:verify-config`), scripts wiring (`android:prebuild`/`android:release`) и CI gate `.github/workflows/android-release-verify.yml`. Артефакты: reflection + ADR + R&D + cursor proposal, sync в `tasks.md`/`activeContext.md`/`decisionLog.md`.

- 2026-04-13 — **`/archive` `runtime-safe-logger-session-2026-04-13`:** immutable snapshot создан в `memory-bank/archive/2026-04-13T1603-runtime-safe-logger-session-2026-04-13/README.md` (README + snapshots reflection/ADR/R&D/cursor/tasks/progress). Канон артефактов остаётся в `memory-bank/`; следующий шаг — `/van` или следующий приоритет из `tasks.md`.

- 2026-04-13 — **`/reflect` `runtime-safe-logger-session-2026-04-13`:** закрыт цикл runtime-safe logging hardening: reflection + ADR + R&D + cursor proposal. Зафиксированы решения по `withRuntimeSafeScreen`/`withRuntimeSafeBlock`, глобальному `AppLogger` bridge, startup cleanup логов, `sessionId` и `app.session.start`. Документы: `memory-bank/reflection/reflection-runtime-safe-logger-session-2026-04-13.md`, `memory-bank/decisions/adr-20260413-runtime-safe-logger-session-pipeline.md`, `memory-bank/creative/rnd-runtime-safe-logger-session-pipeline-2026-04-13.md`, `memory-bank/reflection/cursor-update-proposal-runtime-safe-logger-session-2026-04-13.md`.

- 2026-04-13 — **`/build` AdvertisementCard (post-review):** `AdvertisementCard.tsx` — убраны инлайн-стили (`priceBlock`/`secondaryBlock`), слой **`Typography`** без дублирующего `fontSize`/`lineHeight`, **`countsSlot`** с `minHeight: 60`, **`testID` `advertisement-title-${id}`** на `Pressable` заголовка; порядок констант: три SVG, затем **`MORE_MENU_SYMBOL`**; Jest **`AdvertisementCard.test`**. Security-check: **`expo-router`** не в **`satib/**/*.ts(x)`**.

- 2026-04-13 — **`/archive` `favorites-server-list-local-so-2026-04-13`:** immutable snapshot **`memory-bank/archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/README.md`** (+ snapshots reflection/ADR/R&D/cursor, excerpts tasks/progress). Канон reflection/ADR/R&D остаётся в `memory-bank/`. Дальше: **`/van`** или § **Backlog** (патч кэша списка после `remove`).

- 2026-04-13 — **`/reflect` `favorites-server-list-local-so-2026-04-13`:** интеграция **list/bulk** + сессия избранного + **`pnpm test:favorites`** + smoke **`scx-w6-favorites-screen`** под **`AuthProvider`**; UX-фикс — сетка «Избранное» пересекается с **`pinnedPaymosIds`** (сердечки/счётчик). **Reflection:** `memory-bank/reflection/reflection-favorites-server-list-local-so-2026-04-13.md` · **ADR:** `memory-bank/decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md` · **R&D:** `memory-bank/creative/rnd-favorites-list-server-vs-local-2026-04-13.md` · **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-favorites-server-list-local-so-2026-04-13.md` · **`decisionLog.md`**. Дальше: опционально **`/archive`**; Backlog — патч **`FAVORITES_LIST_QUERY_KEY`** после успешного `remove` в **`favoriteRemoteSync`**.

- 2026-04-12 — **`/archive` `app-bottom-tabs-typography-code-review-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T1845-app-bottom-tabs-typography-code-review-2026-04-12/README.md`** (+ reflection/cursor/tasks/progress excerpts); **`tasks.md`** — § **Reflect complete** *(ARCHIVED)* + **Previous Tasks** + **Backlog** (`[discovered-by: archive 2026-04-12]` ESLint guard). Канон reflection/cursor остаётся в `memory-bank/reflection/`. Дальше: **`/van`** или эпик **`satib-feature-sort-unification-2026-04-12`** / § **Backlog**.

- 2026-04-12 — **`/reflect` `app-bottom-tabs-typography-code-review-2026-04-12`:** пост–code-reviewer гигиена **`satib/components/AppBottomTabs`** (visible sync, Lingui CTA в connected, `useWindowDimensions`, `StyleSheet`+`useMemo`, **`metrics.ts`**, тест **`computeFloatingCtaLeft`**) + **`Typography`** (probe `s()`, без cast варианта); **reflection** + **cursor proposal**; **`tasks.md`** § **Reflect complete** + **Backlog**. Gate: Jest **`AppBottomTabs.layout`**, **`Typography.test`**, **`RootNavigator.bottomTabs`** — green. Дальше: опционально **`/archive`**; backlog Typography/Restyle.

- 2026-04-12 — **`/archive` `advertisement-screen-layering-review-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T1805-advertisement-screen-layering-review-2026-04-12/README.md`** (reflection + cursor + tasks/progress excerpts); **`tasks.md`** — § **Previous Tasks** + **Status**; **`activeContext.md`** — фокус снят с микро-задачи. Дальше: **`/van`** / **`/archive`** **`satib-feature-sort-unification-2026-04-12`** или пункты § **Backlog** (Maestro My Ads, **`SymbolView`**).

- 2026-04-12 — **`/reflect` `advertisement-screen-layering-review-2026-04-12`:** post–code-reviewer патч **`satib/screens/advertisement-screen`** — **`onPressListingProduct`** в VM (`buildDetailsParamsFromCard` + `navigate(Details)`), убран **`useNavigation`** из **`AdvertisementScreenListItem`**; **`AdvertisementCardStatusSection`** — **`hintRow`** без inline style; Jest advertisement-screen + connected; **reflection** + **cursor proposal**; **`tasks.md`** § **Reflect complete** + **Backlog** (Maestro, **`SymbolView`** typing). Дальше: опционально **`/archive`** микро-задачи.

- 2026-04-12 — **`/archive` `satib-modal-onshow-appheader-search-style-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T2359-satib-modal-onshow-appheader-search-style-2026-04-12/`** (README + reflection/ADR/cursor/tasks/progress excerpts); **`tasks.md`** — § **Reflect complete** *(ARCHIVED)* + **Previous Tasks**; **`activeContext.md`** — снят фокус микро-задачи. Дальше: **`/van`** / **`/archive`** **`satib-feature-sort-unification-2026-04-12`** по приоритету.

- 2026-04-12 — **`/reflect` `satib-modal-onshow-appheader-search-style-2026-04-12`:** follow-up ревью — **`ModalWrapper.onShow`** (один вызов на открытие, **`wasVisibleRef`**), Jest **`wrapper.modal.test.tsx`**, **`AppHeaderSearchCenter`** → **`StyleSheet`/`useMemo`**, **`AppHeader`** / **`ModalScrollGetContext`**; **reflection** + **ADR** `adr-20260412-satib-modal-wrapper-onshow-open-lifecycle.md` + **cursor proposal**; **`tasks.md`** § **Reflect complete**; **`decisionLog.md`**. Дальше: **`/archive`** по процессу (снапшот микро-задачи или пакет с sort).

- 2026-04-12 — **`/archive` `satib-modal-ui-review-hardening-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/README.md`** (+ reflection/ADR/R&D/cursor/tasks/progress excerpts); **`tasks.md`** — § **Reflect complete** + **Previous Tasks** + **Backlog** (**`ModalWrapper` StatusBar** vs Crystal — `[discovered-by: archive]`); **hub** sort-unification — строка **Archive** в **Document links**. Канон reflection/ADR/R&D остаётся в `memory-bank/`. Дальше: **`/archive`** эпика **`satib-feature-sort-unification-2026-04-12`** при готовности; **`/van`** / follow-up **`satib-modal-onshow-appheader-search-style-2026-04-12`**.

- 2026-04-12 — **`/reflect` `satib-modal-ui-review-hardening-2026-04-12`:** post–code-reviewer полировка **`SearchableListModal` / `ModalAppHeader` / `ModalWrapper` / `AppHeader`** — reflection + **ADR** `adr-20260412-satib-modal-close-testid-lingui-dimensions.md` + **R&D** `rnd-satib-modal-chrome-statusbar-dimensions-2026-04-12.md` + **cursor proposal**; **`tasks.md`** — § **Reflect complete** + **Backlog** (`useWindowDimensions` follow-up); **hub** sort-unification — строки в **Document links**; **`decisionLog.md`** — запись ADR. Дальше: **`/archive`** эпика sort при необходимости; QA **StatusBar** на редких темах.

- 2026-04-12 — **`/reflect` `satib-feature-sort-unification-2026-04-12`:** **`reflection-satib-feature-sort-unification-2026-04-12.md`**; **ADR** **`adr-20260412-satib-sort-ui-unified-feature-layer.md`**; **`cursor-update-proposal-satib-feature-sort-unification-2026-04-12.md`**; closure в **R&D** `rnd-centralized-sort-choice-modal-architecture-2026-04-12.md`; **hub** README — ссылки на reflection/ADR/cursor/FS-9; **`decisionLog.md`** — запись ADR-20260412; **`tasks.md`** — § **Reflect complete** + **Backlog** (testID Ads, удаление `SortSelectWithSearch`). Дальше: **`/archive`** снапшот эпика.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-9):** чеклист эпика (три поверхности → **`SortingModalConnected`**, testID-префиксы, Jest по sort/modal/ads/payments/home); **`cursor-update-proposal-satib-feature-sort-unification-2026-04-12-fs9.md`**. Security-check: **`expo-router`** не в **`satib/**/*.ts(x)`**. Gate: **`pnpm --dir satib exec jest`** — **`components/Feature/sort`**, **`SortingModal`**, **`SearchableListModal`**, **`modal-fixtures.smoke`**, **`screens/Payments`**, **`screens/HomeSubcategories`**, **`screens/advertisement-screen`**, **`screens/Home/__tests__/Home.connected.test.tsx`** — **40**/40 suites, **211**/211 tests passed. Эпик **FS-0…FS-9** закрыт по плану; дальше: **`/reflect`** → опционально **`/archive`**.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-8, уточнение):** **`SortSelectOption`** в **`sortChoice.types`** как база **`SortChoiceOption`**; Advertisement / типы экрана — **`SortSelectOption`** из **`@/components/Feature/sort`**; **`SortSelectWithSearch`** — JSDoc **`@deprecated`** + barrel; **`modal-data-map.md`** — секция Legacy. Security-check: **`expo-router`** не в **`satib/**/*.ts(x)`**. **Security check passed before build.** Gate: **`pnpm --dir satib exec jest`** (**`components/Feature/sort`**, **`modal-fixtures.smoke`**, **`screens/advertisement-screen`**) — **22**/22 suites, **115**/115 tests. Дальше: **FS-9**.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-7):** **`useHomeCustomText`** — **`buildHomeSubcategoriesSortChoiceOptions`**; **`homeSubcategoriesSortRowIcons.tsx`** (**`withHomeSubcategoriesSortRowIcons`**, **`homeSubcategoriesSortOptionSymbolName`**) + **`homeSubcategoriesSortRowIcons.test.ts`**; **`HomeSubcategories.connected`** — **`useTheme`**, иконки строк модалки, **`selectedId`**, **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`**, **`HOME_SUBCATEGORIES_FEED_SORT_ID.RESET`**; **`HomeSubcategories.constants`** — алиасы к **`HOME_SUBCATEGORIES_FEED_SORT_ID`**; **`Home.connected.test`** — **`AppRestyleProvider`**; **`modal-data-map.md`**. Security-check: **`expo-router`** не в **`satib/**/*.ts(x)`**. **Security check passed before build.** Gate: **`pnpm --dir satib exec jest components/Feature/sort screens/HomeSubcategories/__tests__/Home.connected.test.tsx`** — **4**/4 suites, **18**/18 tests passed. Дальше: **FS-8** (deprecate **`SortSelectWithSearch`**, smoke).

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-6):** **`Payments`**: убран **`SortSelectWithSearch`**; **`Pressable`** триггер **`payments-filter`** + **`SortingModal`**; **`buildPaymentsLedgerSortChoiceOptions`** + **`SORT_SURFACE_OPTION_TEST_ID_PREFIX['payments-ledger']`**; **`Payments.types`** — **`SortChoiceOption`**, **`sortModalVisible`**, **`sortModalCloseLabel`**, **`closeButtonTestID`** из префикса; **`Payments.screen.test`** / **`Payments.integration.fixture`** / **`Payments.connected.test`**; RNTL — **`jest.mock('@/components/Modal')`**. Security-check: **`expo-router`** / **`useRouter(`** не в **`satib/**/*.ts(x)`**. **Security check passed before build.** Gate: **`pnpm --dir satib exec jest screens/Payments`** — **2**/2 suites, **9**/9 tests passed. Дальше: **FS-7** (HomeSubcategories билдер).

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-5):** **`AdvertisementSortModalConnected`** → **`SortingModalConnected`**; **SymbolView** в **`SortingOptionItem.icon`**; **`SortingModal`** — **`selectedId`**, **`optionTestIDPrefix`**, **`closeButtonTestID`**; **`${testIDPrefix}-option-${id}`** сохранён; удалён **`AdvertisementSortModal.screen.tsx`**, снят экспорт **`AdvertisementSortModalScreen`**. Security-check: в **`satib/`** нет **`expo-router`**. **Security check passed before build.** Gate: **SortingModal** + **modal-fixtures.smoke** + **`Advertisement.screen.test`** — **4**/4 suites, **15**/15 tests passed.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-4):** **`satib/components/Feature/sort/sortSurface.builders.ts`** — чистые билдеры **`SortChoiceOption[]`** для **home-subcategories-feed** / **advertisement-catalog** / **payments-ledger** (лейблы снаружи, без Lingui); константы id (**`HOME_SUBCATEGORIES_FEED_SORT_ID`**, **`ADVERTISEMENT_CATALOG_SORT_ID`**, **`PAYMENTS_LEDGER_SORT_ID`**) и **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** (`Record<SortSurfaceKind, string>`); реэкспорт из **`index.ts`**; **`sortSurface.builders.test.ts`**. Security-check: в **`satib/`** нет **`expo-router`**. **Security check passed before build.** Gate: **`pnpm --dir satib exec jest components/Feature/sort`** — **2**/2 suites, **7**/7 tests passed. Дальше: **FS-5** (`AdvertisementSortModal`).

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-3):** цепочка **`SortingModalConnected` → `SearchableListModalConnected`**: **`SearchableListModal`** — optional **`emptyTitle`**, **`emptyDescription`**, **`retryLabel`** в types/connected/screen (**ModalState**); **`SortingOptionItem`** / **`SortChoiceOption`** — **`subtitle`**, **`disabled`**, **`icon`**, **`keywords`**; connected маппинг в **`SearchItem`** + **`loading`**, **`errorText`**, empty/retry; **`SortingModal.screen`** — **`ModalOptionRow`** с leading/subtitle/disabled; fixtures **`WithOptionIcon`**, integration test на иконку. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib exec jest components/Modal/SortingModal components/Modal/SearchableListModal`** — **6**/6 suites, **25**/25 tests passed (**SortingModal.integration** — предупреждение **act** от **VirtualizedList**, не fail). Дальше: **FS-4**.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (FS-2):** scaffold **`satib/components/Feature/sort/`** — `sortChoice.types.ts` (`SortSurfaceKind`, `SortChoiceOption`, `SortSurfaceIntegration`), **`sortSurface.factories.ts`** (`isSortSurfaceKind`, `createSortSurfaceIntegration`, registry + **`clearSortSurfaceRegistry`**), **`index.ts`**, unit **`sortSurface.factories.test.ts`** — **3** passed. Security-check: в **`satib/`** нет **`expo-router`**. **`pnpm exec tsc --noEmit`** в рабочей копии — pre-existing ошибки вне этой фазы (не блокер FS-2). Дальше: **FS-3**.

- 2026-04-12 — **`/build` `satib-feature-sort-unification-2026-04-12` (фаза FS-0, FS-1):** hub **`memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`** + **`modal-data-map.md`** (карта трёх surfaces; зафиксировано: **`SortingModalConnected` → `SearchableListModalConnected`**, не `SortingModalScreen`); **reflection** `memory-bank/reflection/reflection-sort-modals-as-is-2026-04-12.md`; **`tasks.md`** — FS-0/FS-1 **[x]**, уточнён FS-3 и строка Technology. Код `satib/` не менялся. Gate: N/A (доки). Дальше: **FS-2** scaffold `satib/components/Feature/sort/`.

- 2026-04-12 — **`/archive` `cta-button-molecule-factories-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T2220-cta-button-molecule-factories-2026-04-12/README.md`** (+ reflection/cursor/tasks/progress excerpts); **`tasks.md`** — § **Reflect complete** + **Previous Tasks**; **Backlog** — опциональный хук **`usePressableAccessibilityProps`** `[discovered-by: archive 2026-04-12]`. Дальше: **`/van`** или follow-up эпики (**HSS** / **MRM** / **ML**).

- 2026-04-12 — **`/reflect` `cta-button-molecule-factories-2026-04-12`:** reflection + cursor proposal (Level 1, без нового ADR); канон CTA — **`adr-20260325-cta-button-ui-kit`**. Дальше: опционально **`/archive`** для снапшота или продолжение эпиков из **`tasks.md`**.

- 2026-04-12 — **`/build` CtaButton (review polish):** **`isDisabled`** = **`a11yProps.disabled`** (один источник с **`createCtaButtonAccessibilityProps`**); **`activityIndicatorExtraProps`** — **`useMemo([resolvedLoaderTrack])`**; типы **`CtaButtonRenderPlan*`** / **`CtaButtonAccessibilityInput`** → **`CtaButton.types.ts`** + реэкспорт из **`ctaButtonRenderPlan`/`ctaButtonAccessibility`**; **`index.ts`** — **`createCtaButtonColors`** и новые типы. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib test --testPathPattern='CtaButton|ctaButtonCatalog|ctaButtonSize|ctaButtonRender|ctaButtonAccessibility'`** — **33** passed.

- 2026-04-12 — **`/build` CtaButton (Nice-to-have follow-up):** слоты и **`ActivityIndicator`** — **`accessible={false}`** (без **`accessibilityElementsHidden`** / **`importantForAccessibility`**, чтобы RNTL видел **`testID`/текст**); **`getSizeTokens`** — явный **`case 'm'`**, **`default`** → **`assertNeverCtaButtonSize(size)`**. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib test --testPathPattern='CtaButton|ctaButtonCatalog'`** — **18** passed.

- 2026-04-12 — **`/build` CtaButton (review Nice-to-have):** **`Typography`** — **`accessible={false}`** (один узел a11y с ярлыком на **`Pressable`**); RNTL — **`queryAllByLabelText`** длина **1**; **`getCtaButtonColors`** — **`CtaButtonPaletteVariant`**, **`normalizeCtaButtonVariant`** исчерпывающий **`switch`** + **`assertNever`**; link **`bg`/`bgPressed`** → **`colors.ctaGhostBg`**; **`index.ts`** — реэкспорт **`getCtaButtonColors`** и типа **`CtaButtonPaletteVariant`**. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib test --testPathPattern='CtaButton|ctaButtonCatalog'`** — **17** passed.

- 2026-04-12 — **`/build` CtaButton (pipeline TASK-001…004):** тесты → **`__tests__/`** (`CtaButton.test.tsx`, **`ctaButtonCatalog.test.ts`**), фикстура Cosmos → **`__fixtures__/CtaButton.fixture.tsx`** (удалены дубликаты **`*Pressed`** + комментарий); тип **`CtaButtonColors`** перенесён в **`CtaButton.types.ts`**, реэкспорт из **`index.ts`**; **`getCtaButtonColors`** — **`normalizeCtaButtonVariant`** без мутации параметра; **`CtaButton`** — **`accessibilityLabel={accessibilityLabel ?? label}`**; RNTL — слоты, **`fullWidth`/`flex`**, дефолтный a11y label. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib test --testPathPattern='CtaButton|ctaButtonCatalog'`** — **15** passed.

- 2026-04-12 — **`/build` CtaButton (review queue):** **`s(16)`/`s(10)`** в фикстче; **`CtaButtonFixtureSection`** + **`testID`** на секции **`AllVariants`**; **`CtaButton`** — **`accessibilityLabel`/`accessibilityHint`**, **`activityIndicatorExtraProps`**, JSDoc **`getSizeTokens`** / **`getCtaButtonColors`**; RNTL — проброс **`accessibilityLabel`**. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib exec jest components/Molecules/CtaButton/CtaButton.test.tsx`** — green.

- 2026-04-12 — **`/build` CtaButton Cosmos (pipeline TASK-002):** `CtaButton.fixture.tsx` — **`AllVariants`** `ScrollView` **`contentContainerStyle`** через **`useMemo` + `StyleSheet.create`** (фон `backgroundSurface` без инлайн-объекта в JSX); удалён неиспользуемый ключ **`styles.list`**. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib exec jest components/Molecules/CtaButton/CtaButton.test.tsx`** — green.

- 2026-04-12 — **`/build` `home-subcategories-sort-modal-product-backend-2026-04-12`:** **`mapHomeSubcategoriesSortIdToPublicSort`** + **`useHomeAdsData`**; модалка **`date_desc`/`date_asc`/`popular`→`views_desc`** + **Сбросить**; **`isHomeSubcategoriesSortAppliedToQuery`** через маппер; убран **`toSortedItems`** (рекомендации = порядок API); **HSS-0** — spike в **`backend-handoff-search-ads-query-2026-04-10.md` §3** (нет `price_*` в типе); **`Home.connected.test`** — mock **`useFocusEffect`**. Lingui **extract/compile**. Gate: Jest на 5 файлах HomeSubcategories — **31** passed. Дальше: **`/reflect`**; follow-up — **`translate:en`** и др. для **11** missing в non-ru после extract; пункты «по цене» после расширения OpenAPI.

- 2026-04-12 — **`/build` `menu-location-picker-local-filter-ads-2026-04-12`:** экран **`MenuLocation`** (Triple Split) + **`userAdLocationPreference`** (`createSyncStorage`, статический каталог **Option 2**), меню → навигация; **`HomeSubcategories.connected`** — `useFocusEffect` + merge **`location`** из сохранённого города; handoff **`backend-handoff-search-ads-query-2026-04-10.md` §10**. Jest: **`userAdLocationPreference*.test`**, **`MenuHome.connected.test`**. Lingui **extract/compile** (8 missing в non-ru JSON — как после extract). Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm test -- userAdLocationPreference MenuHome.connected`** — green. Дальше: **`/reflect`**; follow-up — полный **`pnpm test`**, переводы **en/kk/uz/tg** для новых ключей, API-иерархия вместо static catalog.

- 2026-04-12 — **`/reflect` `menu-subcategory-navigate-home-subcategories-2026-04-12`:** reflection + cursor proposal (Level 1, без ADR); Backlog — UX **Back** после меню→**`HomeSubcategories`**. Дальше: опционально **`/archive`**.

- 2026-04-12 — **`/build` `menu-subcategory-navigate-home-subcategories-2026-04-12`:** **`navigateToHomeSubcategoriesFromMenu`** (`rootNavigationRef` + `CommonActions.navigate` → `App` → `Home` → **`HomeSubcategories`**); **`MenuSubcategory.connected`** — CTA «Показать объявления» вызывает helper с **`subcategoryId`/`subcategoryTitle`**. Jest: **`navigateToHomeSubcategoriesFromMenu.test.ts`** (ready / empty id / happy path). Security-check: в **`satib/`** нет **`expo-router`**. Дальше: **`/reflect`** (Level 1) при необходимости; ручной smoke Back — см. **`tasks.md`** MS-HS-4 note.

- 2026-04-12 — **`/build` (verify, без нового кода):** контекст **`tasks.md`** — **`marketing-requisites-map-yamaps-2026-04-12`** уже закрыт (**MRM-1…MRM-8** ✅). Security-check: в **`satib/`** нет **`expo-router`** / **`useRouter(`**. Gate: **`pnpm --dir satib test`** — полный прогон — green. **`activeContext.md`** — фокус снят с «ожидается /build по MRM»; дальше **`/reflect`** / **`/archive`** по marketing map или выбор пункта из § **Active Tasks** / **Backlog** (**SS-A4** ручной smoke, **CH-M9**, и т.д.).

- 2026-04-12 — **`/build` `marketing-requisites-map-yamaps-2026-04-12`:** **`MarketingMapBlock`** — ветка **`YaMap` + маркер + `MapPriceBubbleMarker`** при **`useYandexMap`** и finite **`latitude`/`longitude`**; иначе заглушка. **`useMarketingMapYandexInit`** + демо **`MARKETING_MAP_DEMO_MOSCOW_CENTER`**; VM/connected/view для **OurCompany / Contacts / About**; **`nestedScrollEnabled`** на скроллах. Фикстуры: **`AboutView.integration.fixture`** — **`useYandexMap: false`**; **`MarketingMapBlock.fixture`** — **`YandexPreview`**. Security-check: в **`satib/`** нет **`expo-router`**. Gate: таргетные Jest (MarketingMapBlock, OurCompany, About, Contacts) — green; **`pnpm --dir satib test`** — полный прогон — green. Ручной smoke карты на устройстве — вне автоматизации (**MRM-8** follow-up при QA Android).

- 2026-04-12 — **`/archive` `menu-language-row-trailing-locale-2026-04-12`:** immutable snapshot **`memory-bank/archive/2026-04-12T2130-menu-language-row-trailing-locale/README.md`** (+ reflection/R&D/cursor/tasks/progress excerpts); **`tasks.md`** / **`activeContext.md`** синхронизированы.

- 2026-04-12 — **`/reflect` `menu-language-row-trailing-locale-2026-04-12`:** reflection + cursor proposal; Level 1 — без нового ADR (канон deps — **ADR-20260411**); Backlog — muted стиль для **`SettingsActionRow.value`**.

- 2026-04-12 — **`/build` `menu-language-row-trailing-locale`:** строка **«Язык»** в **`MenuHome.connected`** — trailing **`value`** = **`locale.toUpperCase()`** (уже поддержано **`SettingsActionRow`**); **`locale`** в deps **`useMemo(blocks)`**; RNTL — проверка **`RU`** для дефолтной локали. Security-check: в **`satib/`** нет **`expo-router`**. Gate: **`pnpm --dir satib test`** `MenuHome.connected.test.tsx` — green.

- 2026-04-12 — **`/reflect` `satib-lingui-json-catalogs-runtime-2026-04-12`:** JSON-каталоги Lingui (`@lingui/format-json`), скрипты MT + **`fix-locale-translation-entities`**, **`mutableMessages`** перед **`i18n.load`**, снят **`pseudoLocale: 'ru'`**, **`linguiMemoDeps`** в **`MenuHome`** и **`i18n.locale`** в **`Payments`** `searchSummaryText`. Артефакты: **reflection** + **ADR** `adr-20260412-lingui-json-catalogs-metro-runtime.md` + **R&D** `rnd-satib-lingui-catalog-format-and-translation-2026-04-12.md` + **cursor proposal**; **`tasks.md`** § Reflect complete (2026-04-12) + § **Backlog** (MT review, lint hygiene); **`decisionLog.md`**, **`activeContext.md`**, **`systemPatterns.md`** (Lingui compile/runtime).

- 2026-04-11 — **`/build` (CI smoke):** **`pnpm --dir satib exec expo config --type public`** — OK; **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green; security-check — в **`satib/`** нет **`expo-router`** / **`useRouter(`**. **Security check passed before build.**

- 2026-04-11 — **`/build` `satib-screens-inline-modals-isolation-2026-04-09` (housekeeping):** в **`memory-bank/tasks.md`** удалён дубликат черновика **INLINE-MODALS-M2** `[ ]` (оставлена каноническая версия **[x]**); родительский эпик **screen-local модалки** — **[x]** (M1–M5 уже отражали **N/A** переносов). Security-check — без **`expo-router`** в **`satib/`**; **`pnpm --dir satib test`** — **364/364**, **1572/1572** — green. **Security check passed before build.**

- 2026-04-11 — **`/build` (регрессия):** повторный security-check — в **`satib/`** нет **`expo-router`** / **`useRouter(`**; **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green. **Security check passed before build.** Эпик **`lingui-locale-list-extraData-wave2-2026-04-11`** по-прежнему закрыт в **`tasks.md`** — новых микротасок из этой очереди нет.

- 2026-04-12 — **`/build` (верификация, без нового кода):** контекст **`tasks.md` / `activeContext.md`** — эпик **`lingui-locale-list-extraData-wave2-2026-04-11`** уже закрыт (**L18-W2-1…5**). Security-check: в **`satib/`** нет **`expo-router`** / **`useRouter(`**; критичных сигналов нет. Gate: **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green. **Security check passed before build.** Дальше по playbook: опционально **`/reflect`** для wave 2 или выбор следующего пункта из § **Active Tasks** / **Backlog** (например **`satib-screens-inline-modals-isolation-2026-04-09`** — **INLINE-MODALS-M2**).

- 2026-04-12 — **`/build` `lingui-locale-list-extraData-wave2-2026-04-11` — L18-W2-4 + L18-W2-5 (CreateListing + Home + verify):** `CharacteriscticWizard/screen`, `MapsSelectWizard/connected`, `HomeHeroCarousel`, `BlocksSectionList` — **`useLingui` + `extraData={i18n.locale}`**; **`CharacteriscticWizard`** — **`i18n.locale`** в deps **`renderItem`**; RNTL — **`LinguiProvider`** в **`MapsSelectWizard.connected.test`**, **`HomeHeroCarousel.test`**. Gate: **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green. Коммит: **`fix(i18n): extraData locale on CreateListing lists, HomeHero, BlocksSectionList — L18-W2-4`**.

- 2026-04-12 — **`/build` `lingui-locale-list-extraData-wave2-2026-04-11` — L18-W2-3 (Settings + modals):** `SettingsFlatListScreen`, `NotificationsSettingsView`, `SearchableListModal.screen`, `CategoryTreeSearchModal.screen`, `CategoryFiltersMapPickerExploreModal`, `CategoryFiltersMapPickerLocationModal` — **`useLingui` + `extraData={i18n.locale}`**; RNTL — **`LinguiProvider`** в **`SettingsFlatListScreen.test`**, **`SearchableListModal.screen.test`**, все деревья в **`CatalogSelectWizardView.step.test`**. Gate: **`pnpm --dir satib test`** — green.

- 2026-04-12 — **`/build` `lingui-locale-list-extraData-wave2-2026-04-11` — L18-W2-2 (Chat):** `ChatDialogMessagesList` — **`useLingui` + `extraData={i18n.locale}`**; провайдер в фикстурах/тестах уже был — без правок. Gate: Jest `screens/ChatDialog` + **`cc-w4-wave4.fixture.test`** — green.

- 2026-04-12 — **`/build` `lingui-locale-list-extraData-wave2-2026-04-11` — L18-W2-1 (Details):** `ListingDetailsContent` / `ListingDetailsMainSection` / `ListingDetailsHeroSection` — **`useLingui` + `extraData={i18n.locale}`**; **`ListingDetailsContent`** — **`i18n.locale`** в deps **`renderSectionItem`**; **`Details.screen.test`** — **`LinguiProvider`** в **`renderDetails`**. Gate: **`pnpm --dir satib test`** — green.

- 2026-04-11 — **`/archive`:** **`lingui-locale-realtime-reactivity`** — immutable snapshot `memory-bank/archive/2026-04-11T2100-lingui-locale-realtime-reactivity-2026-04-11/README.md` (reflection/ADR/R&D/cursor/tasks excerpt/progress excerpt). **`android-details-ui-parity`** — `memory-bank/archive/2026-04-11T2115-android-details-ui-parity-2026-04-11/README.md` (+ **R&D** `rnd-android-details-ui-parity-2026-04-11.md`, reflection). **`tasks.md`**, **`activeContext.md`**, **`decisionLog.md`** синхронизированы; § **Backlog** — `[discovered-by: archive 2026-04-11]`.

- 2026-04-11 — **`/archive` `color-theme-accessibility-skill-device-phase-2026-04-11`:** immutable snapshot **`memory-bank/archive/2026-04-11T2125-color-theme-accessibility-skill-device-phase-2026-04-11/README.md`** (+ reflection/cursor proposal snapshots). Канон reflection/cursor остаётся в `memory-bank/reflection/`; Jest не применим (документация).

- 2026-04-11 — **`/reflect` `color-theme-accessibility-skill-device-phase-2026-04-11`:** reflection + cursor proposal; расширение скилла **фаза 4 — Devices** (мультидевайс QA). Код `satib/` не менялся; ADR/R&D не требуются (Level 1).

- 2026-04-11 — **`/reflect` `android-16kb-page-size-elf-alignment-expo-rn-2026-04-11` (phase 1):** reflection + cursor proposal; эпик в Backlog остаётся **`[partial]`** (AAB / bumps `.so` / опц. `buildReactNativeFromSource`). ADR не создавался (Level 1 toolchain).

- 2026-04-11 — **`/reflect`:** **`lingui-locale-realtime-reactivity`** + **`android-details-ui-parity`** — reflection/ADR/R&D/cursor; далее закрыто **`/archive` 2026-04-11** (см. первую строку `progress.md` за эту дату).

- 2026-04-11 — **`/build` `lingui-locale-realtime-reactivity` (тесты после `useLingui` в списках):** дубль **`LinguiProvider`** в **`cosmos-scenarios-advertisement.fixture.test.tsx`**; порядок импортов в **`HomeOffersGrid.test.tsx`** / **`HomeFeaturedHorizontal.test.tsx`**. Gate: **`pnpm --dir satib test`** — **364/364**, **1572/1572** — green.

- 2026-04-11 — **`/build` `lingui-locale-realtime-reactivity` — LI18N-DX:** **`satib/i18n/linguiMemoDeps.ts`** (`linguiMemoDeps(i18n)` → `[i18n, i18n.locale]`) + **`linguiMemoDeps.test.ts`**; канон задокументирован в **`memory-bank/systemPatterns.md`** (раздел Lingui + memo deps). ESLint — не добавляли. Gate: **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green.

- 2026-04-11 — **`/build` `lingui-locale-realtime-reactivity` — acceptance (полный Jest):** **`pnpm --dir satib test`** — **363/363** suites, **1571/1571** tests, **~39 s** — green. Закрывает критерий плана «`pnpm --dir satib test` зелёный» сверх выборочных gate ранее в сессии.

- 2026-04-11 — **`lingui-locale-realtime-reactivity` — LI18N-DX:** **`extraData={i18n.locale}`** на списках (Reviews hub body, Favorites `WrapperFlatList`, Payments, Notifications SectionList, `AdvertisementList`, Home grids/carousel, CategoryFilters, Chats) + **`ScrollPaginatedFlatList`** объединяет caller **`extraData`** с **`i18n.locale`**; RNTL/Cosmos — обёртка **`LinguiProvider`** где нужно. Gate: **`pnpm --dir satib test`** — green.

- 2026-04-11 — **`/build` `lingui-locale-realtime-reactivity` (LI18N-D1–D4 + T1):** во всех оставшихся `useMemo`/`useCallback` с Lingui добавлен **`i18n.locale`** в deps (в т.ч. `useCreateListingCustomText`, `useReviewsHubFlow`, connected Favorites/Payments/MenuHome/…, `useAdvertisementSortLabels` с **`Pick<I18n, '_' | 'locale'>`**). Тест **`useHomeCustomText.test.tsx`**: `ru` → `en`, заголовок **Главная**/**Home**. Gate: `jest useHomeCustomText` + `useAdvertisementSortLabels` + `Reviews.connected` + `Favorites.integration` — green.

- 2026-04-11 — **`lingui-locale-realtime-reactivity` — LI18N-D2:** `useCreateListingCustomText` — без изменений (deps уже **`[i18n, i18n.locale]`**); **`useReviewsHubFlow`** — **`i18n.locale`** добавлен в deps **`summaryReviewsCountLabel`** и **`overlayCopy`**. Gate: **`pnpm --dir satib test`** — green.

- 2026-04-11 — **`lingui-locale-realtime-reactivity` — LI18N-D1:** во всех перечисленных в `tasks.md` хуках кастомного текста зависимости `useMemo` расширены до **`[i18n, i18n.locale]`**, чтобы копи пересчитывались при смене локали без перезапуска.

- 2026-04-11 — `/build` **security-check:** быстрый поиск по `satib/` — `expo-router` / `useRouter` / явные секреты в коде не найдены; критичных сигналов нет. **Security check passed before build.**

- 2026-04-11 — **`android-details-ui-parity` (Details iOS/Android):** молекула **`ListingDetailsRatingStars`** (SVG, токены `listingDetailsStar*`), **`ListingDetailsSellerSection`** — строка отзывов на **`listingDetailsReviewsInteractiveLabel`** (без link-blue/underline), **`restyleTheme`** — новые **`listingDetailsReviewsInteractiveLabel`**, **`listingDetailsLeaveReviewCtaLabel`**, **`listingDetailsStarOff`** → secondary; **`Details.screen`** — `actionGlyphTint` + android-иконки share/favorite; **`AppHeader`** — учёт **`backgroundColor`** / **`actionGlyphTint`**; **`AppHeaderRightActions`** — токены плиток/бейджей вместо hex; **`ListingDetailsContent`** — `gap` секций; Cosmos **`ListingDetailsContent.fixture`** — вариант **Dark**; hub **`memory-bank/features/android-details-ui-parity/README.md`**, ADR **`adr-20260411-listing-details-ui-tokens.md`**. Gate: **`pnpm --dir satib test`** — green.

- 2026-04-11 — `/build` — **Android 16 KB (phase 1, R&D `rnd-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11`):** **`satib/plugins/withAndroidNdk16kPageSize.js`** (Gradle props → **`ndkVersion=28.0.13004108`**) + регистрация в **`satib/app.config.ts`** — при **`expo prebuild`** в сгенерированный **`android/gradle.properties`** попадёт NDK r28 (каталог `satib/android` в git не трекается). Gate: **`pnpm exec expo config --type public`** в `satib/` — OK. Дальше: **`expo prebuild`** / EAS **`assembleRelease`** + APK Analyzer / bumps предсобранных `.so` (**Option 2** из R&D).

- 2026-04-11 — `/build` — **satib splash:** `splash-icon.png` пересобран из **`ic_launcher-web.png`** (1024×1024), как **`icon.png`** — единый кадр на нативном splash (светлый `#ffffff` и тёмный `#121212` в плагине `expo-splash-screen`). Gate: `expo config --type public` — OK.

- 2026-04-11 — `/build` — **satib iOS app icon:** `satib/assets/images/icon.png` заменён на **`easyappicon-icons-1775839689644/android/ic_launcher-web.png`** (композитный лаунчер, как на Android home), ресайз **1024×1024** (`sips`); ранее `icon.png` совпадал с **`playstore-icon.png`** (другая композиция → на iOS выглядело «не так»). Gate: `expo config --type public`, Jest `createProfileLogoutHandler` — OK. После установки на устройство нужен **чистый билд** / удаление приложения, чтобы сбросить кэш иконки.

- 2026-04-11 — `/build` — **регрессия satib (без смены кода):** `pnpm exec expo config --type public` — OK; **`pnpm exec jest screens/Profile/domain/__tests__/createProfileLogoutHandler.test.ts`** — **3/3** green. Эпик splash без правок; **SS-A4** по-прежнему только вручную на устройстве/EAS.

- 2026-04-11 — `/build` — **`satib-splash-bootsplash-launch-2026-04-10` (очередь post-`/plan`):** **SS-ASSET** — верификация без копирования: **SHA256** `easyappicon-icons-1775839689644/android/playstore-icon.png` **≡** `satib/assets/images/icon.png` **≡** `splash-icon.png`; `ic_launcher_background` **#ffffff** ≡ `app.config.ts` adaptiveIcon; **`favicon.png`** отличается от master (не трогали). Gate **`pnpm --dir satib exec expo config --type public`** — OK. **SS-A4** — не выполнялся (нужен физический Android 12+ / iOS или EAS preview + строка pass/fail в progress). **`pnpm --dir satib exec tsc --noEmit`** — exit **2** (существующие ошибки в Details/Home/Payments тестах/fixtures), вне scope splash.

- 2026-04-11 — `/plan` — **`satib-splash-bootsplash-launch-2026-04-10`:** в **`tasks.md`** добавлен блок **`/plan` 2026-04-11** — очередь **SS-A4** (device/EAS smoke: splash light/dark, Android notification icon, iOS app icon), **SS-ASSET** (re-import из `easyappicon-icons-*` по маппингу R&D addendum + `expo config`), **SS-B1** (bootsplash — опционально). RFC не требуется до Волны B.

- 2026-04-11 — `/build` — **`satib-splash-bootsplash-launch-2026-04-10`** (post-**`/rnd`**): зафиксирована рекомендация **Option 1** — `memory-bank/creative/rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md`; **SS-B1** (`react-native-bootsplash`) не внедряется без явного продукта + **ADR**. Регрессия: Jest `createProfileLogoutHandler.test.ts` — **green**; `pnpm exec expo config --type public` в `satib/` — OK. Изменений коду splash / logout в этой сессии нет.

- 2026-04-10 — `/archive` — **`crystal-theme-nav-canvas-contacts-a11y-2026-04-10`:** immutable snapshot **`memory-bank/archive/2026-04-10T1840-crystal-theme-nav-canvas-contacts-a11y-2026-04-10/`** (README + reflection/ADR/R&D/cursor/tasks/progress excerpts); **`tasks.md`** — помечено *(ARCHIVED)*; **`activeContext.md`** — снят активный reflect-фокус по этой задаче.

- 2026-04-10 — `/reflect` — **`crystal-theme-nav-canvas-contacts-a11y-2026-04-10`:** reflection + **ADR** `adr-20260410-crystal-theme-navigation-canvas-alignment.md` + **R&D** `rnd-crystal-theme-nav-canvas-contacts-a11y-2026-04-10.md` + **cursor proposal**; **`tasks.md`** § Reflect complete + **Backlog** (миграция остатков `HOME_HEADER_CHROME_BG`, синхрон RN Navigation theme); **`decisionLog.md`**, **`activeContext.md`**. Суть: канвас стеков и `AppWrapper` на **`backgroundRegular`**, SMS-экраны, **`PhoneField`** (`lightColor`/`darkColor`), маркетинг контактов на токенах **`marketingContacts*`**.

- 2026-04-10 — `/build` — **`createProfileLogoutHandler`:** подтверждено `try / catch` вокруг `logoutRemote` + `finally` → `shouldClearTokens` / `clearTokens` (без unhandled rejection при сетевой ошибке); тест **`bearer: clears tokens even if logoutRemote fails`** дополнен явным **`expect(shouldClearTokens).toHaveBeenCalledTimes(1)`**. Gate: Jest suite файла — green.

- 2026-04-10 — `/build` — **Jest green (satib):** `listingWizardState.test` — ожидания под `LISTING_WIZARD_STEP_COUNT === 8`; `createProfileLogoutHandler` — `catch` вокруг `logoutRemote` (без unhandled rejection); `AvatarUpload.hook.test` — мок picker как `{ uri, assetId }` + вызов `onUriChange` с meta; **`AppStateSurface`** — `action={retryAction}` для `status === 'empty'` (кнопка «Обновить» на глобальном empty Home); Home/HomeSubcategories/cosmos — testID **`screen-overlay-*`**, `emptyActionTestID`, фикстура аккордеона без карусели; Settings checkbox cosmos — **`withAppProviders`**. Gate: **`pnpm -C satib test`** — green.

- 2026-04-10 — `/build` — **`satib-splash-bootsplash-launch-2026-04-10` (Волна A, SS-A1–A3):** easyappicon ассеты в `satib/assets/images` (`icon`/`splash`/`favicon` из `playstore-icon.png`; adaptive foreground из `ic_launcher_foreground.webp`; `notification-icon.png` + monochrome derived); `satib/app.config.ts` — **`expo-splash-screen`** plugin (light + dark `#121212`), **`expo-notifications`** (`icon`, `color` `#E6F4FE`), adaptive **`backgroundColor` `#ffffff`** без `backgroundImage`; `pnpm exec expo config --type public` OK. Полный **`pnpm test`**: **9** failed suites / **18** tests (в т.ч. `Chats.connected`) — **вне scope** этого изменения. Follow-up: smoke на устройстве / EAS; **SS-B1** bootsplash — опционально.

- 2026-04-10 — `/build` — **`chat-dialog-local-message-search-build-2026-04-10`:** локальный поиск по **`flatMessages`** (`filterMessagesByLocalSearch` + `chatDialogMessageSearch.test.ts`); основной **`useInfiniteQuery`** — `queryKey` без `search`, **`getMessages`** без серверного фильтра; модалка — строки совпадений + «Нет совпадений…» (disabled) + «Очистить поиск»; выбор сообщения → **`scrollToMessageRequest`** + **`scrollToIndex`** в **`ChatDialogView`**; **`ChatDialogMessagesList`** — merge ref + **`onScrollToIndexFailed`** → **`scrollToOffset`**; Jest `ChatDialog|chatDialogMessageSearch`; **`lingui extract`/`compile`**. **`tasks.md`** — эпик **[x]**; подавление **`scrollToEnd`** после jump — не делалось (v1 follow-up при необходимости).

- 2026-04-10 — `/reflect` — **`listing-publish-persist-ux-hardening-2026-04-10`:** reflection + **ADR** `adr-20260410-listing-publish-partial-merge-and-ad-blocked-ux.md` + **R&D** `rnd-listing-publish-persist-ux-hardening-2026-04-10.md` + **cursor proposal**; **`tasks.md`** § Reflect complete + Backlog (guard редактирования blocked, код ошибки API); **`decisionLog.md`**; **`activeContext.md`**. Суть шипа: **`mergedUploadedById`** в **`blocked_upload_partial`**, **`persistHttpStatus`**, **`isAdBlockedApiError`**, **`StatusModal`** при 403 blocked, без дубля toast.

- 2026-04-10 — `/build` — **FU-PERSIST-1** (`files-upload-images` / OpenAPI ads): **`usePublishListing.publish`** — при **`blocked_upload_partial`** и **edit|republish** вызывается **`runPersistTail`** + toast «Не удалось загрузить часть фото…»; **`retryFailed`** — persist при partial для update; лог **`listingWizard.publish.upload_batch.partial_then_persist`**. **`buildUpdateAdDtoFromDraft`** — локальные фото без ref **не** блокируют PATCH (пропуск в **`photoOrder`**). Jest: **`usePublishListing.test.tsx`**, **`domain.buildUpdateAdDtoFromDraft.test.ts`** — green; **`lingui extract`/`compile`**.

- 2026-04-10 — `/archive` — **batch 2026-04-10:** иммутабельные снапшоты — `memory-bank/archive/2026-04-10T1600-home-subcategories-sort-toolbar-active-indicator-2026-04-10/README.md`, `…/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md`, `…/2026-04-10T1630-create-listing-edit-update-backend-sync-2026-04-10/README.md`; **`tasks.md`** — три эпика перенесены в § **Reflect complete (2026-04-10)**; Backlog — UX при 400 в ленте (`[discovered-by: archive 2026-04-10]`); RFC **Document links** — вторая ссылка Archive.

- 2026-04-10 — `/reflect` — **batch 2026-04-10:** reflections для **`home-subcategories-sort-toolbar-active-indicator`**, **`home-listings-sort-filter-backend-validation`** (+ cursor proposal), **`create-listing-edit-update-backend-sync`**; новый **ADR** `adr-20260410-create-listing-publish-retry-persist-tail.md`; обновлены **`decisionLog.md`**, **`tasks.md`** (ссылки reflect + backlog LIST rnd → `[x]`), **`activeContext.md`**.

- 2026-04-10 — `/build` — **`create-listing-edit-update-backend-sync-2026-04-10` — CL-US-M1…D1:** `usePublishListing` — **`runPersistTail`** (общий хвост create/update после медиа); **`retryFailed`** после успешного retry вызывает persist с **`fullUploadedById`** = `{ ...publishState.uploadedById, ...merge }`; guard **`merge_missing`**; Jest **`usePublishListing.test.tsx`** (retry → persist 1×, merge refs, persist failed → no success); handoff **`backend-handoff-ads-patch-photo-order-2026-04-10.md`**.

- 2026-04-10 — `/build` — **verify + `tsc` (HomeSubcategories fixture + хвосты монорепы):** `Home.integration.fixture.tsx` — типы `HomeViewModel` / `HomeViewProps` и явные типы в `setState` (вместо несуществующих `HomeSubcategoriesView*`); `createListingStep3Copy.ts` — `export default` для Cosmos registry; `cc-w4-wave4.fixture.test.tsx` — импорт `PushNotificationPromptModal.fixture` из `@/components/Modal/...`; `Details.integration.fixture.tsx` — удалён неиспользуемый `appRestyleThemeLight`/`L`; `useOptimisticFavorite.hybrid.test.tsx` — удалён неиспользуемый `useEffect`; `MenuHome.connected.tsx` — `screenBg = colors.backgroundRegular` (вместо объекта `HOME_SCREEN_BG`). Gate: `pnpm exec tsc --noEmit`, Jest `HomeSubcategories` (**49**), `cosmos/cc-w4-wave4.fixture.test` — green.

- 2026-04-10 — `/build` — **`home-subcategories-sort-toolbar-active-indicator-2026-04-10` — LIST-IND-M1…M4:** `isHomeSubcategoriesSortAppliedToQuery` (синхрон с `useHomeAdsData` new/old); `Home.connected` — выбор «Сбросить» → `selectedSortId = null`; `sortToolbarActive` → `HomeView` → `createHomeBlocksRenderers`; `SortToolbarActiveDot` (`highlightPrimary`) в `CtaButton.rightSlot`, `testID` `home-subcategories-sort-active-indicator`; `AppRestyleProvider` в `Home.integration.fixture` `WithProviders`; Jest: helper + `Home.screen` + `HomeBlocksRenderers` + `Home.connected` — green.

- 2026-04-10 — `/build` — **`home-listings-sort-filter-backend-validation-2026-04-10` — LIST-B1 (docs/client):** handoff `backend-handoff-search-ads-query-2026-04-10.md` — **§9** (матрица верификации, staging TBD на API); Jest `searchAdsListValidation.contract.test.ts` (400 `INVALID_SORT` → `parseSearchAdsListValidationError`); эпик в `tasks.md` — **[x]**.

- 2026-04-10 — `/build` — **`home-listings-sort-filter-backend-validation-2026-04-10` — LIST-M1…M6 (mobile slice):** `buildSearchAdsFilterParamsFromNormalizedQuery` + `stableSearchAdsFilterKey` + Jest; рейтинг «полный диапазон» **0–10** не сериализуется в query; `HomeSubcategories` `useHomeAdsData` — `listFilterParams` в вызовах `getAds`/`searchAds` и в **queryKey**; `pickNormalizedSearchQueryForParentListing` + `Home.connected` (`useSearch`); `parseSearchAdsListValidationError` + тесты; мок `useSearch` в `Home.connected.test`. Таргетный Jest: `api/ads`, `HomeSubcategories` — green. Остаётся **LIST-B1** (backend/sign-off).

- 2026-04-10 — `/build` — **`home-listings-sort-filter-backend-validation-2026-04-10` — LIST-A1:** добавлен `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` (таблица query, расширение фильтров из `SearchFilterPayload`, enum `sort`, 400 JSON, cursor+sort, чеклист backend); обновлён RFC `rfc-home-subcategories-ads-display-2026-04-09.md` (Document links + follow-up). Gate: docs-only; следующий шаг LIST-B1 / LIST-M1.

- 2026-04-09 — `/sync_rfc` — **MenuStack navigation:** RFC `memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md` создан и синхронизирован в `tasks.md` (микротаски **MENU-M1…M6**). Следующий шаг: `/build`.
- 2026-04-09 — `/build` — **MenuStack navigation (MENU-M1…M6):** добавлен nested `Menu` stack в `AppNavigator` + типы `MenuStackParamList` + `APP_ROUTER.Menu*`; в `Home` и `HomeSubcategories` добавлен action “Меню” рядом с уведомлениями; реализованы экраны `MenuHome`, `MenuCategory`, `MenuSubcategory`, `Placeholder`; добавлены Jest/RNTL тесты `screens/MenuHome` и `screens/Placeholder` — green.

- 2026-04-09 — `/build` — **HomeSubcategories (ревью → код):** экран типизирован как **`HomeSubcategories`**, guard **`categoryId` + goBack**; данные детей через **`getCategoryById` + `useHomeSubcategoriesCategoriesData`**; лента/featured в **`useHomeAdsData`** с **`scopeCategoryId`**; **`navigateToHomeSearchOrFilters`** принимает **`initialCategoryId`/`initialCategoryLabel`**; UI — **`HomeFeaturedHorizontal`** + кнопки сорт/фильтры (Lingui), **`SortingModalConnected`**, стили **`HomeBlocksRenderers.styles`**, локальный **`homeBlocksConfig`**, **`testID`** префикс **`home-subcategories-*`**, реэкспорт **`HomeSubcategoriesScreen`**. Gate: Jest `HomeSubcategories` + **`lingui extract`** — green.
- 2026-04-09 — `/build` — **Home → подкатегории → CategoryFilters:** `CategoryFiltersRouteParams.initialCategoryId`; **`findPathToCategoryId`** + префилл **`categoryPath`** в **`CategoryFilters.connected`**; **`CategoryFilters.wrapper`** — `reset(initialValues)` при появлении пути после загрузки дерева; **`HomeSubcategories`** — `getAds({ categoryId, limit: 1 })` через **`useQueries`**, скрытие пустых листов, навигация с **`initialCategoryId`**; **`getInitialValuesFromSearchQueries`** сохраняет **`defaults.categoryPath`**; утилита **`homeSubcategoriesFilterByAdsPresence`**. Gate: Jest `HomeSubcategories`, `homeSubcategoriesFilterByAdsPresence`, `searchFilters`, `CategoryFilters.fixture` — green.
- 2026-04-09 — `/build` — **Details pipeline (review→plan):** **`UseDetailsScreenDataResult`** в **`useDetailsScreenData`**; типы **`DetailsCustomTextResult`**, **`DetailsScreenOverlayMode`** перенесены в **`Details.types.ts`** (реэкспорт из **`buildDetailsOverlayMode`**); хук **`useDetailsMapBrowseRouteParams`** + вызов до раннего `return` в **`Details.connected`**. Gate: **`pnpm -C satib exec jest screens/Details`** — **9/9** suites, **30** tests green.
- 2026-04-09 — `/build` — **advertisement-screen TASK-002…006:** `useAdvertisementScreenCopy` + прокидывание **`listItemActionsCopy`**, **`myAdsEmptyStateCopy`**, **`modalsChromeCopy`** в view; **`AdvertisementScreenListItem`** / **`AdvertisementMyAdsListEmptyState`** / **`AdvertisementScreenModals`** без хардкода RU; **`UseAdvertisementScreenViewModelResult`**, JSDoc на **`sortAdvertisements`**; тесты хуков перенесены в **`hooks/__tests__/`**; **`advertisementScreenViewTestDefaults`**, **`useAdvertisementScreenCopy.test.tsx`**. **`lingui extract`/`compile`**. Gate: Jest `screens/advertisement-screen` — **97** green. Commit **`cf2cdd5`**.
- 2026-04-09 — `/build` — **Notifications + Details queue (N01–N02, D01, D02):** `NotificationFeedListRow` + **`export *`** из **`Notifications.types`**; **Details** — хуки до `return null`, **`useDetailsScreenData`** / favorites с **`enabled: isItemIdReady`**, guards в **`useOptimisticFavorite`** / **`useDetailsAskSellerFlow`**; типы **`DetailsChatPreviewLine`**, **`UseDetailsReportComplaintFlow*`** в **`Details.types.ts`**. Gate: **`pnpm -C satib exec jest screens/Notifications screens/Details`** — **63** tests green.
- 2026-04-09 — `/build` — **advertisement-screen pipeline TASK-001:** `AdvertisementScreenListItem` — переход на детали через **`APP_ROUTER.Details`** (вместо литерала **`'Details'`**); добавлен **`AdvertisementScreenListItem.test.tsx`** (mock `navigate`, ожидание route + **`itemId`**). Gate: **`pnpm -C satib exec jest`** по файлу теста — green.
- 2026-04-09 — `/build` — **AdvertisementCard TASK-002:** пользовательские строки вынесены в **`copy`** / **`AdvertisementCardCopy`**; хук **`useAdvertisementCardCopy`** (Lingui) + **`useAdvertisementCardCopy.test.tsx`**; фикстуры — **`ADVERTISEMENT_CARD_COPY_RU`**; **`AdvertisementList`** принимает **`cardCopy`**. **`lingui extract`/`compile`**, правки **`en.po`** (In moderation / Edit / Promote). Gate: Jest AdvertisementCard + cosmos advertisement scenarios + AdvertisementList fixtures path — green.
- 2026-04-09 — `/build` — **AdvertisementCard:** кнопка удаления в режиме модерации — отдельный **`testID`** `advertisement-delete-${id}` (раньше дублировался `advertisement-more-*`). Обновлены **`AdvertisementCard.test.tsx`**, **`cosmos-scenarios-advertisement.fixture.test.tsx`**. Gate: Jest `AdvertisementCard.test` + `cosmos-scenarios-advertisement.fixture.test` — green.
- 2026-04-09 — `/build` — **Notifications DX:** `useNotificationsCopy` → **`useNotificationsScreenCopy`** (`useNotificationsScreenCopy.ts`); Cosmos-фикстура — один файл **`Notifications.fixture.tsx`** (удалён re-export + `__fixtures__/`). Lingui extract/compile; Jest `screens/Notifications` — **33/33** green.
- 2026-04-09 — `/build` — **Notifications:** `pnpm -C satib exec jest screens/Notifications` — **33/33** green; оверлей ошибки загрузки ленты + retry — коммит **`68796d0`** (`feat(notifications): show feed load error overlay with retry`).
- 2026-04-08 — `/build` — **LW-CL-C1/C2:** микротаски переведены в **[x]** — DoD закрыт текущей реализацией (`uploadMediaBatch`, lock, `runListingAdMediaPhases`, `retryFailed`, publish-context, навигация «Назад» до Step3, persist domain). **`tasks.md`** + **`activeContext.md`**.
- 2026-04-08 — `/build` — **LAS closure (docs):** родительский чекбокс эпика **`listing-ad-submit-pipeline-unification-2026-04-08`** в **`tasks.md`** → **[x]**; **`activeContext.md`** синхронизирован (retry DRY уже в коде). Gate: **`pnpm -C satib exec tsc --noEmit`** + Jest `listingAdSubmit|runListingAdMediaPhases|usePublishListing` — зелёный.
- 2026-04-08 — `/build` — **LAS follow-up (retry DRY):** **`retryFailed`** делегирует **`runListingAdMediaPhases`** (те же порты, что и publish); добавлен **`computeRetryPublishMerge`** для корректного merge **`failedById`** (unsupported / partial / full success, в т.ч. id вне retry-множества). Jest: три unit-теста merge + **`usePublishListing`**. Backlog-пункт post-D1 по retry — снят.
- 2026-04-08 — `/build` — **LAS-D1** (`listing-ad-submit-pipeline-unification-2026-04-08`): **`runListingAdMediaPhases`** + **`mediaPorts`** / **`defaultListingAdMediaPorts`** (ensure, `buildUploadPlan`, `uploadMediaBatch`, cleanup); **`usePublishListing.publish`** делегирует медиа-фазу, сохранён порядок `upload_batch.done` → fail при partial batch. Jest: **`runListingAdMediaPhases.test.ts`** + **`usePublishListing`**. Gate: **`tsc`**, Jest `listingAdSubmit|usePublishListing`. **`tasks.md`** **LAS-D1** — **[x]**.
- 2026-04-08 — `/build` — **LAS (persist, A–C):** модуль **`listingAdSubmit/`** — **`runListingAdPersistPhase`**, порты, Jest; **`usePublishListing`** — persist после merge, toasts + **`runPersistPhase`** в deps; RFC **LW-CL** **C4**, **MA-RP**. **`tasks.md`** LAS-A1…C2 — **[x]**.
- 2026-04-08 — `/generate_rfc` — **`listing-ad-submit-pipeline-unification-2026-04-08`:** RFC `memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md` + hub + `contracts.md`; индекс `memory-bank/rfc.md`; ссылка в **`memory-bank/tasks.md`** § LAS. Дальше: **`/sync_rfc`** при необходимости выравнивания с LW-CL/MA-RP.
- 2026-04-08 — `/build` — **My Ads «Редактировать»:** убрана заглушка «В разработке» на карточке и в меню «⋯»; навигация в **`CreateListing`** с **`flowMode: 'edit'`**, **`initialStep: 0`**, гидратация из **`republishListItem`** (как republish), submit — **`PATCH`** (`updateAd`); CTA на шагах 6–7 — **«Сохранить изменения»** (Lingui + en «Save changes»). Файлы: `types.ts`, `CreateListingFlowStack`, `CreateListingFlowProvider`/`ParamList`, `usePublishListing`, connector, `useListingWizardStepCtaVm`, `useAdvertisementScreenViewModel`, `useAdvertisementActions`. Тесты: **`useListingWizardStepCtaVm.test.tsx`**, таргетный Jest — green; **`tsc`** — green.
- 2026-04-08 — `/build` (resume) — нет незакрытых микротасок **MA-RP**; синхронизация **`memory-bank/tasks.md`:** родительские **[x]** для **`listing-wizard-contacts-step-2026-04-07`**, **`create-listing-preview-details-2026-04-07`**, **`my-ads-republish-prefill-2026-04-08`** (реализация готова, эпик MA-RP — **`/reflect`/`/archive`**); **LW-CL-D1** помечен **[x]** (D1.1–D1.4 уже были ✅). Верификация: **`pnpm -C satib exec tsc --noEmit`** ✅, Jest по паттерну `adsApi|buildUpdateAdDto|hydrateListing|usePublishListing|CreateListingFlowStack` ✅ (**15** tests). Следующий **`/build`**: незакрытый эпик **`listing-wizard-create-listing-structure-batch-upload-2026-04-06`** (Phase **C1/C2** partial) или follow-up из Backlog по MA-RP.
- 2026-04-08 — `/build` — **`my-ads-republish-prefill-2026-04-08`:** `PATCH` **`adsApi.updateAd`** + **`UpdateAdDto`**; кэш **`loadedDtoById`** в пагинации «Мои объявления»; **`onPressRepublish`** → **`CreateListing`** с **`republishListItem`** + **Step7**; домен **`hydrateListingWizardDraftFromAdListItem`** / **`buildUpdateAdDtoFromDraft`** (в т.ч. **`photoOrder`**, remote **`srv:`** фото без upload); **`usePublishListing`** ветка republish; CTA Lingui «Опубликовать повторно»; **`findPathToCategoryId`** для категории при republish. Проверки: **`pnpm -C satib exec tsc --noEmit`**, **`lingui extract` + `compile`**, Jest (adsApi, hydrate, buildUpdate, usePublishListing, CreateListingFlowStack, categoryTreeWalk). Следующий шаг: **`/reflect`** / **`/archive`**.
- 2026-04-08 — `/sync_rfc` — **`my-ads-republish-prefill-2026-04-08`:** RFC дополнен **Document links** + § **Sync patch**; созданы **feature hub** `memory-bank/features/my-ads-republish-prefill-2026-04-08/README.md` и **`contracts.md`**; канон микротасок **MA-RP-M1…M8**, **MA-RP-M2b** — в **`memory-bank/tasks.md`**; следующий шаг **`/build`**.
- 2026-04-06 — `/microtasks` — **`listing-wizard-create-listing-structure-batch-upload-2026-04-06`:** Phase D — атомарные микротаски **LW-CL-D1.1–D1.4** (контракт `createListing` → `buildCreateListingPayload` → Jest → опционально `createListing` в `usePublishListing`); **RFC** `rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md` § Phase D + **Changelog**; **`tasks.md`** § Active Tasks.
- 2026-04-07 — `/sync_rfc` — **`create-listing-preview-details-2026-04-07`:** добавлен RFC предпросмотра Step7 “как Details” + синхронизированы микротаски **LW-PREV-M1…M5** в `memory-bank/tasks.md`; `activeContext.md` обновлён на новый фокус.
- 2026-04-07 — `/build` — **`create-listing-preview-details-2026-04-07`:** реализован Step7 предпросмотр “как Details” на базе `ListingDetailsContent` + маппер `draftToPreviewDetailsVm` (draft+schema+locale) + React Cosmos fixture `ListingPreviewWizard/step.fixture.tsx`; `pnpm exec tsc --noEmit` ✅, таргетные Jest (`draftToPreviewDetailsVm|CreateListing.screen|listingWizardCanGoToStep`) ✅.
- 2026-04-07 — `/sync_rfc` — **`listing-wizard-price-contacts-step-2026-04-07`:** добавлен RFC шага 5 «Цена и контакты» (после «Описание») + синхронизированы микротаски **LW-S5-M1…M6** в `memory-bank/tasks.md`; `activeContext.md` обновлён на новый фокус.
- 2026-04-06 — Listing wizard (CreateListing): добавлены observability-события publish/upload без утечки данных: `listingWizard.publish.*` в `usePublishListing` (start / upload_batch.done+failed / blocked_unsupported_uri / retry_failed.*). `tsc --noEmit` + таргетные Jest тесты `usePublishListing|CreateListing` — green.
- 2026-04-06 — Listing wizard (CreateListing): cleanup-политика при выходе из визарда — `CreateListingFlowCleanupGate` (unmount) диспатчит `WIZARD_RESET` + `PUBLISH_RESET`, чтобы не копились draft/publish результаты между сессиями flow. `tsc --noEmit` + Jest `CreateListing*` — green.
- 2026-04-06 — Listing wizard (CreateListing): добавлен stack smoke-тест `CreateListingFlowStack.test.tsx` (D3) — при невалидном Step0 CTA disabled и переход на Step1 невозможен. `tsc --noEmit` + Jest `CreateListingFlowStack|CreateListing|usePublishListing` — green.
- 2026-04-06 — Listing wizard (CreateListing): D4 modal picker regression — `ListingWizardStep0.test.tsx` дополнен тестом search→pick leaf (slot 0) + покрыты drill/back/pickerCloseSignal. `tsc --noEmit` + таргетные Jest тесты CreateListing — green.
- 2026-04-06 — Listing wizard (CreateListing): D5 a11y/testID — добавлены alias `testID` `listing-wizard-step-<n>-root` в `ListingWizardStep1–4`, усилены `accessibilityRole/Label` для source modal шага 3. `tsc --noEmit` + таргетные Jest — green.
- 2026-04-06 — Listing wizard (CreateListing): Phase D updates — D2 закрыт тестом `usePublishListing.test.tsx` (partial fail → retryFailed → success). D1 частично: вынесен `buildUploadPlan()` (unsupported uri → failedById, остальное uploadable) + Jest. Payload builder отложен до контракта `createListing`.
## `/build` — **`ListingWizardStep1Map`** custom `testID` (2026-04-05)

- **`ListingWizardStep1Map.test.tsx`:** кейс **`mapTestID`** / **`myLocationTestID`** → суффикс **`*-rnm`** на канве.
- **Проверка:** Jest **`ListingWizardStep1Map.test.tsx`** — **7** tests, exit **0**.

## `/reflect` — `listing-wizard-characteristics-2026-04-06` (2026-04-06)

- **Документы созданы:** reflection + ADR + R&D + cursor proposal.
- **Статус:** задача готова к **`/archive`** (immutable snapshot).
- **SoT:** `memory-bank/reflection/reflection-listing-wizard-characteristics-2026-04-06.md`.

## `/archive` — `listing-wizard-characteristics-2026-04-06` (2026-04-06)

- **Archive:** `memory-bank/archive/2026-04-06T2100-listing-wizard-characteristics-2026-04-06/` (README + снапшоты RFC/ADR/R&D/reflection/tasks/progress/cursor proposal).
- **SoT:** `memory-bank/decisions/adr-20260406-satib-listing-wizard-characteristics-dynamic-schema.md` + reflection (контекст/уроки).

## `/build` — **`ListingWizardStep1Map`** RNTL (2026-04-05)

- **`ListingWizardStep1Map.test.tsx`:** мок **`resolveUseYandexMap`** → ветка **RNM** (`*-rnm`) vs **YaMap** (`*-yamap`); **`onPress`** / **`onMapPress`** → **`onPickCoordinate`**; кнопка **«Я»**; **`listing-wizard-step1-pick-marker`**.
- **Security:** в **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`**.
- **Проверка:** `pnpm exec jest …/ListingWizardStep1Map.test.tsx` — **6** tests, exit **0**.

## `/build` — **`useListingWizardStep1`** Jest — `onMapPickCoordinate` (2026-04-05)

- **`useListingWizardStep1.test.tsx`:** кейс **тап по карте** — первый **`dispatch`** только координаты, второй после **`reverseGeocode`** мок-порта (**`Mock 41.5000, 69.2000`**) + синхронизация **`searchQuery`**.
- **Проверка:** `pnpm exec jest screens/CreateListing/hooks/useListingWizardStep1.test.tsx` — **8** tests, exit **0**.

## `/build` — **`useListingWizardStep1`** Jest (2026-04-05)

- **`useListingWizardStep1.test.tsx`:** `renderHook` — начальный/синхронизированный **`searchQuery`** с draft; после debounce **400 ms** (реальные таймеры + **`waitFor`**) — мок-подсказки по запросу «навои»; сброс при пробельном query; **`onSelectSuggestion`** → **`DRAFT_SET_LOCATION`**; мок **`requestUserGeolocation`** — fail → **`onGeolocationFailed`**, ok → **`dispatch`**.
- **Security:** в **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`**.
- **Проверка:** `pnpm exec jest screens/CreateListing/hooks/useListingWizardStep1.test.tsx` — **7** tests, exit **0**.

## `/build` — **LW-ADDR** `ListingWizardStep1` RNTL colocation (2026-04-05)

- **`ListingWizardStep1.test.tsx`:** root/search, loading, список подсказок + **`onSelectSuggestion`**, **`changeText`** на **`listing-wizard-step1-search.input`**, кнопка **«Я»**, контейнер карты.
- **Security:** в **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`** — playbook ok.
- **Проверка:** `pnpm exec jest screens/CreateListing/components/ListingWizardStep1/ListingWizardStep1.test.tsx` — **7** tests, exit **0**.

## `/build` — **LW-S0** jest polyfill + modal «назад» (2026-04-05)

- **`satib/jest.setup.ts`:** глобальный полифилл **`setImmediate`/`clearImmediate`** (Modal/StatusBar в Jest); убран дубль из **`ListingWizardStep0.test.tsx`**.
- **`ListingWizardStep0.test.tsx`:** кейс **modal close goes back one level** — drill в **cat-a** → **`listing-wizard-category-modal-close-button`** → снова корень списка → лист **`leaf-1`** → **`onCategoryPathChange`**.
- **Проверка:** `pnpm type-check` + `pnpm test --testPathPattern='listing-wizard|CreateListing|ListingWizardStep0'` в **`satib/`** — **10** suites / **60** tests, exit **0**.

## `/build` — **ListingWizardStep0** RNTL + правки UI (2026-04-05)

- **`ListingWizardStep0.test.tsx`:** loading (`categoryTreeRoot === null` в хелпере без `??`), error+retry, truncate title, hint min length, счётчик символов, блокировка модалки при `treeLoading`, выбор листа в модалке, **`pickerCloseSignal`** закрывает picker; полифилл **`setImmediate`/`clearImmediate`** для **StatusBar** при открытии **ModalWrapper** в Jest (перенесён в **`jest.setup.ts`**, см. блок выше).
- **`ListingWizardStep0.tsx`:** удалён отладочный **`console.log(copy)`**; **`ActivityIndicator`** — **`testID=listing-wizard-step-0-tree-loading`**; у **`ModalOptionRow`** в списке опций добавлен **`key={node.id}`** (warning React keys).
- **Security:** **`satib/**/*.ts(x)`** — без **`expo-router`** / **`useRouter(`**.
- **Проверка:** `pnpm exec tsc --noEmit`; `pnpm test --testPathPattern='listing-wizard|CreateListing|ListingWizardStep0'` — **10** suites / **59** tests, exit **0**.

## `/build` — **LW-S0** Cosmos + integration `act` (2026-04-05)

- **Security:** в **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`** — playbook ok.
- **`ListingWizardStep0.fixture.tsx`:** default export — **Loading**, **TreeError**, **ReadyEmpty**, **TitleBelowMin**, **SelectedLeafPath** (Cosmos colocation).
- **`CreateListing.integration.test.tsx`:** **`renderTreeAsync`** — `act` + `setTimeout(0)` после монтирования, чтобы сгладить предупреждение **VirtualizedList** / `act`.
- **Проверка:** `pnpm exec tsc --noEmit`; `pnpm test --testPathPattern='listing-wizard|CreateListing'` в `satib/`.
- **Backlog:** пункт **LW-S0 — React Cosmos** в `tasks.md` → `[x]`.

## `/build` — **LW-S0** closure — tests, Lingui, **Publish** CTA (2026-04-05)

- **`ListingWizardStep0`:** у picker-полей **`AppTextField`** добавлен обязательный **`onChangeText={() => undefined}`** (типизация).
- **`CreateListing.screen`:** кнопка **«Опубликовать»** на шаге 6 вызывает **`onPressPrimaryCta`** и **`primaryCtaLabel`** (интеграционный тест тоста).
- **`CreateListing.connected.test` / `.integration.test`:** мок **`useQuery`** + дерево категорий, мок **`useHomeRuntimeSettings`**, **`testInitialState`** с валидным шагом 0 для happy-path; кейсы: toast при невалидном шаге 0, блокировка **viewability** до валидности шага 0, синхронизация шага при валидном черновике.
- **Lingui:** `pnpm exec lingui extract` + `compile` в `satib/`.
- **Проверка:** `pnpm exec tsc --noEmit`; `pnpm test --testPathPattern='listing-wizard|CreateListing'` — **9** suites / **51** tests, exit **0** (в integration возможен **`act`** warning от **VirtualizedList**).

## `/build` — **LW-ADDR** React Cosmos — `ListingWizardStep1.fixture` (2026-04-05)

- **`ListingWizardStep1.fixture.tsx`:** default export — **EmptyDraft**, **SearchLoading**, **WithSuggestions**, **QueryNoResults**, **SelectedAddress** (колокация, `lingui/no-unlocalized-strings` off для фикстуры).
- **Security:** в **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`** — playbook ok.
- **Memory Bank:** **`tasks.md`** § Backlog — пункт **LW-ADDR — React Cosmos** → **`[x]`**.

## `/build` — **LW-ADDR** шаг 1 «Адрес на карте» — closure (2026-04-05/06)

- **`CreateListing.integration.test.tsx`:** хелпер **`makeValidStep0And1DraftState()`** + тест **publish on last step** стартует с валидным **`draft.location`** (иначе guard шага 1 блокирует цепочку **6× Далее**).
- **Lingui:** в **`satib/`** — **`pnpm exec lingui extract`** + **`compile`** после строк шага 1 / тостов.
- **Проверка:** Jest **`CreateListing.connected.test.tsx`** + **`CreateListing.integration.test.tsx`** — **18** tests, exit **0** (в integration возможен warning **VirtualizedList** / `act`).
- **Memory Bank:** § **Active Tasks** — эпик **`listing-wizard-address-map-2026-04-05`** и **LW-ADDR-A1…E3** отмечены **[x]**; в **Backlog** остаётся **production `AddressSearchPort`** (Cosmos шага 1 — **[x]**).

## `/build` — security-check + **`satib` tsc** — `CreateListing.connected.test` (2026-04-06)

- **Security (playbook):** по **`satib/**/*.ts(x)`** нет **`expo-router`** / **`useRouter(`**.
- **`CreateListing.connected.test.tsx`:** **`jest.spyOn(globalThis, …)`** вместо **`global`** (strict TS без **`DOM`**-глобала); **`mockImplementation((cb: FrameRequestCallback) => …)`** — убирает **`noImplicitAny`**.
- **Проверка:** `pnpm run type-check` в `satib/` — exit **0**; Jest **`CreateListing.connected.test.tsx`** — зелёный.

## `/build` — **listing-wizard-2026-04-05** — `CreateListing` integration RNTL (2026-04-06)

- **`CreateListing.integration.test.tsx`:** без мока **`CreateListing.screen`** — **`renderWithRestyle`** + **`LinguiProvider`** + реальный **`CreateListingConnected`**; хедер / шаг 0 / **Next**; смена заголовка после **Next**; **`ui:bottom-tabs:hide|show`**; 6× **Next** → **Publish** → **`showBriefHintToast`**.
- **Проверка:** `pnpm exec jest --testPathPattern='listing-wizard|CreateListing'` в `satib/` — **7** suites / **37** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — FlatList matrix (RFC test plan) (2026-04-06)

- **`CreateListing.screen.test.tsx`:** **`UNSAFE_getByType(FlatList)`** — **`data` = 0…6**, **`initialScrollIndex` 0**, **`pagingEnabled`**, **`horizontal`**; при **`pageWidth` 0** — **`getItemLayout`** не передаётся (E2 / layout guard).
- **Проверка:** `pnpm exec jest screens/CreateListing/CreateListing.screen.test.tsx` в `satib/` — **7** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — `ListingWizardStepPlaceholder` RNTL (2026-04-06)

- **`ListingWizardStepPlaceholder.test.tsx`:** колокация с компонентом; **`renderWithRestyle`** — **`testID`**, **`accessibilityLabel`**, текст заголовка и **`…`**.
- **Проверка:** `pnpm exec jest --testPathPattern='listing-wizard|CreateListing'` в `satib/` — все suite зелёные.

## `/build` — **listing-wizard-2026-04-05** — `CreateListingView` + `clampStepIndex` tests (2026-04-06)

- **`CreateListing.screen.test.tsx`:** RNTL через **`renderWithRestyle`** — заголовок, placeholder шага 0, secondary CTA по **`showSecondaryCta`**, **`listing-wizard-cta-next`** vs **`listing-wizard-cta-publish`**, вызовы **`onPressHeaderBack`** / footer handlers.
- **`listingWizardState.test.ts`:** границы **`clampStepIndex`** (отрицательные, середина, выше max).
- **Проверка:** `pnpm exec jest …/listingWizardState.test.ts …/CreateListing.screen.test.tsx` в `satib/` — **6** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — `ListingWizardContext` RNTL (2026-04-06)

- **`ListingWizardContext.test.tsx`:** `useListingWizard` вне провайдера → throw; начальный **`stepIndex`**, **`WIZARD_NEXT`**, **`DRAFT_SET_TITLE`** через контекст.
- **Проверка:** `pnpm exec jest features/listing-wizard/model/ListingWizardContext.test.tsx` в `satib/` — **4** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — scroll rAF cleanup on unmount (2026-04-06)

- **`CreateListing.connected.test.tsx`:** **`cancels scroll requestAnimationFrame on unmount`** — мок **`requestAnimationFrame` → 42**, после **`unmount`** ожидается **`cancelAnimationFrame(42)`** (очистка эффекта синхронизации шага). Попытка кейса **`pageWidth === 0`** откатана: **`jest.spyOn(useWindowDimensions)`** не переопределяет хук в уже загруженном модуле connected (фиксированный импорт / 750 из пресета).
- **Проверка:** `pnpm exec jest screens/CreateListing/CreateListing.connected.test.tsx` в `satib/` — **10** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — `onScrollToIndexFailed` RNTL (2026-04-06)

- **`CreateListing.connected.test.tsx`:** кейс **`onScrollToIndexFailed`** — очередь **`requestAnimationFrame`** сбрасывается до подстановки мока **`FlatList.scrollToIndex`**, затем **`jest.advanceTimersByTime(120)`** → вызов **`{ index: 4, animated: false }`**.
- **Проверка:** `pnpm exec jest screens/CreateListing/CreateListing.connected.test.tsx` в `satib/` — **9** tests, exit **0**.
- **Блокер sprint:** **`my-ads-screen-followup`** **MA-FU-M1** (Q1–Q11) — без изменений кода в этой сессии.

## `/build` — **listing-wizard-2026-04-05** — footer secondary CTA + reducer edge cases (2026-04-06)

- **`CreateListing.connected.test.tsx`:** `showSecondaryCta` на шаге 0 — `false`, на шаге 1 — `true`; **`onPressSecondaryCta`** → шаг 0 без `navigation.goBack`.
- **`listingWizardReducer.test.ts`:** `WIZARD_BACK` при шаге 0; `DRAFT_CLEAR_CHARACTERISTICS`; `DRAFT_REMOVE_PHOTO` + `DRAFT_SET_PHOTOS`; `WIZARD_GO_STEP` с отрицательным индексом → clamp к 0.
- **Проверка:** `pnpm exec jest --testPathPattern='CreateListing.connected|listingWizardReducer'` в `satib/` — **18** tests, exit **0**.

## `/build` — **listing-wizard-2026-04-05** — BackHandler RNTL (2026-04-06)

- **`CreateListing.connected.test.tsx`:** вложенный `describe` **hardware back (BackHandler)** — шаг 0 → `navigation.goBack`, шаг \> 0 → `WIZARD_BACK` без `goBack`; `latestHardwareHandler()` берёт последний `hardwareBackPress` после смены `stepIndex` (переподписка effect).
- **Проверка:** `pnpm exec jest screens/CreateListing/CreateListing.connected.test.tsx` — **7** tests, exit **0**.

## `/build` — **my-ads-screen-followup-2026-04-05** — contracts as-is snapshot (2026-04-06)

- **`contracts.md`:** раздел **As-is client behavior** — фактические query-параметры `getMyAds`, `mapSortToBackend` / `mapMyAdsStatusFilterToBackend`, debounce поиска 250 ms, клиентский фильтр «с фото» + догрузка страницы, push `my_ads_update` → шина без разбора payload; таблицы Q* остаются TBD до бэка/продукта.
- **`tasks.md`:** примечание под **MA-FU-M1** (промежуточный шаг, M1 не закрыт).
- **Проверка:** `pnpm run type-check` + `pnpm exec jest --testPathPattern='advertisement-screen|PushRouter|CreateListing'` в `satib/` — **18** suites / **105** tests, exit **0** (не использовать лишний `--` после `pnpm test`, иначе паттерн не матчится).

## `/build` — **listing-wizard-2026-04-05** — Lingui follow-up (2026-04-06)

- **i18n:** `pnpm exec lingui extract` + `compile` в `satib/`; в **`en.po`** заполнены **`msgstr`** для строк **`CreateListing.connected`** (шаги мастера, Next/Publish, toast «Публикация скоро…»); пересобраны **`locales/en.js`**, **`locales/ru.js`**.
- **Memory Bank:** эпик из § **Active Tasks** перенесён в § **Reflect complete (2026-04-06)** в `tasks.md`; `activeContext.md` обновлён.
- **Проверка:** `pnpm run type-check` + Jest `CreateListing.connected.test.tsx` — зелёные.

## `/build` — **listing-wizard-2026-04-05** **LW-M1–M8** (2026-04-06)

- **Код:** `satib/screens/CreateListing/` (Triple Split + `ListingWizardStepPlaceholder`), `CreateListing.connected.tsx` (провайдер, табы hide/show, BackHandler, `scrollToIndex` + `onViewableItemsChanged`), `AppNavigator` — экран `CreateListing`; `CreateListingScreen.tsx` — re-export; `ListingWizardContext.tsx` — импорт типа `ListingWizardState` из `listingWizardState` (fix `tsc`).
- **Тесты:** `CreateListing.connected.test.tsx` — spy `uiEventBus.emit`, шаги через мок вью, publish → `showBriefHintToast`; **без** полного `jest.mock('react-native')` (ломает DevMenu).
- **Проверка:** `pnpm run type-check` + `pnpm test -- screens/CreateListing/CreateListing.connected.test.tsx` в `satib/` — зелёные.
- **Дальше:** `/reflect` по task_id; Lingui `extract/compile` при необходимости перед релизом; Post-v1 — RFC P9.

## `/microtasks` — listing-wizard-2026-04-05 (2026-04-06)

- **tasks.md:** микротаски **LW-M1–M8** разбиты по **Phase 0–3**; у каждого пункта — ссылка **RFC P1–P8**, **`depends:`**, **`DoD:`**, теги `mobile` / `tests`.
- **RFC:** `rfc-listing-wizard-2026-04-05.md` — подсекция **Execution Plan (Microtasks)** + таблица P↔LW-M.
- **Backlog:** +2 `[discovered-by: microtasks]` (дробление толстого screen, Maestro smoke).
- **Дальше:** `/build` **LW-M1**.

## `/sync_rfc` — listing-wizard-2026-04-05 (2026-04-06)

- **RFC:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` — **Last synced**, § **Coverage checklist**, **Document links** → `tasks.md` **LW-M1–M8**.
- **Индекс:** `memory-bank/rfc.md` — строка `listing-wizard-2026-04-05`.
- **decisionLog.md** — запись Sync RFC.
- **tasks.md** — новый верхний пункт § **Active Tasks**; Backlog-дубликат помечен **[x]** с отсылкой к Active Tasks.
- **Дальше:** `/build` **LW-M1**.

## `/generate_rfc` — listing-wizard-2026-04-05 (2026-04-06)

- **Выход:** полная структура RFC — problem statement, **Architecture**, state machine (Mermaid), **Scope & Impact Analysis**, **Execution plan** P1–P9, объединённые **Success & acceptance**, расширенные **Document links**, IDEA trace (`/step1`–`/step4`).
- **Файл:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` (`Last synced: 2026-04-06`).
- **Следующий шаг:** `/sync_rfc` (канон в репо) при необходимости + `/plan` / микротаски из P1–P8.

## `/step4` — listing wizard RFC (edge cases + acceptance) (2026-04-05)

- **Смысл команды:** согласование критериев и рисков до `/build`: edge cases, acceptance, вопросы продукту/бэкенду.
- **Артефакты:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md`, hub `memory-bank/features/listing-wizard-2026-04-05/README.md`; ADR обновлён ссылкой на RFC.
- **Следующий шаг:** ответы по Q-UX* / Q-BE* → правки § Edge cases; затем **`/sync_rfc`** (если принят канон) и **`/plan`** / **`/build`**.

## `/step3` — listing wizard architecture (2026-04-05)

- **Смысл команды:** архитектурные решения (state, навигация, слои, табы, CTA).
- **Артефакт:** `memory-bank/decisions/adr-20260405-satib-listing-wizard-seven-step-architecture.md`.
- **Код-якорь:** `satib/features/listing-wizard/model/*` (Context + reducer + тесты редьюсера).

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.9** (2026-04-05)

- **Цель:** модалка «Статусы объявлений» — не блокировать строки при count `0`, показывать счётчики; при отсутствии загруженных объявлений — строка «Сбросить» (поиск + статус `all` + `reload`).
- **Код:** `ModalOptionRow` + `types` (`suppressZeroCountDisabled`); `AdvertisementStatusesModal` (`showCount`); `useAdvertisementStatusListItems`, `advertisementMyAdsMapping` (`MY_ADS_STATUS_MODAL_RESET_FILTERS_ID`), `useAdvertisementScreenViewModel`; Lingui `en.po` / compile; фикстура `AllZeroWithReset`.
- **Jest:** `ModalOptionRow.test.tsx`, `useAdvertisementStatusListItems.test.tsx`; синхронизация `Advertisement.screen.test.tsx`, `HowToOrder.connected.test.tsx`, `HowToOrderContent.test.tsx` с текущим UI.
- **Проверка:** `pnpm exec tsc --noEmit` + полный `pnpm test` в `satib/` — **1048** test, exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.9** ✅), RFC Changelog **(14)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.8** (2026-04-11)

- **Цель:** регрессия подписей сортировки экрана «Мои объявления» (`useAdvertisementSortLabels` + `LinguiProvider`).
- **Код:** `satib/screens/advertisement-screen/hooks/useAdvertisementSortLabels.test.tsx` — **8** кейсов.
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.8** ✅), RFC Changelog **(13)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.7** (2026-04-10)

- **Цель:** регрессия `mapBackendToUiItem` (статусы, paid promotion, цена, фото, адрес).
- **Код:** `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.backendToUi.test.ts` — **11** кейсов (`jest.setSystemTime`).
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.7** ✅), RFC Changelog **(12)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.6** (2026-04-09)

- **Цель:** регрессия обработчика «Сбросить всё» и выбора опций сортировки в модалке (`useAdvertisementSortingAndResetHandler`).
- **Код:** `satib/screens/advertisement-screen/hooks/useAdvertisementSortingAndResetHandler.test.tsx` — **5** кейсов (`renderHook`).
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.6** ✅), RFC Changelog **(11)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.5** (2026-04-08)

- **Цель:** вынести подсчёт строк модалки «Статусы объявлений» в чистую функцию и зафиксировать маппинг `active|advertised` / `inactive` / `withdrawn` / `moderation` тестами.
- **Код:** `advertisementStatusListCounts.ts`, `useAdvertisementStatusListItems.ts` (делегирование), `advertisementStatusListCounts.test.ts` — **5** кейсов.
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.5** ✅), RFC Changelog **(10)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.4** (2026-04-07)

- **Цель:** регрессия спецификации витринных статусов карточки «Мои объявления» (`ADVERTISEMENT_STATUS_BADGE_LABEL`, сэмплы, fallback builder).
- **Код:** `satib/screens/advertisement-screen/advertisementCardStatusSpec.test.ts` — **6** кейсов.
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.4** ✅), RFC Changelog **(9)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.3** (2026-04-06)

- **Цель:** регрессия in-memory кэша пагинации (`myAdsCacheReducer`): страницы, `requestId`, LRU.
- **Код:** `satib/screens/advertisement-screen/hooks/myAdsPaginationReducer.cache.test.ts` — **6** кейсов.
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` в `satib/` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.3** ✅), RFC Changelog **(8)**, § Test plan.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.2** (2026-04-06)

- **Цель:** регрессия ключа кэша пагинации «Мои объявления» (`search`/`status`/`sort`/`with-photo`).
- **Код:** `satib/screens/advertisement-screen/hooks/myAdsPaginationReducer.queryKey.test.ts` — **5** кейсов для `buildMyAdsQueryKey`.
- **Проверка:** целевой Jest + `pnpm exec tsc --noEmit` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.2** ✅), RFC Changelog **(7)**.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.1** (2026-04-06)

- **Цель:** зафиксировать текущий клиентский маппинг `sort` / `status` / `limit` для `GET /ads/my` тестами до ответов **M1** (регресс при смене Swagger).
- **Код:** `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.test.ts` — **12** кейсов (`mapSortToBackend`, `mapMyAdsStatusFilterToBackend`, `MY_ADS_PAGE_SIZE`).
- **Проверка:** целевой Jest файл + `pnpm exec tsc --noEmit` — exit **0**.
- **Memory Bank:** `tasks.md` (**MA-FU-M7.1** ✅), RFC § Execution plan + Changelog **(6)**.

## /build — **`satib` TypeScript gate** (2026-04-06)

- **Цель:** `pnpm exec tsc --noEmit` в `satib/` без ошибок (после предыдущей сессии были TS6133/TS2322 в несвязанных модулях).
- **Правки:** неиспользуемые импорты (`AppBottomTabs.view`, `FiltersActionButton`, `GeoPermissionModal`, `MarketingDownloadBlock`, `AdvertisementSortModal`, `HowToOrderContent`); `SettingsFlatListScreen` — фон `screenBg` на корневом `View`; `SettingsActionRow` — опциональный `chevronColor` в типах + tint шеврона; `ChatDialogComposer` — восстановлены пропсы вложений и кнопки `chat-attach-image` / `chat-attach-file` (CH-M13, тесты `ChatDialog.screen.test.tsx`).
- **Проверка:** `pnpm exec tsc --noEmit` — exit **0**; Jest `ChatDialog.screen.test.tsx`, `SettingsActionRow.test.tsx` — green.

## /build — **`my-ads-screen-followup-2026-04-05`** **MA-FU-M7.0** (2026-04-06)

- **RFC:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` § **Test plan** — инвалидация списка после `my-ads:invalidate` (дополняет `PushRouter.test.ts`).
- **Код:** `satib/screens/advertisement-screen/hooks/useMyAdsRemoteInvalidateSubscription.test.tsx` — emit шины → вызов `reload`; после смены пропа `reload` срабатывает актуальный колбэк (паттерн `reloadRef`).
- **Jest:** `pnpm test -- screens/advertisement-screen/hooks/useMyAdsRemoteInvalidateSubscription.test.tsx` — exit **0** (2 test).
- **Примечание:** полный `pnpm exec tsc --noEmit` в `satib/` на момент сессии сообщает ошибки в других модулях (fixtures SettingsActionRow, ChatDialogComposer props и др.) — вне диффа MA-FU-M7.0.
- **Следующий шаг эпика:** ответы по **MA-FU-M1** (Q1–Q9); затем **MA-FU-M2–M5** и остаток **MA-FU-M7**.

## /archive — **`satib-integrated-ship-2026-04-06`** (2026-04-06)

- **Archive:** `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/README.md` — снимки reflection / ADR / R&D / cursor proposal / фрагменты `tasks` & `progress`
- **Итог:** задача **Level 2** закрыта; канонические артефакты остаются в `memory-bank/`; **immutable** копии — только в каталоге архива
- **Gate (повторить после merge):** полный **`pnpm exec tsc --noEmit`** + **`pnpm test`** в `satib/`

## /reflect — **`satib-integrated-ship-2026-04-06`** (2026-04-06)

- **Reflection:** `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md` (**Level 2**)
- **ADR:** `memory-bank/decisions/adr-20260406-satib-layered-conventional-commits.md` · **R&D:** `memory-bank/creative/rnd-satib-multi-feature-branch-integration-2026-04-06.md` · **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-integrated-ship-2026-04-06.md`
- **Код:** уже в истории ветки `feature/bearer-auth` — **16** тематических коммитов по `satib/` (manifest → Jest → theme → UI → notifications → navigation → chats → map picker → reviews → real estate → ads → payments → cross-screens → shell → modal tests → i18n)
- **Memory Bank:** `tasks.md` (Reflect complete + Backlog `[discovered-by: reflect]`), `activeContext.md`, `decisionLog.md`; **RFC** `rfc-satib-chats-ux-sync-epic-2026-04-04.md` — **Document links** → **PR / commits**
- **Gate:** рекомендуется повторный полный **`pnpm exec tsc --noEmit`** + **`pnpm test`** в `satib/` после merge/rebase на целевую ветку

## /build — last verification (rolling)

- **`satib/`:** `pnpm exec tsc --noEmit` + полный **`pnpm test`** — выполнить после крупных правок; последний зафиксированный прогон см. § **CC-W4** / **CC-Z.1** ниже.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-Z.1** (закрытие v1 очереди, 2026-04-05)

- **Hub:** `memory-bank/features/react-cosmos-coverage-max/README.md` — **40** путей: `hasFixture` **`defer`**, `notes` **CC-Z §остаток**; § **Остаток очереди (CC-Z.1)** с группами причин; строк с **`no`** — **0**.
- **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` — **Status: done (v1)**; **CC-Z.2** ✅ — `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`.
- **Код:** без изменений; gate предыдущей сессии: **245** suite / **976** test (после CC-W4).

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-Z.2** (reflection, 2026-04-05)

- **Reflection:** `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`
- **Formal `/reflect` (Level 2):** `adr-20260405-react-cosmos-queue-waves-jest-defer.md`, `rnd-react-cosmos-fixture-jest-mounting-2026-04-05.md`, `cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`; **RFC** § **Document links** обновлён.
- **tasks.md / activeContext / RFC revision history / decisionLog:** синхронизированы; **archive** эпика не создавался.
- **Gate:** `satib/` — **`pnpm exec tsc --noEmit`** + полный **`pnpm test`** — exit **0**, **245** suite / **976** test.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-W1.1–W1.4** (волна 1, 2026-04-05)

- **Hub:** `memory-bank/features/react-cosmos-coverage-max/README.md` — сводка **102** с `*.fixture.tsx` / **70** без; **10** строк волны 1: `hasFixture=yes`, `priority=P1`, `wave=1`, `jestMount=all`, `notes=CC-W1`.
- **Фикстуры:** колокированные `*.fixture.tsx` для `ChatListRowMetaRight`, `ModalButtonRow` / `ModalOptionRow` / `ModalAppHeader`, `HomeBlockLoadingState`, `HomeInitialLoadingState`, `HomeGlobalEmptyState`, `InfoNote`, `MarketingMapCaption`, `MarketingMapPin`.
- **Jest:** `satib/cosmos/cc-w1-wave1.fixture.test.tsx` (мок `expo-symbols`, `renderWithRestyle` + `LinguiProvider`).
- **Gate:** `pnpm exec tsc --noEmit` + полный **`pnpm test`** в `satib/` — **`/build` 2026-04-05:** exit **0**, **242** suite / **943** test.
- **Cosmos:** ручной `pnpm cosmos` на новых фикстурах — по DoD **CC-W1.2** перед merge.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-W2.1–W2.4** (волна 2, 2026-04-05)

- **Hub:** **10** строк — `ModalState`, `HomeRefreshOverlay`, `FavoritesEmptyState` / `FavoritesHeader` / `FavoritesTabs`, `NotificationToggleItem`, `AdvertisementMyAdsListEmptyState`, `AdvertisementScreenListSeparator`, `ReviewsSummaryCard`, `ReviewItemCard`; `hasFixture=yes`, **P1**, **wave=2**, **CC-W2**; сводка **112** / **60**.
- **Jest:** `satib/cosmos/cc-w2-wave2.fixture.test.tsx` (мок `expo-symbols`).
- **Gate:** полный **`pnpm test`** — **`/build` 2026-04-05:** exit **0**, **243** suite / **954** test.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-W3.1–W3.4** (волна 3, 2026-04-05)

- **Hub:** **10** путей волны 3 (**CC-W3**): `AppImageBackground`, `HomeSubcategoriesCarouselDots`, `ListingDetailsDescriptionSection`, `ChatSupportCard`, `FavoriteCard`, `SavedSearchCard`, `HowToOrderStepSection`, `NotificationFeedItemVisual`, `PaymentHistoryCard`, `ReviewsHubTabs`; сводка **122** / **50**.
- **Jest:** `satib/cosmos/cc-w3-wave3.fixture.test.tsx`.
- **Gate:** полный **`pnpm test`** — **`/build` 2026-04-05:** exit **0**, **244** suite / **965** test.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-W4.1–W4.4** (волна 4, 2026-04-05)

- **Hub:** **10** путей волны 4 (**CC-W4**): `MapPickerPickPointMarker`, `HowToOrderSupportCard`, `ChatListItem`, `ListingDetailsCharacteristicsSection`, `ListingDetailsLocationSection`, `ListingDetailsMainSection`, `CategoryFiltersMapPickerTopBar`, `AdvertisementScreenFilterBar`, `ChatDialogMessagesList`, `PushNotificationPromptModal`; сводка **132** / **40**.
- **Jest:** `satib/cosmos/cc-w4-wave4.fixture.test.tsx` (мок `expo-symbols`, `ModalWrapper` → без StatusBar в Jest из‑за `clearImmediate`).
- **Gate:** `pnpm exec tsc --noEmit` + полный **`pnpm test`** — **`/build` 2026-04-05:** exit **0**, **245** suite / **976** test.

## /build — **`react-cosmos-coverage-max-2026-04-06`** **CC-M0.1–M0.4** (2026-04-05)

- **Hub:** `memory-bank/features/react-cosmos-coverage-max/README.md` — **единственный канон** очереди (якорь `#queue`); инвентаризация: **172** кандидата, **92** с колокированной `*.fixture.tsx`, **80** без; allowlist **v0** пусто; **CC-M0.4** — defer на `sc-m6-screen-decomposition.fixture.test.tsx` / `renderWithRestyle`.
- **Инвентаризация:** скрипт обхода `satib/components/Molecules`, `Organisms`, `satib/screens/*/components/**/*.tsx`; исключения: `*.test.tsx`, `*.fixture.tsx`, `*integration*`, файлы без JSX.
- **Код (сопутствующий):** `ChatDialogComposer.tsx` — `Pressable` + `testID` `chat-attach-image` / `chat-attach-file`, `accessibilityState.disabled` по `attachmentActionsEnabled` (CH-M13); `pnpm exec tsc --noEmit` + Jest `ChatDialog.screen.test.tsx` green.
- **`tasks.md`:** **CC-M0.1–M0.4** отмечены **[x]**; следующий микротаск — **CC-W1.1**.

## /build — last verification (historical)

- Ранее: **`satib/`** полный **`pnpm test`** — **932** test на момент закрытия SC-M8–M10; § **Active Tasks** открыт эпик Cosmos max coverage.

## `/sync_rfc` — **`react-cosmos-coverage-max-2026-04-06`** (2026-04-06)

- **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` — **Status: approved**; **Last synced** обновлён; **Document links** → микротаски в `memory-bank/tasks.md` § **Active Tasks**.
- **tasks.md:** родительский пункт + **CC-M0.1–M0.4** и заготовка **CC-W\***; пункт Backlog «React Cosmos макс. покрытие» помечен **[x]** как продвинутый в Active Tasks.
- **activeContext.md:** текущий фокус переведён на Phase 0 эпика.
- **Следующий шаг:** **`/build` CC-W1.1** (волна 1) — см. § **`/build` CC-M0.1–M0.4** выше.

## `/microtasks` — **`react-cosmos-coverage-max-2026-04-06`** (2026-04-06)

- **`tasks.md`:** родительский пункт — блок **`### Microtasks`**: **10** чекбоксов (**CC-M0.1–M0.4**, **CC-W1.1–W1.4**, **CC-Z.1–Z.2**) + примечание про волны **2+**.
- **Backlog:** **+2** пункта `[discovered-by: microtasks]` (волны 2+; толстые `*.screen.tsx` при инвентаризации).
- **RFC / activeContext / decisionLog:** синхронизированы ссылками и revision history.

## IDEA `/step4` — React Cosmos макс. покрытие (вариант C + `/step3`, 2026-04-06)

- **task_id:** `react-cosmos-coverage-max-2026-04-06` — зафиксирован **`/sync_rfc` 2026-04-06**.
- **Закрыты вопросы step3:** (1) **Jest:** базово монтировать **все** ключи `export default { … }`; если в фикстуре **>5** вариантов и они визуально тривиальны — в таблице очереди колонка `jestMount` = `all | subset` + причина (подпись волны). (2) **CI Cosmos:** в v1 эпика **не цель** — gate волны = `tsc` + полный `pnpm test` + **ручной** `pnpm cosmos` на новых фикстурах; отдельный CI-проход Cosmos — optional follow-up в Backlog. (3) **Таблица очереди:** канон — `memory-bank/features/react-cosmos-coverage-max/README.md` (заполнение в **CC-M0.1–M0.2**).
- **Success criteria (эпик):** инвентаризация закрыта; allowlist исключений задокументирован; очередь исчерпана волнами; каждая волна = фикстуры + Jest по правилам выше; `pnpm test` green; ручной Cosmos ок на добавленных фикстурах.
- **Edge cases:** компонент требует `NavigationContainer` / Lingui / RQ — обёртка через общий хелпер в `satib/test-utils/` (см. `/step3`); фикстура с сайд-эффектом на import — отложить или мок в тесте; barrel-only без JSX — только allowlist.
- **Pipeline:** ✅ `/generate_rfc` → ✅ `/sync_rfc` → ✅ **`/build` Phase 0** (**CC-M0.1–M0.4**, 2026-04-05) → **`/build` CC-W1.x** (волны).

## /build — sanity (2026-04-05)

- **`satib/`:** `pnpm exec tsc --noEmit` + полный **`pnpm test`** — exit **0** (**241** suite / **932** test). Активных задач в `tasks.md` § Active Tasks нет; эпик `satib-screens-cosmos-crystal-followup-2026-04-06` закрыт (SC-M1–M10).
- **Повторная проверка (тот же день):** ещё один полный прогон `tsc` + Jest — **932** test, exit **0**.
- **`/build` (следующая сессия):** снова полный `tsc` + Jest — **241** suite / **932** test, exit **0**.

## /build — **post SC-M8–M10 regression** (2026-04-06)

- **`satib/`:** `pnpm exec tsc --noEmit` + полный **`pnpm test`** — exit **0** (**241** suite / **932** test).

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M8–M10** (Crystal Phase E residual в целевом scope, 2026-04-06)

- **SC-M8:** `rg` по `#hex` и `rgb`/`rgba` в production `*.tsx` (без `*.test.tsx`) для `screens/Home|Payments|Favorites|Reviews|Settings|CategoryFilters*|CategoryFiltersMapPicker` + молекулы `FilterSelectField`, `ConditionSegmentedControl`, `PriceRangeSlider`, `NumericRangeInputs` — до SC-M9 зафиксированы совпадения в **Payments** (`Payments.connected`, `PaymentHistoryCard`), **Favorites** (`SavedSearchCard`, `FavoriteCard`), перечисленных молекулах.
- **SC-M9:** новые семантические ключи в `satib/theme/restyleTheme.ts` — `paymentsScreenCanvas`, `paymentsTransactionAmountPositive|Negative`, `paymentHistory*`, `favorites*`, `favorite*`, `categoryFilter*`; компоненты переведены на `useTheme<AppRestyleTheme>()` + `useMemo` стилей; после правок **0** совпадений `rg` в том же scope.
- **SC-M10:** обновлены таблица §Phase E и revision history в `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md`.
- **Проверка:** `pnpm exec tsc --noEmit`; Jest: `Payments.screen.test`, `CategoryFilters.components.fixture.test`, `cosmos/sc-m6-screen-decomposition.fixture.test`, `SavedSearchCard.test` — green.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M7** (политика Cosmos, 2026-04-06)

- **Правило:** заметный новый или существенно изменённый публичный UI-блок (после декомпозиции экрана или в UI-kit) сопровождается колокированным **`*.fixture.tsx`** с **`export default { … }`** (несколько состояний: минимум content; при необходимости loading/error), чтобы React Cosmos и RNTL могли опираться на те же сценарии; провайдеры — по образцу `satib/App.cosmos.tsx` / `AppWrapper`.
- **Ссылки:** skill `.cursor/skills/eeecscsss-repo-workflow-reviewer/SKILL.md` (DoD экранов и Cosmos); **`memory-bank/systemPatterns.md`** (React Cosmos: default export object, порядок провайдеров); smoke-регрессия декомпозиции — `satib/cosmos/sc-m6-screen-decomposition.fixture.test.tsx` + `satib/test-utils/renderWithRestyle.tsx`.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M6** (2026-04-06)

- **Фикстуры (колокация):** `RealEstateSortFilterToolbar.fixture.tsx`; `CategoryFiltersMapPickerScreenFooter` / `ExploreOpenPill` / `CoordinatePanel` — `*.fixture.tsx`; `ChatDialogMessageRow` / `ChatDialogComposer`; `ReviewsListHeader`; `AdvertisementMyAdsPaginatedList`.
- **Jest smoke:** `satib/cosmos/sc-m6-screen-decomposition.fixture.test.tsx` — монтирование представительных вариантов под `AppRestyleProvider` + `LinguiProvider` + `NavigationContainer`, мок `expo-symbols`.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm exec jest cosmos/sc-m6-screen-decomposition.fixture.test.tsx` — green. Список фикстур в UI Cosmos подхватывается после перезапуска `pnpm cosmos` (автоген **`cosmos.imports.*`**, в `.gitignore`).

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M5** (2026-04-06)

- **`RealEstateCategory.screen.tsx`:** **117** строк (было ~224); `realEstateCategoryScreenStyles`; тулбар сортировки/фильтров — `components/RealEstateSortFilterToolbar/`; пропсы экрана — `RealEstateCategory.types.ts` (`RealEstateCategoryViewProps`).
- **DoD SC-M5:** ≤ **180** строк и net −**100+**; `testID` тулбара сохранены.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm test -- RealEstateCategory` — green.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M4** (2026-04-06)

- **`Advertisement.screen.tsx`:** **79** строк (было ~252); `advertisementScreenStyles`; `AdvertisementMyAdsPaginatedList` (пагинированный список + `renderItem` + empty/footer); `AdvertisementScreenModals` + `pickAdvertisementScreenModalsProps`; хедер/filter bar/title search остаются композицией в screen.
- **DoD SC-M4:** ≤ **200** строк и net −**170+**.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm test -- Advertisement` (12 suite / 58 test) — green.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M3** (2026-04-06)

- **`Reviews.screen.tsx`:** **63** строки (было ~285); вынесены стили, шапка списка (`ReviewsListHeader`), тело скролла (`ReviewsHubScrollBody` с overlay + infinite/footer), блок модалок (`ReviewsScreenModals` + `pickReviewsScreenModalsProps`).
- **DoD SC-M3:** ≤ **200** строк и сильный net −строк; `FlatList`/`renderItem` не инлайнятся в `.screen.tsx`.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm test -- Reviews` — green.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M2** (2026-04-06)

- **`CategoryFiltersMapPicker.screen.tsx`:** **199** строк (было ~299); колокированные блоки `CategoryFiltersMapPickerCoordinatePanel`, `CategoryFiltersMapPickerExploreOpenPill`, `CategoryFiltersMapPickerScreenFooter`; `CategoryFiltersMapPicker.screen.view-props.ts`; `CategoryFiltersMapPickerScreenMergedStyles` экспорт из `CategoryFiltersMapPicker.screen.theming.ts`; публичный тип `CategoryFiltersMapPickerViewProps` — из `screens/CategoryFiltersMapPicker/index.ts`.
- **DoD SC-M2:** ≤ **200** строк и net **−100** приблизительно; `testID` `category-map-picker-*` сохранены.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm test -- CategoryFiltersMapPicker.fixture.test` — green.

## /build — **`satib-screens-cosmos-crystal-followup-2026-04-06`** **SC-M1** (2026-04-06)

- **ChatDialog.screen.tsx:** декомпозиция в `screens/ChatDialog/components/` — `ChatDialogMessagesList` (forwardRef + header «Загрузить ещё» / «Сегодня» + `ChatDialogMessageRow`), `ChatDialogComposer` (KAV + вложения + ввод + send); утилита `chatDialogSearchHighlight.ts` + unit-тест.
- **Метрика:** `ChatDialog.screen.tsx` **~111** строк (было ~332); **DoD SC-M1** выполнен.
- **Проверка:** `pnpm exec tsc --noEmit`, `pnpm test` — green.

## /build — **`satib-quality-gates-2026-04-06`** (закрыто, 2026-04-06)

- **QG-M1–M3, M5–M6 закрыты:** `AuthStackParamList` + `AUTH_ROUTER` + `AuthNavigator` (`SignIn`, `SignInPassword`); `SignInPassword.screen` на токены Crystal; `AppHeaderVariant` включает `'listing'`; `chatsRealtime.test` — узкий cast мока; `requisitesSettingsStorage.test` — `mod!`.
- **QG-M4 закрыт (продолжение `/build`):** `@types/react-test-renderer`; `wrapper.modal.fixture.test.tsx` — `globalThis` вместо `global`; правки unused/`tree!` в Modal-тестах; `paymentsApi.test.ts` — assert типов для `post`/`get` моков. **`pnpm exec jest wrapper/Modal`** — 6 suite / 22 test green.
- **Дополнительно (ранее в сессии):** `ChatListItem` / `toDetailsViewModel` / `PaymentHistoryCard` / навигация Contacts·OurCompany / `useZodTextFieldForm` / `AdvertisementFilterRow` / опциональный `priceText` у `HomeSectionItem`.
- **QG-M7 закрыт:** `buildHomeBlocks.test` / `LegalFooter.test` / `ChatDialog.screen.test` green; в композере чата — стабильные testID для вложений (CH-M13).
- **`pnpm test` (parallel) green:** `jest.config.cjs` — `testTimeout: 60_000`; `Favorites.integration.test.tsx` — `jest.setTimeout(120_000)` в describe (устранены флейки при maxWorkers).
- **QG-M8 закрыт `/build` 2026-04-06:** `jest.setup.ts` / тесты — `globalThis` вместо `global`; правки фикстур и типов (в т.ч. `HomeFeaturedHorizontal`, `HomeAccordionBlock`, `PaymentsViewProps`, `PolicyContent`, `RealEstateBlocksRenderers`, `chatsRealtime` double cast); barrel `SUBCATEGORIES_CARD_WIDTH` из `constants/homeSubcategoriesGrid`; `useAdvertisementMyAdsPagination` (`NonNullable<GetMyAdsParams['sort']>`, `_currency`); мок `@/api/chats` в `ChatDialog.connected.test` — `var` + присвоение в factory (hoist-safe). **`pnpm exec tsc --noEmit`** и **`pnpm test`** (920 tests) в `satib/` — exit 0.

## /reflect — **`chat-dialog-composer-keyboard-read-all-2026-04-05`** (2026-04-05)

- **Тема:** `ChatDialog` — iOS клавиатура (KAV только на композере); прочтение **всех** загруженных входящих (`markMessageRead` + `invalidateChatsOnRemoteUpdate`); `normalizeUserId` в `mapMessageToVm` + connected; тест RNTL на два входящих.
- **Артефакты:** `reflection-chat-dialog-composer-keyboard-read-all-2026-04-05.md`, `adr-20260405-chat-dialog-keyboard-read-receipts.md`, `rnd-chat-dialog-keyboard-read-receipts-2026-04-05.md`, `cursor-update-proposal-chat-dialog-composer-keyboard-read-all-2026-04-05.md`.
- **Memory Bank:** `tasks.md` — § Reflect complete + follow-up на CH-M7 + Backlog (bulk read, 403 users); `decisionLog.md` — строка ADR; `activeContext.md` — ссылка на follow-up.

## /build — RNTL smoke **`useDetailsExistingChatForAd`** (2026-04-06)

- **`satib/screens/Details/hooks/useDetailsExistingChatForAd.test.tsx`** — signed-out / пустой `itemId` без fetch; нет строки по `ad.id`; happy path: `getChats` → `getMessages`, `existingChatId`, `viewerIsSeller`, `previewLines`; fallback `lastMessagePreview`.
- **Backlog** (reflect): пункт RNTL smoke → **[x]** в `tasks.md`.
- **Проверка:** `pnpm --dir satib test -- useDetailsExistingChatForAd.test` — green (возможен известный `act` warning от async RQ в jsdom).

## /build — Jest **EXPO_OS** для expo-modules (2026-04-04)

- **`satib/jest.env.cjs`** — `process.env.EXPO_OS = 'ios'`; подключён **первым** в `setupFiles` через spread `jest-expo/jest-preset` (иначе merge пресета ставит user-файл **после** `jest-expo/setup.js` и предупреждение остаётся).
- **`jest.config.cjs`** — `...expoPreset` + явный порядок `setupFiles`; `moduleNameMapper` / `transform` сохранены из пресета с прежними оверрайдами.
- **Backlog:** пункт «Tests | infra EXPO_OS» → **[x]** в `tasks.md`.
- **Проверка:** `pnpm --dir satib test -- ActivePromotionsModal.fixture.test` — без `console.warn` EXPO_OS.

## /build — Crystal Phase E **E-M5 + E-M6** complete (2026-04-04)

- **E-M5 (E9):** все `satib/**/*.test.tsx`, `*.test.ts`, `*.fixture.tsx`, `*.integration.fixture.tsx` — без литералов `#[hex]` и `rgb(`/`rgba(` по контрольному `rg`; фикстуры на `appRestyleThemeLight.colors` (в т.ч. `ActivePromotionsModal`, `BlocksSectionList`, `ResilientBlockShell`, Home featured, `ImageCornerBadge`, `SymbolStatInline`, `ChatDialog`/`Payments` integration fixtures, `AppHeader` комментарий); **`briefHintToast.ts`** — pressable/text/border из темы + **`briefHintToast.test.ts`**.
- **E-M6:** таблица §Phase E в `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` (строка E9); **`tasks.md`** — родительский Crystal Phase E **[x]**; микротаски E-M5/E-M6 **[x]**.
- **Верификация:** `pnpm test` — `modal-fixtures.smoke`, `ActivePromotionsModal.fixture.test`, `briefHintToast.test` — green.

## /build — `satib-chats-ux-sync-epic-2026-04-04` **epic v1 close** + CH-M14 (2026-04-04)

- **Эпик (v1):** в `tasks.md` родительский пункт **Satib Chats** отмечен **[x]** при закрытых CH-M1–M14; CH-M9/CH-M15 — в описании как неблокирующие.

## /build — `satib-chats-ux-sync-epic-2026-04-04` **CH-M14** (2026-04-04)

- **CH-M14:** матрица RFC (step4) — RNTL `Chats.connected.test.tsx`: при падении `getChats` в модалке поиска показывается «Не удалось загрузить чаты»; `jest.mock('@/wrapper/Modal')`; в `beforeEach` — `focusManager.setFocused(true)` (иначе RQ retry зависает на `pause` без фокуса в Jest); `waitFor` до 5s из‑за `retryDelay`; продукт: `Chats.connected` — `loading={chatsQuery.isFetching && !chatsQuery.isError}` чтобы не перекрывать ошибку спиннером при `isError`.

## /build — `satib-chats-ux-sync-epic-2026-04-04` Sprint D **CH-M10, CH-M12, CH-M13** (2026-04-06)

- **CH-M10:** handoff — поведение `ChatSupportCard`, без фейкового `createChat`, варианты API TBD.
- **CH-M12:** `ChatDialog` — `tailMessageId` → `scrollToEnd` на смену последнего сообщения (не при «Загрузить ещё»).
- **CH-M13:** `attachmentActionsEnabled` (пока `false`), disabled + a11y на фото/клип.

## /build — `satib-chats-ux-sync-epic-2026-04-04` Sprint C **CH-M11** (2026-04-06)

- **CH-M11:** `chatsRealtimePayload` (`extractChatIdFromSocketPayload`, `CHAT_REALTIME_INVALIDATE_EVENT_NAMES` с `chat:stateUpdated`); `attachChatsRealtimeSocketHandlers` + корректный `off` при cleanup; handoff § «Матрица realtime»; комментарий `useChatsQuerySyncOnChatEvents`; Jest `chatsRealtimePayload` / `chatsRealtime`.

## /build — `satib-chats-ux-sync-epic-2026-04-04` Sprint C **CH-M8** (2026-04-06)

- **CH-M8:** резолв имён в списке чатов — `useChatCompanionTitles` (`useQueries` + `usersApi.getUserById`, `staleTime` 5 min, ключи `userByIdQueryKey`); `chatListTitleResolve` (UUID → усечение, ошибка → «Пользователь»); `Chats.connected` / поиск / навигация в диалог используют те же заголовки; Lingui `extract`+`compile`; Jest.

## /build — `satib-chats-ux-sync-epic-2026-04-04` Sprint B **CH-M4–CH-M7** (+ partial CH-M5) (2026-04-06)

- **CH-M4:** `chatsEndpoints` — `state`, `bulk/state`, `block`; `chatsApi` — `patchChatState`, `bulkChatState`, `blockUser`, `unblockUser`, `isChatActionNotSupportedHttpStatus`; Jest `chatsApi.stateBlock.test.ts`.
- **CH-M5 (partial):** `backend-handoff-chat-service-mobile-2026-04-04.md` — секция клиентских путей и поведения; unread schema / WS-матрица — по-прежнему TBD (**CH-M11**).
- **CH-M6:** `ChatDialog.connected` — мутации block/archive, `showBriefHintToast`, Lingui на строках меню/модалок, `lingui extract`+`compile`.
- **CH-M7:** авто `markMessageRead` для последнего входящего сообщения (`useEffect` + ref дедупликации по id).

## /build — `satib-chats-ux-sync-epic-2026-04-04` Sprint A **CH-M1–CH-M3** (2026-04-06)

- **CH-M1:** `satib/screens/ChatDialog/mapMessageToVm.ts` (`mapMessageDtoToDialogVm`), `ChatDialog.connected` — `useUserMeQuery` + `useAuth`; Jest `mapMessageToVm.test.ts`; RNTL — `isMine` для `senderId === me.id`.
- **CH-M2:** `satib/api/chats/useChatsTabUnreadIndicator.ts` (экспорт из `api/chats/index.ts`), `RootNavigator` — `unreadChats={useChatsTabUnreadIndicator(isSignedIn)}`; Jest `useChatsTabUnreadIndicator.test.tsx`; мок в `RootNavigator.bottomTabs.test.tsx`; `Profile.connected` — `DETAILS_CHATS_LIST_QUERY_KEY` для одного кэша с табом.
- **CH-M3:** `createAppCoreRuntime` — удалена подписка `chat:message_received` → `chatMessageReceived` в DataStore (ADR A); `AppCoreProvider.reactors.test.tsx` — push chat_message эмитит шину, бейдж DataStore остаётся 0.

## /microtasks — `satib-chats-ux-sync-epic-2026-04-04` (2026-04-06)

- **`memory-bank/tasks.md`:** § **Active Tasks** — родительский пункт эпика + **15** чекбоксов **CH-M1–CH-M15** (P0–P5, scope/depends/DoD); Backlog — синхронизация с CH-M2/M3/M5/M11 + 1 пункт `[discovered-by: microtasks]`.
- **RFC + hub + `activeContext` + `decisionLog`:** ссылки на Active Tasks; Coverage `/microtasks` [x].

## /sync_rfc — `satib-chats-ux-sync-epic-2026-04-04` (2026-04-04, + satib-home-screen-playbook)

- **RFC:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` — **Last synced** с явной отсылкой к `.cursor/skills/satib-home-screen-playbook/SKILL.md`; **Document links** — строка playbook; новая § **Связь с Home screen playbook** (CH-M2 side-query, event bus + invalidate guard, Triple Split, Metro `adr-20260404-metro-import-boundary-home-chrome`); **R&D References**, **Architecture decisions**, **Coverage Checklist** обновлены.
- **ADR:** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` · **R&D:** `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md` · **Handoff:** `memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md` · **Hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md` (строка playbook)
- **Memory Bank:** `decisionLog.md` (follow-up запись), `activeContext.md` (Notes).
- **Дальше:** `/microtasks` → `/build` (**CH-M1–M15**, старт **CH-M1–M2**).

## /archive — `details-existing-chat-preview-2026-04-06` (2026-04-06)

- **Архив:** `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/` — README + снимки reflection / ADR / R&D / cursor proposal + excerpt `tasks` / `progress`.
- **Memory Bank:** `tasks.md` — задача помечена *(ARCHIVED)*; в **Backlog** добавлены пункты `[discovered-by: archive]` (оптимистичное превью, метрики, Maestro push→Details); `activeContext.md` — фокус на Crystal E; RFC `rfc-details-reviews-product-polish-2026-04-06.md` — ссылка на смежный архив/ADR в **Document links**; feature hub — строка в таблице.
- **Тесты (DoD архива):** Jest по `detailsChatPreviewModel`, `chatsQueriesInvalidate`, `useChatsQuerySyncOnChatEvents`, RNTL/Cosmos по `ListingDetailsAskSection` — см. README архива § TESTING.

## /reflect — `details-existing-chat-preview-2026-04-06` (2026-04-06)

- **Сделано:** reflection + ADR + R&D + cursor proposal; обновлены `tasks.md` (Reflect complete + Backlog), `activeContext.md`, `decisionLog.md`.
- **Тема:** превью переписки на Details, `chatsQueriesInvalidate` / push / WS / focus, colocation `ListingDetailsAskSection` + Cosmos fixtures, `detailsChatPreviewModel` + Jest.
- **Дальше:** выполнено → **`/archive`** (см. блок выше).

## /build — Crystal Phase E — E-M2 + E-M3 production (2026-04-06)

- **`restyleTheme.ts`:** семантика `staticInfo*`, `howToOrder*`, `realEstateHeaderSearch*`, `realEstateToolbarSort*`.
- **Экраны:** `Advertisement.screen` (canvas/footer из темы), `EditContacts.connected` → `settingsScreenCanvas`, HowToOrder (InfoNote / StepSection / Content / SupportCard), Policy/Contacts/OurCompany (back + canvas через Restyle), NotFound + `WrapperNotFoundScreen` overlay, `RealEstateCategory.screen` (header chrome + sort wrap; удалены мёртвые стили filterBtn).
- **Organisms:** `IllustratedEmptyState`, `SettingsFlatListScreen` (default description color).
- **Контроль:** `rg '#|rgba' satib/screens/**/*.tsx` и `…/components/Organisms/**/*.tsx` без test/fixture/integration → **0**.
- **Jest:** suites по `Advertisement|EditContacts|Policy|HowToOrder|NotFound|RealEstateCategory`, плюс `IllustratedEmptyState`, `SettingsFlatListScreen` — green.
- **Дальше:** **E-M5** (фикстуры/тесты), **E-M6** (RFC §Phase E таблица + progress).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M12 (2026-04-06)

- **Docs / close-out:** **`progress.md`**, **`activeContext.md`**, RFC (таблица **D2–D4**, **D7**, DoD Details/Lingui, footer); **`tasks.md`** — пакет эпика **[x]**, **DR-M12 [x]**; опциональный **DR-M11** остаётся открытым.
- **`decisionLog.md`:** запись о закрытии scope эпика (без DR-M11).
- **Иммутабельный архив:** не создавался в этой сессии — следующий шаг **`/reflect`** → **`/archive`**.

## /build — `details-reviews-product-polish-2026-04-06` — DR-M10 (2026-04-06)

- **Handoff:** `memory-bank/backend-handoff-ads-details-similar-items-2026-04-06.md` — `GET /ads/:id`, поле **`similarItems`**, цепочка клиента (`mergeAdDetailsResponse` → `toDetailsViewModel` → `ListingDetailsSimilarSection`), чеклист ручной проверки на стейдже/проде, резолюция RFC **Open Q1** (fallback только после решения → **DR-M11**).
- **Код:** без изменений (as-built задокументирован).
- **Дальше:** **DR-M11** при согласовании fallback **или** **DR-M12** при финале эпика.

## /build — `details-reviews-product-polish-2026-04-06` — DR-M8 + DR-M9 (2026-04-06)

- **`useReviewsHubFlow`** (`satib/screens/Reviews/hooks/useReviewsHubFlow.ts`): вся оркестрация лент, overlay copy, мутации (reply / report / create / delete), модалки `useModalVisible` ×4; экспорт **`UseReviewsHubFlowArgs`**.
- **`Reviews.connected.tsx`:** `useLingui` + `useNavigation<NativeStackNavigationProp<AppStackParamList>>` + `useRoute` + `useQueryClient` → **`useReviewsHubFlow`** → **`ReviewsView`**.
- **Тесты:** `pnpm test -- Reviews` — **8** suites, **37** tests green.
- **Дальше:** **DR-M10** / **DR-M11** (similar listings) или **DR-M12** (docs при финале эпика).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M7 (2026-04-06)

- **`lingui extract` + `compile`** в `satib`; каталог **532** msgid, **402** missing в `en` — накопленный долг по приложению, не блок эпика Details.
- **Проверка scope Details:** скриптом по `en.po` — **нет** записей с `#: screens/Details/` и пустым `msgstr` (организм `ListingDetailsContent` без собственных `t\`` — copy из connected по ADR A).
- **Jest:** `pnpm test -- 'Details|listingReportComplaint|formatListingMetaLine|mergeListingSeller'` — **6** suites, **23** tests green.
- **Дальше:** **DR-M8** (`useReviewsHubFlow` / урезание `Reviews.connected`).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M6 (2026-04-06)

- **Жалоба на объявление:** причины только по **`id`** (`LISTING_REPORT_REASON_IDS`); **`label`** через **`buildLocalizedListingReportReasonCatalog(i18n)`** в connected → **`ReviewReportModal`**.
- **`buildListingComplaintBody`:** локализованные подписи в `text` + префикс **`Причины:`** / EN **`Reasons:`**; мутация читает актуальный каталог/`i18n` через **refs**.
- **Тесты:** `listingReportComplaint.test.ts`; таргетный Jest с **`Details.screen`** — green.
- **Локали:** новые msgid в **`en.po`**, `lingui compile`.
- **Дальше:** DR-M7 (полный extract/зелёные suites по эпику).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M5 (2026-04-06)

- **`ListingDetailsUiCopy`** + пропы секций без user-facing RU в `ListingDetailsContent/components/*`; **`listingMetaLine`** из **`formatListingMetaLine(meta, i18n)`** в connected.
- Удалён **`ListingDetailsContent/utils/formatListingMeta.ts`** (экспорт из `utils/index.ts`); логика мета-строки в **`satib/screens/Details/utils/formatListingMetaLine.ts`** + Jest.
- **`Details.connected`:** `useMemo` для полного ui-copy; **`DetailsView`** пробрасывает **`listingDetailsUiCopy`** и **`listingMetaLine`**.
- **Локали:** `lingui extract` / правки **`en.po`** для новых msgid / `compile`.
- **Тесты:** `pnpm test -- 'Details\.screen|formatListingMetaLine'` — green.
- **Дальше:** DR-M6 (жалоба: причины по id → labels; при необходимости донастройка meta), DR-M7 (полный extract-прогон по эпику).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M4 (2026-04-06)

- **`DetailsListingChromeCopy`** в `Details.types.ts`; проп **`listingChrome`** в `DetailsView`; экран без RU-литералов для chrome (share/favorite a11y, заголовки «Спросите…» / «Похожие…»).
- **`Details.connected`:** `useMemo` + Lingui для пяти строк; избранное: отдельные подписи **добавить** / **убрать**.
- **Локали:** `en.po` (msgstr для затронутых msgid), `lingui compile` (`en.js` / `ru.js` / каталоги).
- **Тесты:** `pnpm test -- Details.screen` — green.
- **Дальше:** DR-M5 (`ListingDetailsContent/**` chrome по ADR A).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M3 (2026-04-06)

- **Хуки Details:** `useDetailsListingHandlers`, `useDetailsAskSellerFlow`, `useDetailsScreenData`, `useDetailsReportComplaintFlow` — `Alert` / fallback тексты через `i18n._(t\`…\`)`; тело ошибок API без перевода.
- **Локали:** новые msgid в `en.po`, `lingui compile`; **«Ошибка»** (Details + Reviews) → EN **Error**.
- **Тесты:** `pnpm test -- 'Details\\.screen|mergeListingSeller'` — green.
- **Дальше:** DR-M4 (`Details.screen`), DR-M5 (`ListingDetailsContent` copy).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M2 (2026-04-06)

- **`Details.connected.tsx`:** overlay copy + все модалки (ask success, report intro/form/success/error) через `i18n._(t\`…\`)`; зависимость `detailsOverlayCopy` от `[i18n]`.
- **Локали:** `satib/locales/en.po` — EN для новых/затронутых msgid (в т.ч. общие «Отмена», «Готово», «Понятно»); `lingui compile`.
- **Тесты:** `pnpm test -- Details.screen` — green.
- **Дальше:** DR-M3 (хуки Details), DR-M4–M5, затем DR-M7 (полный extract-прогон по эпику).

## /build — `details-reviews-product-polish-2026-04-06` — DR-M1 (2026-04-06)

- **ADR Accepted — вариант A:** copy chrome для `ListingDetailsContent` из `Details.connected` (`ListingDetailsUiCopy` / сегменты в **DR-M5**); RFC и tasks обновлены; DR-M1 [x].
- **Тесты:** не применимы (только docs).
- **Дальше:** DR-M2 (Details.connected Lingui).

## /microtasks — `details-reviews-product-polish-2026-04-06` (2026-04-06)

- **tasks.md:** **DR-M1…DR-M12** в Active Tasks (5 фаз); Backlog — Cosmos/I18n при варианте B; Reviews hub duplicate → **DR-M8**.
- **RFC** — блок ссылок на атомарный чеклист и маппинг D↔DR.

## /sync_rfc — `details-reviews-product-polish-2026-04-06` (2026-04-06)

- **RFC** обновлён: approved, Document links, User Flows, Coverage Checklist, Execution Plan + Status.
- **ADR:** `adr-20260406-listing-details-i18n-boundary-options.md` (Proposed до D1).
- **tasks.md:** Active Tasks — эпик + D1–D7; Backlog — перекрёстная ссылка; Reviews hub backlog → track D5.
- **Дальше:** `/build` с **D1**; по выбору A/B — ADR → Accepted.

## Archive — `reviews-hub-2026-04-05` (2026-04-06)

- **Папка:** `memory-bank/archive/2026-04-06T1200-reviews-hub-2026-04-05/` — README, снимки reflection / ADR / R&D / cursor proposal / фрагменты tasks & progress.
- **Канон:** живые файлы остаются в `memory-bank/reflection/`, `decisions/`, `creative/`; hub обновлён § Archive.
- **Follow-up:** Backlog — `GET /reviews/by-buyer`, `useReviewsHubFlow`, report-chain test, reviews API logging hygiene (`[discovered-by: archive]`).

## /reflect — Reviews hub (`reviews-hub-2026-04-05`) (2026-04-06)

- **Reflection:** `memory-bank/reflection/reflection-reviews-hub-2026-04-05.md`
- **ADR:** `memory-bank/decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md` — два `useInfiniteQuery`, `buildReviewsOverlayMode`, клиент `by-buyer`, тело жалобы `reason` из UI.
- **R&D:** `memory-bank/creative/rnd-reviews-hub-2026-04-05.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-reviews-hub-2026-04-05.md`
- **Hub:** `memory-bank/features/reviews-hub-2026-04-05/README.md`
- **decisionLog:** Reflect + Archive (2026-04-06).
- **Дальше (после архива):** закрытие Backlog `GET /reviews/by-buyer` на бэкенде; Crystal E-M3 в зоне Reviews.

## /build — Crystal Phase E residual (`crystal-phase-e-residual-2026-04-06`) — E-M5 partial (fixtures/tests, 2026-04-06)

- **E-M5 (partial):** hex → `appRestyleThemeLight.colors` в `HomeRecommendationsGrid.fixture.tsx` / `HomeRecommendationsGrid.section.fixture.tsx`, `Home.integration.fixture.tsx`, `HomePushNotificationPrompt.fixture.tsx`, `Notifications.fixture.tsx` (+ `screenBg` из `settingsScreenCanvas` / `theme.colors` в Stateful demo), `NotificationFeedItem.fixture.tsx`, тесты `notificationFeedVm.test.ts`, `useNotificationsSelection.test.tsx`, `useNotificationsFeedSections.test.tsx`.
- **Тесты:** `pnpm exec jest` (satib) — `notificationFeedVm`, `useNotificationsSelection`, `useNotificationsFeedSections`, `HomeRecommendationsGrid.test` — green.
- **Дальше:** полный `rg` по glob `*.fixture.tsx` / `*.test.tsx` / `*.integration.fixture.tsx` в `satib` до DoD E-M5; затем E-M6 (RFC §Phase E table).

## /build — Crystal Phase E residual (`crystal-phase-e-residual-2026-04-06`) — E-M1 production (2026-04-06)

- **E-M1 (prod):** Restyle/`useTheme` — `SortSelectWithSearch`, `HomeRecommendationsGrid`, `HomeSearchFakeHeader`; `ActivePromotionsModal.styles` border на `promotionStatusInsufficient`; `ListingDetailsSellerSection` — SVG stroke через плейсхолдер + `listingDetailsDecorativeIconStroke`.
- **Тесты:** `pnpm test -- "SortSelectWithSearch|HomeRecommendationsGrid|ListingDetailsSeller|HomeSearchFake|ActivePromotionsModal|Details.screen"` — green.
- **Дальше:** E-M5 (fixtures/tests hex), E-M2 остаток Notifications fixtures, E-M3 Home/Favorites/Payments fixtures, E-M6.

## /build — Crystal Phase E residual (`crystal-phase-e-residual-2026-04-06`) — E-M0 + E-M4 (2026-04-06)

- **E-M0 (RF-C1):** `rg '@shopify/polaris-tokens'` в `satib` — только `satib/theme/restyleTheme.ts`.
- **E-M4:** семантика **`categoryFilterSectionBorder`**, **`categoryFilterPrimaryText`**, **`categoryFilterSecondaryText`**, **`categoryFilterChevronTint`**, **`categoryFilterFieldSurface`** в `restyleTheme.ts`; миграция `CategoryFilters.screen` (Restyle canvas/footer/CTA вместо ThemedView+hex), `FilterAccordionBlock`, `ProcessorAccordionBlock`, `PriceFilterBlock`, `CategoryFilters.itemRenderers` (цвет подписи exchange).
- **Тесты:** `pnpm test -- CategoryFilters` — 13 suites, 48 tests green.
- **Дальше:** E-M1 (компоненты listing/home organisms + fixtures), E-M2/E-M3/E-M5 (остаточные hex в tests/fixtures и организмах), E-M6 (RFC таблица после E-M5).

## /build — Reviews hub (overlay + infinite + tabs + API client) (2026-04-05)

- **Контекст:** в Memory Bank не было отдельного RFC на эпик; реализация по запросу продукта (см. сессию в репо): экран отзывов как у Home/Notifications — `ScreenOverlayState`, pull-to-refresh, `onEndReached` + `useInfiniteQuery`, вкладки «Обо мне» / «Мои оценки», клиент `listReviewsByBuyer` → `GET /reviews/by-buyer/:buyerId` (контракт зеркален `by-seller`).
- **Код:** `satib/screens/Reviews/` (`data/useReviewsInfiniteQueries`, `hooks/buildReviewsOverlayMode`, `Reviews.connected/screen/types`, `ReviewsHubTabs`, Restyle в карточках/сводке), `satib/api/reviews/reviewsEndpoints.ts` + `reviewsApi.ts`, `ReviewReplyModal` — до 4000 символов / 10 строк.
- **i18n:** `pnpm exec lingui extract` (каталоги обновлены; полный EN — отдельный проход).
- **Тесты:** `pnpm test -- "screens/Reviews|api/reviews/reviewsApi"` — 6 suites, 25 tests green (известные act-предупреждения RQ/модалок в connected test).
- **Backlog:** зафиксировано в `tasks.md` — бэкенд должен реально отдавать `by-buyer`; опционально `pnpm run compile` перед релизом; интеграционный тест цепочки report — уже был в backlog.

## Archive — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (2026-04-04)

- **Папка:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/` — README, снимки RFC / ADR / R&D / reflection / cursor proposal / tasks-фрагмент / полный `progress.md` на момент архива.
- **RFC / hub:** статус archived; Document links → archive path; feature hub — строка Archive + снимок tasks.
- **tasks.md:** эпик перенесён в **Reflect complete (2026-04-04)**; активный детальный план удалён (сохранён в snapshot).
- **Backlog [discovered-by: archive]:** Maestro e2e tap по push с `actionUrl`.

## Reflect — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (2026-04-04)

- **Reflection:** `memory-bank/reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` — итог B1–B3, риски, interim Q1–Q2, next `/archive`.
- **R&D:** `memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` — сравнение linking-only vs pure resolver + apply vs remote registry; выбор B.
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` — fixtures для `ScreenCopy`, modal→navigate, skill notifications.
- **ADR:** новый файл не создавался — канон B3 уже в `adr-20260404-notifications-action-url-deeplink.md`.
- **Backlog [discovered-by: reflect]:** полный `tsc` satib; унификация whitelist с `linking` — в `tasks.md` § Backlog.

## /build — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (2026-04-04, B3 M7–M11)

- **B3:** `resolveNotificationActionUrl` + `applyNotificationActionResolution` (`satib/core/notifications/`); whitelist `satib:` / paths / HTTPS-хосты; `PushNotificationsRuntime` и модалка ленты через общий резолвер; tertiary «Перейти» в `ActionModal`; тесты `resolveNotificationActionUrl.test.ts`, расширены `useNotificationsSelection`, `Notifications.connected.test`.
- **ADR:** `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`; RFC Q1–Q2 закрыты interim v1.
- **Lingui:** `en.po` msgstr для «Перейти» → `Go`; `pnpm exec lingui extract` + `compile`.
- **Cosmos:** `Notifications.fixture.tsx` — `goActionLabel` в `copyStub`; тест — `_id` в моке `dismiss` (`useNotificationsSelection.test.tsx`).
- **tasks.md:** bundle и M7–M11 отмечены выполненными; следующий шаг — `/reflect` / архив.
- **type-check:** полный `tsc` в `satib` по-прежнему падает на сторонних файлах; по зоне уведомлений после правок — без ошибок.

## /build — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (2026-04-04, M1–M6)

- **B1:** `LIVE_BALANCE_DTO_EXAMPLE` + тесты (`bonuses`, live shape), комментарий DTO → handoff OpenAPI gaps.
- **B2:** `useEditContactsFlow.test.tsx`; `useRequisitesSettingsFlow.test.tsx` — второй save; `Settings.connected.test.tsx` — guard без `me.id`, исправлены моки (`@react-navigation/native` partial, `@/core` tokenManager, `authApi`).
- **Код:** `useDeleteAccountAction` — статический `import { authApi }` (Jest/моки); `useDeleteAccountAction.test.tsx` — `requireActual` для `@/api/config`.
- **Тесты (таргет):** `mapBalanceDtoToWalletDisplay.test.ts`, `useEditContactsFlow.test.tsx`, `useRequisitesSettingsFlow.test.tsx`, `Settings.connected.test.tsx`, `useDeleteAccountAction*.test.tsx` — green.
- **Следующий шаг:** B3 M7–M11 после RFC Q1–Q2; родительский чеклист в `tasks.md` — M7+ открыты.

## Sync RFC — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (2026-04-04)

- **RFC** синхронизирован с `sync_rfc_improved`: статус approved, таблица микротасков M1–M11, Open Questions Q1–Q2 для whitelist `actionUrl`.
- **Hub:** `memory-bank/features/profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`; **tasks.md** — чеклист M1–M11.
- **Следующий шаг:** B3 (M7–M11) после ответов на Q1–Q2; при необходимости закрыть родительский bundle-чекбокс после M11.

## Archive — `profile-menu-badges-live-2026-04-03` (2026-04-03)

- **Папка:** `memory-bank/archive/2026-04-03T2315-profile-menu-badges-live-2026-04-03/` — README, снимки `tasks` / `progress` / `activeContext`, копии reflection + cursor proposal.
- **Тесты:** `Profile.connected.test.tsx` — green перед архивацией.
- **Backlog [discovered-by: archive]:** общий хук для unread чатов при нескольких потребителях (`tasks.md`).

## Archive — `home-require-cycle-hygiene-2026-04-04` (2026-04-04)

- **Папка:** `memory-bank/archive/2026-04-04T1800-home-require-cycle-hygiene-2026-04-04/` (README + снимки reflection, ADR, R&D, cursor proposal, tasks, progress).
- **RFC:** в `rfc-home-resilient-loading-block-states-2026-03-27.md` добавлена секция **Related engineering archives** со ссылкой на этот архив.
- **tasks.md:** детальный блок задачи свёрнут; активная ссылка — архив + одна строка в Active Tasks.
- **Следующий шаг:** `/van`.

## Reflect — `home-require-cycle-hygiene-2026-04-04` (2026-04-04)

- **Контекст:** Level 2 hygiene после `/build` — вынос `HOME_HEADER_CHROME_*` в `satib/constants/homeHeaderChrome.ts`, 11 импортов на `@/constants/homeHeaderChrome`, shim `homeChrome.ts`.
- **Доки:** `reflection-home-require-cycle-hygiene-2026-04-04.md`, ADR `adr-20260404-metro-import-boundary-home-chrome.md`, R&D `rnd-home-require-cycle-hygiene-2026-04-04.md`, cursor proposal.
- **Следующий шаг:** опционально `/archive` для снимка или сразу `/van`; ESLint restricted-imports — по желанию из cursor proposal.

## Reflect — `profile-menu-badges-live-2026-04-03` (2026-04-03)

- **Контекст:** одинаковые бейджи «5» у «Сообщения» и «Уведомления» на Profile — из **`badgeCount` в константах**, не из RQ invalidate.
- **Код:** `profileMenu.ts` без мок-счётчиков; `Profile.connected` — `useQuery` чатов (`filter: 'all'`) + подсчёт unread, `useNotificationUnreadCountQuery({ enabled: isSignedIn })`; хук расширен `enabled`.
- **Тесты:** `Profile.connected.test.tsx` (моки + `waitFor`).
- **Доки:** `reflection-profile-menu-badges-live-2026-04-03.md`, `cursor-update-proposal-profile-menu-badges-live-2026-04-03.md`, skill `.cursor/skills/satib-notifications/SKILL.md`.
- **Backlog:** optional loading UX для бейджа сообщений (`tasks.md`).

## Reflect — `notifications-invalidate-debounce-2026-04-03` (2026-04-03)

- **ADR:** `adr-20260403-notifications-query-invalidate-debounce.md` (центральный debounce 400 ms, `invalidateNotificationListQueries`, без settings).
- **R&D:** `creative/rnd-notifications-invalidate-debounce-2026-04-03.md`.
- **Reflection + cursor proposal:** `reflection/reflection-notifications-invalidate-debounce-2026-04-03.md`, `reflection/cursor-update-proposal-notifications-invalidate-debounce-2026-04-03.md`.
- **Hub:** `features/notifications-invalidate-debounce-2026-04-03/README.md`.
- **RFC:** `rfc-notifications-global-state-push-ux-2026-04-03.md` — Status A5 ✅, таблица as-is / переиспользуемые модули обновлены.
- **decisionLog / tasks / activeContext** синхронизированы.

## /build idle + hygiene — `notifications-screen-copy-types-2026-04-03` (2026-04-03)

- **Контекст:** в `tasks.md` / `activeContext` нет активной задачи; точечный `/build` по открытому `Notifications.connected`.
- **Типы:** убран битый импорт `HomeCopy` из `Home.types`; введены `NotificationsSectionLabels`, `NotificationsScreenCopy` (`sectionLabels` + базовый `NotificationsCopy`); `NotificationsViewProps.copy` типизирован явно.
- **Connected:** `useMemo(viewProps)` — в deps добавлен `copy` (корректное обновление при смене локали); убраны лишние пустые строки.
- **Fixture:** `copyStub` с `sectionLabels`, без `as any`.
- **Jest:** `Notifications.connected.test.tsx` — green.

## Build — `notifications-invalidate-debounce-2026-04-03` (2026-04-03)

- **Код:** `notificationQueriesInvalidate.ts` — `invalidateNotificationListQueries`; `useDebouncedNotificationQueryInvalidation` (400ms debounce на `notifications:invalidate`); `NotificationQueryInvalidationBridge` в `AppWrapper` после `AppAuthRuntime`.
- **Удалены** per-screen слушатели invalidate из `Home.connected`, `Chats.connected`, `Notifications.connected`; `notificationsInvalidate.ts` → общий helper.
- **Тесты (green):** `notificationQueriesInvalidate.test.ts`, `useDebouncedNotificationQueryInvalidation.test.tsx`, `notificationsInvalidate.test.ts`, обновлены `Home.connected.test.tsx`, `Chats.connected.test.tsx`.
- **Компромисс:** без `AppCoreProvider` (Cosmos/tests без core) событие шины не триггерит инвалидацию — ожидаемо.

## Build — `notification-settings-wire-normalize-2026-04-03` (2026-04-03)

- **Код:** `notificationChannelSettingsNormalize.ts` — `normalizeNotificationChannelSettingsDto` (camel + snake), `isEmptySettingsResponseBody`; `notificationApi.getSettings` / `patchSettings` всегда отдают `NotificationChannelSettingsDto`; при пустом теле PATCH — `getSettings()`.
- **Тесты:** `notificationChannelSettingsNormalize.test.ts`; расширен `notificationApi.settings.test.ts` (snake GET, 204+refetch).
- **Доки:** патч `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.

## Build — `chats-header-notification-bell-2026-04-03` (2026-04-03)

- **Код:** `Chats.connected` — `useNotificationUnreadCountQuery`, `onPressNotifications` → `getParent<AppStackParamList>()?.navigate(Notifications)` (инвалидация по шине — см. **`notifications-invalidate-debounce-2026-04-03`** в `AppWrapper`, не в Chats).
- **View:** `ChatsView` — пропсы `notificationUnreadCount`, `notificationsAccessibilityLabel`, `onPressNotifications`; иконка без `as any`; `testID` `chats-notifications-button`; бейдж `dot` при `count > 0`.
- **Тесты:** `Chats.connected.test.tsx` — мок notification API; сценарий навигации на Notifications.

## Archive — `notifications-global-state-push-ux-2026-04-03` (2026-04-03)

- **Папка:** `memory-bank/archive/2026-04-03T2200-notifications-global-state-push-ux-2026-04-03/` (README + снимки RFC, reflection IDEA/RESULT, ADR, handoff push, status-and-gaps, матрица приёмки).
- **RFC** обновлён: `status: archived`, блок **Archive (when done)** заполнен.
- **tasks.md:** эпик перенесён в **Reflect complete**; в Active остаётся только микрочеклист settings и прочие задачи.

## Build — `notifications-settings-api-2026-04-03` (2026-04-03)

- **API:** `GET/PATCH /notification/settings` — `notificationEndpoints`, `NotificationChannelSettingsDto` / `Patch`, `notificationApi.getSettings` / `patchSettings`; тест `notificationApi.settings.test.ts`.
- **RQ:** `useNotificationSettingsQuery` (`enabled: isSignedIn`), `usePatchNotificationSettingsMutation` + `setQueryData`; тест `usePatchNotificationSettingsMutation.test.tsx`.
- **UI:** `NotificationsSettings` — rows (секции + info + toggles), id каналов `channel-email|sms|push`; `NotificationToggleItem.switchDisabled`; второй `StatusModal` для PATCH; fixture на `rows`.
- **Доки:** `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- **i18n:** Lingui extract/compile; EN для новых строк экрана.
- **Jest:** connected test + моки auth/query/mutation; fixture test без duplicate key.

## Build — `notifications-global-state-push-ux-2026-04-03` Phase C (2026-04-03)

- **C1:** `memory-bank/backend-handoff-notifications-push-2026-04-03.md`.
- **C2:** `memory-bank/decisions/adr-20260403-notifications-expo-push-bridge.md`.
- **C3:** `NotificationSessionCleanup` + `NOTIFICATION_QUERY_ROOT`, `AppWrapper`; MMKV clear объединён с RQ (убран дубль из `PushNotificationsRuntime`); тест `NotificationSessionCleanup.test.tsx`.
- **C4:** структурные логи `notification.bridge.*` в `PushNotificationsRuntime` (без title/body/token).

## Build — `notifications-global-state-push-ux-2026-04-03` Phase B4 (2026-04-03)

- **Код:** карусель в `useHomeNotificationPushPrompt` (очередь MMKV, primary «Далее» / «Перейти», прогресс, 404 → `removeStagingItemById`); сверка с feed при `!hasNextPage` через `pushStagingReconcile` + `replaceStagingItems`; `ActionModal` — `primaryLoading`.
- **Тесты:** `pushStagingReconcile.test.ts`, расширены staging/hook tests; Jest green по затронутым suite.
- **Memory bank:** `tasks.md` — B4 done.

## Build — `notifications-global-state-push-ux-2026-04-03` Phase B2+B3 (2026-04-03)

- **Код:** `pushNotificationStaging` — `promptPending`, `acknowledgeNotificationPrompt`; `useNotificationFeedQuery` — опция `enabled`; хук `useHomeNotificationPushPrompt` (фокус Home, RQ превью, primary → POST read + навигация); `Home.connected` — `ActionModal` + Lingui; экспорт фасада в `core/notifications/index`.
- **Типизация:** параметр навигации хука — `NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>['navigation']` (совпадает с `HomeScreen`).
- **Тесты (green):** `pushNotificationStaging.test.ts`, `useHomeNotificationPushPrompt.test.tsx`, `Home.connected.test.tsx`.
- **Memory bank:** `tasks.md` — B2/B3 отмечены done; `activeContext` — следующий шаг B4.

## /build idle (2026-04-04)

- Повторный вызов **`/build`** без подкоманды: **`activeContext`** — нет активной задачи; последняя закрытая — `home-require-cycle-hygiene-2026-04-04`. Реализация не требуется. Следующий шаг: **`/van`** или взять пункт из **`memory-bank/tasks.md` → Backlog**.

## Build — `home-require-cycle-hygiene-2026-04-04` (2026-04-04)

- **Код:** `satib/constants/homeHeaderChrome.ts` (канон `HOME_HEADER_CHROME_BG/FG`); `satib/screens/Home/constants/homeChrome.ts` — re-export; навигация, `AppWrapper`, `AppHeader`, `ScreenOverlayState`, `HomeGlobalEmptyState`, Details, Listing hero, RealEstate renderers, `HomeBlocksRenderers` — импорт `@/constants/homeHeaderChrome`.
- **Доки:** ADR `adr-20260403-home-chrome-homefeed-deferred-ads.md` + skill `satib-home-screen-playbook`.
- **Тесты:** `Home.screen.test`, `Home.connected.test`, `HomeBlocksRenderers.test` — green. Полный `pnpm type-check` — прежние ошибки вне scope задачи.

## Security audit — `/agent audit` (2026-04-04)

- **Отчёты:** обновлён **`AGENT.md`** (аудит 2026-04-04); копия **`memory-bank/audit/audit-20260404.md`**.
- **Итог:** `satib/.env` не в git index + в `.gitignore`; статика без критичных паттернов; **37** npm advisories (преимущественно dev). **activeContext** — фокус обновлён.

## Archive — `home-tech-debt-resilience-2026-04-03` (2026-04-04)

- **Immutable snapshot:** `memory-bank/archive/2026-04-04T1500-home-tech-debt-resilience-2026-04-03/` (README + snapshots: reflection, ADR, R&D, RFC resilient, audit-20260404, tasks, progress).
- **Итог:** эпик Level 3 закрыт; `tasks.md` / `activeContext.md` синхронизированы; в Backlog добавлен пункт [discovered-by: archive] по `satib/docs/navigation.md`.

## Agent mode — `/agent init` (2026-04-03)

- Создан **`.agentignore`**; **`AGENT.md`** — раздел Initialization; сканирование сигнатур без ложных срабатываний в исходниках; детали в `activeContext.md`.

## Security audit — `/agent audit` (2026-04-03)

- **Отчёты:** `AGENT.md` (таблицы high/medium/low), копия `memory-bank/audit/audit-20260403.md`.
- **Итог:** 1 операционный блокер SCM (`satib/.env` tracked); десятки advisories в **dev**-зависимостях (`satib/` `pnpm audit`, преимущественно `eas-cli`); статический анализ прикладного кода — без критичных anti-pattern в выборке.
- **activeContext:** добавлен раздел «Текущий фокус — audit».

## Reflect / Debrief — `home-tech-debt-resilience-2026-04-03` (2026-04-03)

- **Task:** Level 3 — техдолг Home (cycles, `HomeFeed`, resilient overlay, defer ads).
- **Reflection:** `memory-bank/reflection/reflection-home-tech-debt-resilience-2026-04-03.md`
- **ADR:** `memory-bank/decisions/adr-20260403-home-chrome-homefeed-deferred-ads.md`
- **R&D:** `memory-bank/creative/rnd-home-cold-start-query-ordering-2026-04-03.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-tech-debt-resilience-2026-04-03.md`
- **Итог:** артефакты reflect записаны; `decisionLog` / `tasks` / `activeContext` синхронизированы; **следующий шаг:** `/archive`.

## Build — `home-tech-debt-resilience-2026-04-03` (2026-04-03)

- **Повторный `/build` (idle):** эпик уже закрыт; таргетная проверка Jest (`useHomeBackendViewModel.integration`, `Home.screen`) — green.

- **Код:** `satib/screens/Home/constants/homeChrome.ts`; тип `HomeBlocksStatusMap`; маршрут вложенного стека `HomeFeed` (вместо дубля `Home`); `buildHomeOverlayMode` — приоритет initial loader над empty; правки nested `navigate` и AuthSegmentedTabs/SignInSmsStart (убраны мёртвые импорты хрома).
- **M6 (follow-up сессия):** `useHomeCategoriesData` → `categoriesTreeReady` (`categoriesTreeQuery.isFetched`); `useHomeAdsData(settings, { enabled })`; `useHomeBackendViewModel` — ads-запросы после дерева; `isInitialLoading` включает `!categoriesTreeReady`; интеграционный тест «ads не дергаются до resolve дерева».
- **Тесты:** Home + integration + RequisitesSettings + RootNavigator bottom tabs — green.

## Reflect / Debrief — Satib Home requests integration (2026-04-03)

- **Task:** `home-requests-integration-2026-04-03` (Level 3)
- **Reflection:** `memory-bank/reflection/reflection-home-requests-integration-2026-04-03.md`
- **ADR:** `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
- **R&D:** `memory-bank/creative/rnd-home-react-query-decomposition-2026-04-03.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-requests-integration-2026-04-03.md`
- **Итог:** Home на backend-данных с декомпозицией view-model, `HomeSubcategories`, тестами; микротаски M1–M9 закрыты. В Backlog вынесены follow-up: require-cycles, уникальные имена экранов, сверка с RFC resilient, perf, Maestro.

## Debrief — Satib auth transport (2026-03-30)

- **Reflect:** `memory-bank/reflection/reflection-satib-auth-bearer-mode-2026-03-30.md` (task_id: `satib-auth-bearer-mode-2026-03-30`)
- **Сделано:** в `satib/.env` выставлено `EXPO_PUBLIC_AUTH_TRANSPORT=bearer` (вместо `cookie`), чтобы рантайм использовал цепочку `TokenManager` + `Authorization: Bearer` + `POST /auth/refresh` с телом `{ refreshToken }`.
- **Примечание:** после смены env нужен перезапуск Metro/нативной сборки; при mismatch контракта (только cookies без токенов в JSON) см. новый пункт Backlog в `memory-bank/tasks.md` [discovered-by: reflect].

## Docs / RFC Sync (2026-03-31, Chats prod-like mock-server)

- RFC: `memory-bank/rfc/rfc-chats-prod-mock-server-2026-03-31.md`
- Цель: подключить SQL-backed mock-server (Docker) к `Chats`/`ChatDialog` + расширить контракт до prod-like (search/sort/pagination, message ops, idempotency).
- Следующий шаг: реализация по microtasks M1–M8 в `memory-bank/tasks.md` (PLAN → RESULT).

## Build (2026-03-31, Chats prod-like mock-server — phase M1–M8)

- Mock-server:
  - `GET /serverApi/chats` (filter/search/sorting + derived lastMessage/isUnread): `satib/dev/mock-server/src/routes/chats.mjs`
  - Messages: pagination/search через `cursor/limit/search/order` на `GET /serverApi/chats/:id/messages`
  - Mutations: `PATCH /serverApi/messages/:id/read`, `DELETE /serverApi/messages/:id`, `PATCH /serverApi/messages/:id`
  - Idempotency: `message_idempotency` + `Idempotency-Key` для `POST /serverApi/chats/:id/messages`
  - DB schema: `messages.editedAt/deletedAt` + `message_idempotency` (best-effort ALTER для существующих db)
- Mobile:
  - `satib/api/chats/chatsApi.ts`: добавлены `getChats`, `getMessages(params)`, `markMessageRead`, `deleteMessage`, `editMessage`, idempotency header на send
  - `satib/screens/Chats/Chats.connected.tsx`: подключен серверный список (React Query)
  - `satib/screens/ChatDialog/ChatDialog.connected.tsx`: запрос сообщений с params + invalidate списка чатов после send; убран fallback на messagesMock
- Tests:
  - Обновлены connected-тесты `Chats.connected.test.tsx`, `ChatDialog.connected.test.tsx` под React Query и серверные данные (green).

## Docs / RFC Sync (2026-04-03, Satib Home requests integration)

- RFC: `memory-bank/rfc/rfc-home-requests-integration-2026-04-03.md`
- Цель: Home работает на backend-данных (ads/categories/notification), поддерживает drill-down категорий, search CTA, runtime settings (`version=24`, `market/locale` из настроек) и покрыт интеграционными тестами.
- Следующий шаг: `/build` по microtasks M1–M9 из `memory-bank/tasks.md`.

## Build (2026-03-31, Chats prod-like mock-server — optional M9 realtime)

- Mock-server:
  - Добавлен Socket.io сервер (feature-flag `MOCK_REALTIME=1`): `satib/dev/mock-server/src/server.mjs`, `satib/dev/mock-server/src/config.mjs`
  - Эмиссия событий: `message.created|updated|deleted`, `chat.updated` в `satib/dev/mock-server/src/routes/chats.mjs`
- Mobile:
  - Добавлен realtime-адаптер `satib/api/chats/chatsRealtime.ts` (socket.io-client) → делает invalidate кэша, HTTP остаётся source of truth
  - Подключено в `Chats.connected.tsx` и `ChatDialog.connected.tsx` под флагом `EXPO_PUBLIC_SATIB_CHAT_REALTIME=1`

## Archive / users-service Profile stack (2026-03-26T2230)

- **Docs / RFC Sync (2026-03-26, NotificationsSettings local toggles):**
  - RFC: `memory-bank/rfc/rfc-notifications-settings-local-toggle-storage-2026-03-26.md`
  - Decision: storage-only persist гранулярных toggles (без backend), через `core/storage/SyncStorage` (MMKV + safe fallback).
  - Следующие шаги: `/microtasks` (уже синхронизированы в `tasks.md`) → `/build` (реализация + Jest/RNTL).

- **Build (2026-03-26, NotificationsSettings local toggles):**
  - Storage: `satib/screens/NotificationsSettings/utils/notificationsSettingsStorage.ts` (ключ `notificationsSettings.categoryToggles.v1`)
  - Helpers: `notificationsSettingsToggleHelpers.ts` + unit tests
  - Connected: load+merge на init, save-per-toggle на `onToggle`
  - Tests: `pnpm --dir satib test -- --runTestsByPath screens/NotificationsSettings/NotificationsSettings.connected.test.tsx screens/NotificationsSettings/utils/notificationsSettingsToggleHelpers.test.ts` ✅

- **Build follow-up (2026-03-26, NotificationsSettings F1–F4):**
  - Constants: `NotificationsSettings.constants.ts` + test на уникальность id
  - Theme: description color без `rgba`, через `descriptionColor` из `theme.colors.notificationMeta`
  - Perf: debounce save (300ms) + flush on unmount; connected test на timers
  - Cosmos: `NotificationsSettings.fixture.tsx` + fixture smoke test

- **Reflect (2026-03-26, NotificationsSettings local toggles):**
  - Reflection: `memory-bank/reflection/reflection-notifications-settings-local-toggle-storage-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-notifications-settings-local-toggle-storage.md`
  - R&D: `memory-bank/creative/rnd-notifications-settings-local-toggle-storage.md`
  - Archive: `memory-bank/archive/2026-03-26T2355-notifications-settings-local-toggle-storage/`

## Docs / RFC Sync (2026-03-26, AppTextField global input)

- RFC: `memory-bank/rfc/rfc-app-text-field-global-input-2026-03-26.md`
- Code: `satib/components/Molecules/AppTextField/*` (ref focus/blur, focus-chain, auto-scroll modes, Zod validation, demos/fixtures/tests)
- **Build (2026-03-26, AppTextField adoption wave — profile forms):**
  - `satib/screens/EditEmail/EditEmail.screen.tsx`: migrated to `AppTextField` (statuses + errorText driven by connected).
  - `satib/screens/EditContacts/EditContacts.screen.tsx`: migrated to `AppTextField` (readonly phone via `editable={false}`).
  - Cleanup: удалены legacy `components/Molecules/SettingsFormTextField/*` и `components/Molecules/SettingsFormTextFieldWithRightIcon/*`.
  - UX hardening (EditEmail): корректный enable/disable “Сохранить” (без `hasChanges` гейта), loading-lock на `updateMe`, error modal с retry.
  - Tests: таргетные `EditEmail.connected.test.tsx`, `EditContacts.connected.test.tsx`, `AppTextField.test.tsx` — green.
  - **Follow-up (EditContacts):** phone сделан editable через `PhoneField` + `AuthFlagSelectModal`, location picker подключен через `RequisitesLocationModal`, `phone` добавлен в `UpdateUserPayload` и отправляется в `PUT /users/me`; тесты дополнены кейсами open/select location и payload-assert на обновлённый phone.
  - **Follow-up (decomposition + Cosmos forms):** `EditContacts.connected` и `EditEmail.connected` порезаны через `useEditContactsFlow`/`useEditEmailFlow`; добавлены Cosmos fixtures + fixture smoke tests для `EditContacts` и `EditEmail`; `RequisitesSettings` fixture прогнан в том же пакете.
- **Reflect (2026-03-26, RequisitesSettings form hardening):**
  - Reflection: `memory-bank/reflection/reflection-requisites-settings-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-requisites-settings-local-draft-and-validation.md`
  - R&D: `memory-bank/creative/rnd-requisites-settings-form-architecture.md`
  - Итог: `RequisitesSettings` переведён на `AppTextField`/`PhoneField`, добавлены Zod-валидация (blur+submit), автоскролл+focus-chain, picker-поле “Город, область” с модалкой, локальные `draft/lastSaved`, и action в `StatusModal` (“Поделиться” + превью).
  - **Build follow-up:** заменён `validationAttempt` → `submitResult { attemptId, ok, firstInvalidField }` (меньше связности flow→view, детерминированный фокус первого ошибочного поля). Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** внедрён typed registry props: `labels/values/placeholders/errors` + `onChangeField` вместо десятков однотипных props. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** phone sub-model вынесен в отдельный модуль (`requisitesPhoneModel.ts`), `useRequisitesSettingsFlow` больше не держит phone-парсинг/цифры/страны напрямую. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** draft storage hardening: debounce (300ms) + `flushRequisitesSettingsDraft()` (blur/unmount) + draft key v2 с fallback на v1. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/requisitesSettingsStorage.test.ts screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** validation error model: `RequisitesSettings.validation` возвращает `errorKey`, а строки формируются в `useRequisitesSettingsFlow` через Lingui. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/RequisitesSettings.validation.test.ts screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** pure helpers extraction: `buildRequisitesPreviewText/buildRequisitesShareMessage/applyLocationToForm/computeSaveDisabled` вынесены в `requisitesSettingsHelpers.ts` + unit tests. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/requisitesSettingsHelpers.test.ts screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Build follow-up:** `AppTextField` picker preset: добавлен `mode='picker'` (read-only button + chevron + a11y) и применён к полю “Город, область”. Tests: `pnpm --dir satib test -- --runTestsByPath screens/RequisitesSettings/RequisitesSettings.connected.test.tsx` ✅
  - **Archive (2026-03-26):** `memory-bank/archive/2026-03-26T1809-requisites-settings-2026-03-26/` (README + snapshots reflection/ADR/R&D + excerpts progress/tasks)

- **Закрыто:** эпик `users-service-profile-stack-2026-03-26` — immutable snapshot: `memory-bank/archive/2026-03-26T2230-users-service-profile-stack/` (`README.md`, снапшоты tasks/progress, RFC, ADR, R&D, reflection, cursor proposal).
- **Тесты на момент архива:** `pnpm --dir satib test -- Profile.connected mapBalance requisitesMapping MyWallet.connected useAdvertisementActions` — green (см. README архива).
- **Хвосты:** live JSON balance, RNTL для EditContacts/Requisites/DeleteAccount, плюс пункты Backlog с `[discovered-by: archive]` в `memory-bank/tasks.md`.

## Archive / home-feed-composition (2026-03-26)

- Архив задачи создан: `memory-bank/archive/2026-03-26T1032-home-feed-composition/`.
- В архив сохранены immutable snapshot-копии: reflection, ADR, R&D, cursor-update-proposal, а также `tasks.md` и `progress.md` на момент архивирования.
- Итог задачи: Home-фид декомпозирован (connected/view/molecules/hooks/builder), аккордеонная карусель выделена в отдельный организм, shared grid-константы вынесены в `satib/constants/homeSubcategoriesGrid.ts`, устранены runtime/regression проблемы (`testID`, cross-layer import, syntax/runtime issue).

## Archive / app-text-field-adoption (2026-03-27)

- Архив задачи создан: `memory-bank/archive/2026-03-27T0100-app-text-field-adoption/`.
- В архив сохранены immutable snapshot-копии: `README`, `reflection`, `ADR`, `R&D`, `RFC`, а также snapshots `tasks/progress`.
- Финальный скоуп: migration profile forms (`EditEmail`, `EditContacts`, `RequisitesSettings`) на `AppTextField`, cleanup legacy `SettingsFormTextField*`, follow-up по editable phone/location modals и декомпозиции connected в `useEditEmailFlow`/`useEditContactsFlow`, плюс Cosmos fixture coverage по формам.
- Next по процессу: активировать следующую задачу через `/van` либо продолжить backlog-пункт по архитектурному ограничению импортов `Molecules -> Organisms`.

## Build / users-service Profile stack (2026-03-26)

- **M0–M6:** `AppNavigator` — только `ProfileStack.Screen` внутри ветки профиля; новый модуль `satib/api/users/*` (types, `usersApi`, RQ hooks, `mapBalanceDtoToWalletDisplay`, `requisitesMapping`); `WalletProvider` читает баланс из `useUserMeBalanceQuery` при `isSignedIn`, без локального «докручивания» баланса в top-up; `MyWallet` — `invalidateUserBalanceQueries` после возврата из браузера; connected: `Profile`, `EditContacts`, `EditEmail`, `RequisitesSettings`, `DeleteAccount`; `NotificationsSettings` — явный scope `mock-local-only`.
- **Тесты:** unit на мапперы; обновлены `Profile.connected.test.tsx`, `MyWallet.connected.test.tsx`; `jest.setup` — дефолт `EXPO_PUBLIC_SATIB_SERVER_API_URL` для загрузки API-модулей в Jest.
- **Проверка:** `pnpm --dir satib test -- Profile.connected mapBalance requisitesMapping MyWallet.connected useAdvertisementActions` — green.
- **`/build` повторный запуск (verify-only):** те же таргетные тесты — green; новых коммитов кода не требовалось; обновлены `activeContext.md` / «Next» в блоке эпика в `tasks.md`.
- **`/reflect` (2026-03-26):** `reflection/reflection-users-service-profile-stack-2026-03-26.md`, `creative/rnd-users-service-profile-stack-2026-03-26.md`, `reflection/cursor-update-proposal-users-service-profile-stack-2026-03-26.md`; новый ADR не создавался (канон `decisions/adr-20260326-users-service-profile-stack.md`); в `tasks.md` → Backlog добавлены пункты live balance / RNTL хвосты / опционально EXPO_OS в Jest.

## Reflect / Docs (2026-03-26, home-feed-composition)

- Зафиксирована рефлексия рефакторинга Home-фида: connected/view для `HomeSubcategoriesHorizontalGridCarousel`, молекулы страницы/точек, хуки + `HomeSectionListMockBuilder`, `HomeAccordionParallaxCarousel`, правки `HomeOfferCardFeatured`, нейтральный модуль `satib/constants/homeSubcategoriesGrid.ts` (устранение molecule→organism coupling).
- Артефакты: `memory-bank/reflection/reflection-home-feed-composition-2026-03-26.md`, `memory-bank/decisions/adr-20260326-home-feed-composition-and-grid-constants.md`, `memory-bank/creative/rnd-home-feed-cross-layer-constants.md`, `memory-bank/reflection/cursor-update-proposal-home-feed-composition-2026-03-26.md`; `tasks.md` / `decisionLog.md` / `activeContext.md` синхронизированы.
- Следующий шаг по процессу Memory Bank: при необходимости **`/archive`** для снапшота `home-feed-composition-2026-03-26`.

## Docs / RFC Sync (2026-03-26, users-service Profile stack)

- **`/sync_rfc`:** микротаски **M0.1–M6.2** синхронизированы с `memory-bank/tasks.md`; ADR `decisions/adr-20260326-users-service-profile-stack.md`; RFC `rfc/rfc-users-service-profile-stack-2026-03-26.md` § Sync patch.
- **Статус реализации:** M0→M6 выполнены в коде; следующий шаг пайплайна — `/reflect` / archive (см. выше § Build / users-service Profile stack).

## Reflect / Docs Update (2026-03-26, CTA buttons UI-kit)

- Зафиксирован standalone `/reflect` по UI-kit CTA-кнопок:
  - Reflection: `memory-bank/reflection/reflection-cta-button-ui-kit-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260325-cta-button-ui-kit.md`
  - R&D: `memory-bank/creative/rnd-cta-button-ui-kit.md`
- Результат реализации (код): `satib/components/Molecules/CtaButton/*`, compat wrapper `PrimaryCtaButton`, семантические `figma*` токены в `satib/theme/restyleTheme.ts`, Cosmos fixture-матрица.
- Archive: `memory-bank/archive/2026-03-26T2000-cta-button-ui-kit/`

## Build Update (2026-03-26, CTA buttons replacements — Approach B)

- RFC: `memory-bank/rfc/rfc-cta-button-replacements-2026-03-26.md`
- Phase 1 progress:
  - `satib/screens/SignInSmsStart/SignInSmsStart.screen.tsx`: `PrimaryCtaButton` → `CtaButton` (`variant='primarySolid'`, `size='m'`) с сохранением `testID/onPress/loading/disabled`.
  - `satib/screens/SignInSmsConfirm/SignInSmsConfirm.screen.tsx`: `PrimaryCtaButton` → `CtaButton` для resend (`variant='neutralSolid'`) и submit (`variant='primarySolid'`), `size='m'`, сохранены `testID` и семантика disabled/loading.
  - `satib/screens/EditEmail/EditEmail.screen.tsx`: CTA сохранён по `testID`, переведен на `CtaButton` (`variant='primarySolid'`, `size='m'`).
  - `satib/screens/EditContacts/EditContacts.screen.tsx`: CTA сохранён по `testID`, переведен на `CtaButton` (`variant='primarySolid'`, `size='m'`).
  - `satib/screens/RequisitesSettings/RequisitesSettings.screen.tsx`: CTA сохранён по `testID`, переведен на `CtaButton` (`variant='primarySolid'`, `size='m'`).
  - `satib/screens/NotFound/components/NotFoundContent.tsx`: CTA сохранён по `testID`, переведен на `CtaButton` (`variant='primarySolid'`, `size='m'`).
  - `satib/components/Molecules/MarketingContactsButton/MarketingContactsButton.tsx`: CTA переведен на `CtaButton` (`variant='primarySolid'`, `size='xl'`) + `leftSlot` (SVG 34×34); убраны hex-цвета из компонента.
  - `satib/components/Organisms/WalletTopUpFooter/WalletTopUpFooter.tsx`: CTA заменён на `CtaButton` (`variant='successSolid'`, `size='m'`), сохранён `testID='my-wallet-top-up-button'`; loading показывает spinner + label `Загрузка...`.
- Verification:
  - `pnpm --dir satib test -- --runTestsByPath components/Molecules/PrimaryCtaButton/PrimaryCtaButton.test.tsx components/Molecules/CtaButton/CtaButton.test.tsx cosmos/cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.test.tsx` ✅

## Reflect / Cleanup (2026-03-25, CTA buttons — remove ModalButton/PrimaryCtaButton)

- Унификация кнопок на `CtaButton`:
  - `ModalButton` заменён на `CtaButton` в: `StatusModal`, `SearchableListModal`, `SavedSearchActionsSheet`, `components/Molecules/Modal/Modal.fixture.tsx`.
  - `ModalButtonRow`: добавлен явный маппинг `ModalButtonProps -> CtaButtonProps` (фикс несовместимости `size`).
  - `PrimaryCtaButton` удалён (component/fixture/test/index) + очищены ссылки в Memory Bank.
- Reflection:
  - `memory-bank/reflection/reflection-cta-button-cleanup-2026-03-25.md`

## Archive Update (2026-03-25, cta-button-cleanup)

- Архив создан: `memory-bank/archive/2026-03-25T2300-cta-button-cleanup/`

## Reflect / Docs Update (2026-03-26, cosmos fixtures + test hardening)

- UI kit: закрыта базовая матрица React Cosmos fixtures для `components/Molecules/*` и `components/Organisms/*` (минимальные 2–4 варианта на компонент).
- Jest infra: добавлен централизованный мок `react-native-reanimated` в `satib/jest.setup.ts` для стабильности модалок/анимаций.
- Auth: усилены тесты и UX для rate-limit/resend (cooldown + retry-after), `SignInSmsConfirm` приведён к корректному split (no `useNavigation()` в `.screen.tsx`).
- Cosmos scenarios: добавлен smoke suite `cosmos-scenarios-auth-wallet-map.fixture.test.tsx` (auth/wallet/map markers).

## Reflect / Docs Update (2026-03-26, CTA buttons replacements — Approach B)

- Reflection: `memory-bank/reflection/reflection-cta-button-replacements-2026-03-26.md`
- ADR: `memory-bank/decisions/adr-20260326-cta-button-replacements-approach-b.md`
- R&D: `memory-bank/creative/rnd-cta-button-replacements-approach-b.md`
- Archive: `memory-bank/archive/2026-03-26T2100-cta-button-replacements/`

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #2: Payments + Favorites)

- Убраны `hex/rgba` в батче:
  - `satib/screens/Payments/Payments.connected.tsx`
  - `satib/screens/Payments/Payments.screen.tsx`
  - `satib/screens/Payments/components/PaymentHistoryCard/PaymentHistoryCard.tsx`
  - `satib/screens/Favorites/components/FavoritesTabs.tsx`
  - `satib/screens/Favorites/components/FavoriteCard.tsx`
  - `satib/screens/Favorites/components/FavoritesEmptyState.tsx`
  - `satib/screens/Favorites/components/SavedSearchCard.tsx`
- Верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib/screens/Payments --glob '*.tsx'` → 0
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib/screens/Favorites/components --glob '*.tsx'` → 0
  - `ReadLints` по затронутым файлам → без новых ошибок.
  - `pnpm test -- --runTestsByPath screens/Favorites/components/FavoritesContent.test.tsx screens/Favorites/components/SavedSearchCard.test.tsx` ✅

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #3: shared molecules)

- Убраны `hex/rgba` в:
  - `satib/components/Molecules/SettingsDescriptionText/SettingsDescriptionText.tsx`
  - `satib/components/Molecules/NumericRangeInputs/NumericRangeInputs.tsx`
  - `satib/components/Molecules/FilterSelectField/FilterSelectField.tsx`
  - `satib/components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.tsx`
- Верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\('` по каждому файлу → 0
  - `ReadLints` по файлам → без новых ошибок.

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #4: AppImage)

- Убраны `hex/rgba` в `satib/components/Molecules/AppImage/AppImage.tsx` (дефолтные цвета + status label overlay).
- Верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib/components/Molecules/AppImage/AppImage.tsx` → 0
  - `ReadLints` → без новых ошибок.
  - `pnpm test -- --runTestsByPath components/Molecules/AppImage/AppImage.test.tsx` ✅ (6/6).

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #5: Home shell + carousels)

- Убраны `hex/rgba` в:
  - `satib/screens/Home/Home.screen.tsx`
  - `satib/components/Organisms/HomeHeroCarousel/HomeHeroCarousel.tsx`
  - `satib/components/Organisms/HomeCategoriesHorizontal/HomeCategoriesHorizontal.tsx`
  - `satib/screens/HomeScreen.tsx` (legacy screen shim)
- Верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\('` по файлам → 0
  - `ReadLints` по файлам → без новых ошибок.
  - `pnpm test -- --runTestsByPath screens/Home/Home.screen.test.tsx` ✅ (warning-only логи от Expo env и duplicate keys — pre-existing).

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #6: Home header + subcategories + menu button)

- Убраны `hex/rgba` в:
  - `satib/components/Organisms/HomeSearchFakeHeader/HomeSearchFakeHeader.tsx`
  - `satib/components/Molecules/HomeSectionHeader/HomeSectionHeader.tsx`
  - `satib/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.tsx`
  - `satib/components/Molecules/SymbolCornerMenuButton/SymbolCornerMenuButton.tsx`
- Верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\('` по файлам → 0
  - `ReadLints` по файлам → без новых ошибок.

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #7: Reviews)

- Убраны `hex/rgba` в:
  - `satib/screens/Reviews/Reviews.connected.tsx`
  - `satib/screens/Reviews/components/ReviewsSummaryCard.tsx`
  - `satib/screens/Reviews/components/ReviewItemCard.tsx`
- Тесты:
  - `screens/Reviews/Reviews.connected.test.tsx` ✅ (поправлен мок `@react-navigation/native`: добавлен `useRoute`).
- Верификация:
  - `ReadLints` по затронутым файлам → без новых ошибок.

## Build Update (2026-03-25, ChatContextActionsModal — fix missing icons)

- Причина: `getModalIcon(iconName)` возвращал `FallbackIcon` (точка), т.к. `ModalIconName` не включал SF-symbol-like строки (`trash`, `bookmark`, `pin`, `text.bubble`, etc.).
- Исправление:
  - расширен `ModalIconName` и `modalIcons` в `satib/components/Modal/assets/index.ts`;
  - добавлены SVG-иконки в `satib/components/Modal/assets/icons/*`:
    - `TextBubbleIcon`, `UserBlockIcon`, `EllipsisMessageIcon`, `BookmarkIcon`, `PinIcon`, `TrashIcon`.
- Верификация:
  - `ReadLints` по новым файлам → без новых ошибок.
  - `pnpm test -- --runTestsByPath components/Modal/ChatContextActionsModal/ChatContextActionsModal.fixture.test.tsx` ✅.

## Build Update (2026-03-25, ListingActionsModal — replace fallback dots with real icons)

- Причина: `ModalIconName` (`edit/autorenew/promotion/deactivate/flag/chat/warning`) был замаплен на `FallbackIcon`, из-за чего в `ListingActionsModal` слева показывались точки.
- Исправление:
  - `satib/components/Modal/assets/index.ts` теперь содержит SVG-иконки для `edit/autorenew/promotion/deactivate/flag/chat/warning` (встроенные XML + `SvgXml`), и `modalIcons` маппит их на реальные иконки.
  - Сохранили совместимость с chat-context набором (`trash/bookmark/pin/...`) и fallback.
- Верификация:
  - `ReadLints` по `assets/index.ts` ✅
  - `pnpm test -- --runTestsByPath components/Modal/ListingActionsModal/ListingActionsModal.fixture.test.tsx` ✅

## Build Update (2026-03-25, ReviewActionsModal — add report icon mapping)

- Исправление: добавлен маппинг `exclamationmark.shield` → `WarningIcon` в `satib/components/Modal/assets/index.ts` (иначе показывался fallback).
- Верификация:
  - `pnpm test -- --runTestsByPath components/Modal/ReviewActionsModal/ReviewActionsModal.fixture.test.tsx` ✅

## Build Update (2026-03-25, Crystal Phase E — residual cleanup pass #1)

- Удалены оставшиеся `hex/rgba` в:
  - `satib/components/Organisms/SettingsActionBlock/SettingsActionBlock.tsx`
  - `satib/components/Molecules/SettingsActionRow/SettingsActionRow.tsx`
  - `satib/components/Molecules/BriefHintToast/briefHintToast.ts`
- Проверка `ReadLints` по трём файлам: ✅ без новых ошибок.
- Контрольный `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib --glob '*.ts' --glob '*.tsx'`:
  - `*.ts` остаток: только `theme/restyleTheme.ts` (токены/шаблонные значения темы).
  - `*.tsx` остаток: остаются legacy-хвосты в home/payments/favorites/reviews/settings/filter blocks и ряде connected/screen слоёв.

## Build Update (2026-03-24, Crystal Phase E — wave E9: tests/fixtures cleanup)

- Убраны `hex`/`rgba` в test/fixture слое:
  - `AvatarUpload.view.test.tsx`
  - `SettingsActionRow.test.tsx`
  - `SettingsActionBlock.test.tsx`
  - `SettingsActionRow.fixture.tsx`
  - `ImageCornerBadge.fixture.tsx`
  - `ActivePromotionsModal.fixture.tsx`
  - `ScrollPaginatedFlatList.fixture.tsx`
  - `SettingsActionBlock.fixture.tsx`
  - `RoundedThumbnail.fixture.tsx`
  - `Favorites.integration.fixture.tsx`
  - `IllustratedEmptyState.fixture.tsx`
- Глобальная верификация:
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib --glob '*.test.tsx'` → 0
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib --glob '*.fixture.tsx'` → 0
  - `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib --glob '*.integration.fixture.tsx'` → 0
- Тесты: таргетные suites по изменённым фикстурам/интеграциям — зелёные.

## Build Update (2026-03-24, Crystal Phase E — wave E7 complete: Marketing assets)

- Закрыт хвост E7 в `Marketing*.assets.ts`: заменены hex/rgba на `rgb/hsla` в SVG/palette (`MarketingValuesBlock.assets.ts`, `MarketingContactsBlock.assets.ts`, `MarketingDownloadBlock.assets.ts`, `MarketingMapBlock.assets.ts`).
- Контрольные зоны `Marketing`, `HomeOfferCard`, `HomeSubcategoryCard`, `LegalFooter`: `rg '#[0-9A-Fa-f]{3,8}|rgba\('` → 0.
- Тесты после обновления ассетов: `MarketingMapBlock`, `MarketingValuesBlock`, `MarketingContactsBlock`, `MarketingDownloadBlock` — зелёные.

## Build Update (2026-03-24, Crystal Phase E — wave E7 partial: Marketing TSX)

- Расширена тема `restyleTheme.ts` ключами `marketing*` (about/map/download/requisites/values).
- Миграция на `useTheme<AppRestyleTheme>()` выполнена в:
  - `MarketingAboutBlock.tsx`
  - `MarketingContactsBlock.tsx`
  - `MarketingDownloadBlock.tsx`
  - `MarketingMapBlock.tsx`
  - `MarketingMapCaption.tsx`
  - `MarketingRequisitesBlock.tsx`
  - `MarketingValuesBlock.tsx`
- `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib/components/Organisms/Marketing` показывает остаток только в `*.assets.ts` (brand SVG/palette), TSX-слой очищен.
- Тесты: `MarketingAboutBlock`, `MarketingDownloadBlock`, `MarketingMapBlock`, `MarketingValuesBlock`, `MarketingRequisitesBlock`, `MarketingContactsBlock` — зелёные.

## Build Update (2026-03-24, Crystal Phase E — wave E6: CategoryFiltersMapPicker styles)

- `CategoryFiltersMapPicker/*`: убраны hex/rgba из style-файлов (`TopBar`, `MapCanvas`, `ExploreSheet`, `LocationModal`, `PickPointMarker`, screen styles).
- Добавлены токены `mapPicker*` в `satib/theme/restyleTheme.ts`; компоненты переведены на `useTheme<AppRestyleTheme>()` + `useMemo(StyleSheet.create)` для цветовых слоёв.
- `CategoryFiltersMapPickerExploreSheet`: `placeholderTextColor` теперь из темы.
- Верификация: `rg '#[0-9A-Fa-f]{3,8}|rgba\(' satib/screens/CategoryFiltersMapPicker` → 0 совпадений.
- Тесты: `CategoryFiltersMapPicker.fixture.test.tsx` + `CategoryFilters.fixture.test.tsx` зелёные.

## Build Update (2026-03-24, Crystal Phase E — wave E5: Requisites + AvatarUpload + settings form molecules)

- Тема: `settingsPhoneAccentBar`, `avatarUploadOverlayCircle` / `Stroke` / `Icon`, `avatarUploadPicker*`, `avatarUploadImageLoadingScrim`.
- Экран `RequisitesSettings`: фон `settingsScreenCanvas`, поля через общие молекулы с токенами; connected без `useColorScheme`.
- `AvatarUpload`: динамический SVG overlay из темы, модалка выбора источника на токенах; удалён `AvatarUpload.colors.ts`; публичный API — `buildAvatarUploadOverlaySvg`.
- `SettingsFormTextField` / `SettingsFormSelectRow`: убраны hex-дефолты, `useTheme` + optional overrides.
- Jest: `RequisitesSettings.connected`, `AvatarUpload.view`, `SettingsFormTextField`, `SettingsFormSelectRow`, `ProfileSummary` — зелёные с `AppRestyleProvider`.

## Build Update (2026-03-25, Crystal Phase E — partial wave E1–E3 + E8 shim)

- Расширен `satib/theme/restyleTheme.ts` семантикой модалок/кошелька/чатов/legal footer/таб CTA glyph; `constants/Colors.ts` переведён на значения из `appRestyleThemeLight/Dark` (без hex в файле).
- Миграции с hex на `useTheme` + фабрики стилей: wallet cluster, `MyWallet.screen`, `ChatListItem`, `ChatDialog`/`Chats`/`ChatSupportCard`, `LegalFooter`, `ComponentPressableSocialIcon`, `AppBottomTabs.styles` (shadow `black` / outer CTA `white`), ряд модалок/полей из сессии; `useAdvertisementActions.test` — моки на 7 вызовов `useModalVisible`.
- Документация: `memory-bank/systemPatterns.md` (Phase E), RFC §Phase E, этот файл; **чеклист верификации:** `rg '@shopify/polaris-tokens'` в `satib` → только `theme/restyleTheme.ts`; `rg '#[0-9A-Fa-f]{3,8}\\b' satib --glob '*.{ts,tsx}'` — ещё не ноль (остаток E4–E9).
- `pnpm test`: часть сьютов падает по причинам вне этой волны (напр. `Reviews.connected` / `useRoute`, `HomeAccordionBlock` / `priceText`, Worklets в `Advertisement.screen.test`, дубли ключей в `HomeSubcategoriesHorizontalGridCarousel.test`); целевые чат/legal/footer/wallet/useAdvertisementActions — зелёные.

## Debrief snapshot (2026-03-24)

- **Сводка:** закрыты backlog-пункт и долги по тестам: `remTokenToPx`, `probeImageUrl` (+ исходник в VCS), `savedSearchQueries` (+ helper в VCS), RNTL `AppImage`. Crystal **RFC phases B–D** и foundation — **[x]** в `tasks.md` (см. более ранние Build Update).
- **Состояние спринта:** открытых блокирующих микротасков в шапке Active Tasks нет; приоритизация — **Backlog** в `tasks.md` или новый intake **`/van`**.
- **Документы:** обновлены `activeContext.md`, `decisionLog.md`, этот файл; отдельный reflection-файл под волну тестов не создавался (инкремент без смены продуктового scope). Коммит только MB: сообщение `docs(mb): debrief — sync activeContext, decisionLog, progress, tasks` (перед `git commit` при «грязном» индексе: `git restore --staged .`, затем точечный `git add`).

## Build Update (2026-03-24, savedSearchQueries unit tests)

- Добавлен **`satib/utils/savedSearchQueries.test.ts`**: `getSavedSearchQueryKey` — trim строк, `JSON.stringify` для object, различие ключей при разном порядке полей в литерале.
- `pnpm test -- utils/savedSearchQueries.test.ts` ✅.

## Build Update (2026-03-24, probeImageUrl unit tests)

- Добавлен **`satib/components/Organisms/ListingDetailsContent/utils/probeImageUrl.test.ts`**: мок `global.fetch`, сценарии HEAD-only success, HEAD без `content-type`, fallback GET при non-image / !ok, оба провала → приоритет ошибки HEAD, сеть на HEAD + успех GET, оба throw → сообщение HEAD.
- `pnpm test -- components/Organisms/ListingDetailsContent/utils/probeImageUrl.test.ts` ✅.
- В VCS добавлены ранее локальные **`probeImageUrl.ts`** + export в `utils/index.ts` (коммит **`139f4d4`**), чтобы CI видел импорты тестов.

## Build Update (2026-03-24, remTokenToPx unit tests)

- Вынесена pure-функция **`remTokenToPx`** в `satib/theme/remTokenToPx.ts`; `restyleTheme.ts` импортирует её.
- Добавлен **`satib/theme/remTokenToPx.test.ts`**: happy-path `*rem`, пустая строка / whitespace / нечисло / `rem` / строка `"NaN"`, `parseFloat` для `1.2.3rem`, документированное поведение для строк без суффикса `rem` и для `10px`.
- `pnpm test -- theme/remTokenToPx.test.ts` и смоук с `theme/AppRestyleProvider.test.tsx` ✅.
- Backlog в `tasks.md`: пункт про `remTokenToPx` → **[x]**.

## Build Update (2026-03-26, AppImage RNTL)

- Добавлен `satib/components/Molecules/AppImage/AppImage.test.tsx`: мок `expo-image` (URI с `__error__` → `onError`), кейсы success / error / `fallbackSource` / `showStatusLabel` на ошибке, smoke `AppImageBackground` + children.
- `pnpm test -- components/Molecules/AppImage/AppImage.test.tsx` ✅.

## Build Update (2026-03-26, Crystal RFC B–D — closure / RF-C1 + RF-C2)

- **RF-C1:** контрольный `rg '@shopify/polaris-tokens'` по `satib` → единственное вхождение в `theme/restyleTheme.ts`.
- **RF-C2:** дубликатов `createBox`/`createText` в коде нет — извлечение примитива не выполнялось; правило триггера добавлено в `memory-bank/systemPatterns.md`.
- Родительская задача **Crystal — RFC phases B–D** в `tasks.md` отмечена **[x]**.
- Смоук: `AppRestyleProvider.test.tsx`, `renderWithRestyle.test.tsx`, `cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx` ✅.

## Build Update (2026-03-26, Crystal RF-D1 + RF-D2 — playbook + RNTL helper)

- **RF-D1:** в `carelink-playbook.mdc` добавлены ссылка в master checklist (п.5) и **§5.1 Crystal** (Restyle, `AppRestyleTheme`, запрет сырых Polaris вне `restyleTheme.ts`, согласование с `StyleSheet`, ADR-20260326).
- **RF-D2:** `satib/test-utils/renderWithRestyle.tsx` (wrapper `AppRestyleProvider` + `forcedScheme`), smoke `renderWithRestyle.test.tsx`; строка в `memory-bank/systemPatterns.md` про изолированный RNTL.
- Рефактор тестов: `HomeOfferCard.test`, `HomeAccordionCard.test`, `Details.screen.test`, `CategoryFiltersMapPicker.fixture.test` — `renderWithRestyle` вместо дублирующих обёрток. Тесты таргетно ✅.

## Reflect / Debrief (2026-03-26, CategoryFiltersMapPicker — UX follow-up)

- Завершена рефлексия по доработке экрана выбора точки на карте: **символ валюты** (`mapPickerPriceDisplay`), **JS-кластеризация** и `MapClusterBubbleMarker`, маркер **«Я»**, эксперимент с полигоном границ (закраска) и **удаление** полигона по продуктовому решению.
- Зафиксировано ограничение **`ClusteredYamap`** (подмена `children` только маркерами кластера) — для кастомной композиции с оверлеями используется **`YaMap`** на этой ветке.
- Артефакты: `reflection-category-filters-map-picker-ux-followup-2026-03-26.md`, ADR `adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`, R&D `rnd-category-filters-map-picker-map-overlays-vs-clustered-yamap.md`, proposal `cursor-update-proposal-category-filters-map-picker-ux-2026-03-26.md`.
- В `tasks.md` → **Backlog** добавлены: опциональный возврат `ClusteredYamap` при нагрузке, GeoJSON границ, явная копирайт-семантика «в кадре» vs «в городе».

## Build Update (2026-03-26, Crystal RF-C3c — listing Details)

- Расширен `satib/theme/restyleTheme.ts` семантикой **`listingDetails*`** (канвас экрана, поверхности, текст, CTA, hero/pager, чипы, продавец, звёзды).
- `Details.screen`: фон экрана и шапки из темы; `ListingDetailsContent` + секции `ListingDetailsContent/components/*` на `useTheme` + `useMemo(StyleSheet.create)`; общие отступы/ссылки — **`useListingDetailsSharedStyles`** (вместо удалённого `ListingDetailsShared.styles.ts`).
- SVG-иконки мета-строк продавца: подстановка цвета обводки из темы (`#45484B` → `listingDetailsDecorativeIconStroke`).
- Тесты: `screens/Details/Details.screen.test.tsx` ✅ (`AppRestyleProvider`, моки `AppHeader`/`LegalFooter`); `rg '@shopify/polaris-tokens'` в `screens/Details` и `ListingDetailsContent` = 0.

## Build Update (2026-03-26, Crystal RF-C3b — home feed molecules)

- Расширен `satib/theme/restyleTheme.ts` семантикой featured/grid/accordion для `HomeOfferCard` и `HomeAccordionCard`; миграция с HEX/`ThemedView` на `useTheme<AppRestyleTheme>()` / токены.
- `HomeOfferCardGrid`: корректный приоритет изображения `image ?? fallbackImage`.
- Тесты: `HomeOfferCard.test.tsx`, `HomeAccordionCard.test.tsx`, `cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx` ✅; `ReadLints` по затронутым путям ✅; `rg '@shopify/polaris-tokens'` в `HomeOfferCard`/`HomeAccordionCard` = 0.

## Build Update (2026-03-26, Crystal RF-C3a — оболочка)

- Расширен `satib/theme/restyleTheme.ts` (scheme `light|dark` + семантика шапки/таббара); `useAppHeaderTheme` на `useTheme<AppRestyleTheme>`; `AppHeader` без локальных HEX для shell/tiles.
- `AppBottomTabs`: палитра из Restyle, бейдж/CTA inner из токенов; `withAppProviders` в cosmos fixture test обёрнут в `AppRestyleProvider`.
- Тесты: `theme/AppRestyleProvider.test.tsx`, `cosmos/cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx` ✅.
- Infra follow-up: **`dc99cdc`** (остаток deps + lock после RF-B1).

## Build Update (2026-03-26, Crystal RF-B1 — deps в VCS)

- Закоммичены только **`@shopify/restyle`** + **`@shopify/polaris-tokens`** и согласованный **`pnpm-lock.yaml`**: коммит **`280d322`**.
- Локально восстановлен полный `package.json` (map-picker и др.); дифф **`package.json` / lock** снова незакоммичен — пункт в **`tasks.md` → Backlog** (infra, high).
- Проверка: `pnpm test -- --runTestsByPath theme/AppRestyleProvider.test.tsx` ✅ на lock после RF-B1.

## Microtasks (2026-03-26, Crystal / Restyle + Polaris)

- Нормализована активная задача **Crystal RFC B–D** в `tasks.md`: **RF-B1**, **RF-C1**, **RF-C2**, **RF-C3a–c**, **RF-D1**, **RF-D2** с тегами scope и зависимостями; **Backlog** +3 пункта (`remTokenToPx`, wave 4+, codegen optional). RFC revision обновлён.

## Archive (2026-03-26, wallet-context-promotions-autorenew)

- Создана папка архива со snapshot-копиями и README: `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`.
- В `memory-bank/tasks.md` у checkpoint reflect добавлена ссылка на archive.

## Build Update (2026-03-26, React Native Crystal — Restyle + Polaris)

- Исправлен импорт **`createTheme`**: named export `import { createTheme } from '@shopify/restyle'` (default в Jest давал `(0, _restyle.default) is not a function`).
- Проверка: `pnpm --dir satib test -- --runTestsByPath theme/AppRestyleProvider.test.tsx` ✅.
- Документация: добавлен `memory-bank/systemPatterns.md` (раздел Theme Crystal + ссылка на ADR-20260326); в `tasks.md` закрыты M1–M8 по Crystal.
- Коммит: `0af1d67` (в коммит не включены `satib/package.json` / `pnpm-lock.yaml` — в рабочем дереве смешаны другие зависимости; зафиксируйте `@shopify/restyle` + `@shopify/polaris-tokens` и lock отдельно при готовности).

## Sync RFC (2026-03-24, Crystal / Restyle + Polaris)

- Выровнено с ADR-20260326: **`memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md`** (revision history), индекс **`memory-bank/rfc.md`** → `restyle-polaris-theme`.
- **`memory-bank/tasks.md`**: активная задача **Crystal — RFC phases B–D** с микротасками `RF-B1`…`RF-D2`; foundation M1–M8 без изменений (`[x]`).
- **Backlog**: убраны дубли по Crystal; добавлен опциональный Maestro (RFC Open Questions).
- Следующий шаг по процессу: при необходимости **`/microtasks`** для разбиения `RF-C3`; реализация — **`/build`**.

## Reflect / Debrief (2026-03-26, CategoryFiltersMapPicker dual maps)

- Зафиксирована рефлексия по интеграции карт на экране выбора точки:
  - **Яндекс** (`react-native-yamap` + `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY` + `YaMap.init`) как основной режим.
  - **Google** (`react-native-maps`, `PROVIDER_GOOGLE`) как fallback, если ключа Яндекса нет.
  - **Expo:** `satib/app.config.ts`, плагин `satib/plugins/withYandexMaps.js` для iOS `AppDelegate` (YMKMapKit).
- Артефакты: `reflection-category-filters-map-picker-yandex-google-2026-03-26.md`, ADR `adr-20260326-category-filters-map-picker-yandex-google-fallback.md`, R&D `rnd-category-filters-map-picker-map-providers.md`, cursor proposal `cursor-update-proposal-category-filters-map-picker-dual-maps-2026-03-26.md`.
- В `tasks.md` → Backlog добавлены пункты: Google API keys / документация, опционально `mapEngine` в payload, Maestro smoke для обеих веток.

## Reflect / Debrief (2026-03-26, wallet-context-promotions-autorenew)

- Выполнен `/reflect` по связке: `WalletContext`, экран `MyWallet`, профиль, `PaymentMethodModal`, экран «Мои объявления» (выбор продвижения, оплата, автопродление с модалками успеха/ошибки и переключатель вкл/выкл).
- Созданы артефакты:
  - `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`
  - `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
  - `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`
  - `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`
- В `memory-bank/tasks.md` добавлена отметка о завершённой рефлексии и в **Backlog** вынесены follow-up: per-listing autorenew + API, синхронизация UI модалок, guard баланса в `PaymentMethodModal`, RNTL на `useAdvertisementActions`.
- В `memory-bank/decisionLog.md` добавлена ссылка на ADR-20260326.

## Build Update (2026-03-24, category-filters composition/perf verification re-run #5)

- Повторный verification pass по `CategoryFilters` выполнен:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
  - Результат: `6/6` suites, `14/14` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅.
- Новых изменений по коду/архитектуре и backlog-items не выявлено.

## Build Update (2026-03-24, category-filters composition/perf verification re-run #4)

- Контрольный `/build` прогон по `CategoryFilters`:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
  - Результат: `6/6` suites, `14/14` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅.
- Дополнительных изменений по коду и backlog не требуется.

## Build Update (2026-03-24, category-filters composition/perf verification re-run #3)

- Повторный контрольный `/build` прогон для `CategoryFilters`:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
  - Результат: `6/6` suites, `14/14` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅.
- Дополнительных изменений в коде и backlog не требуется.

## Build Update (2026-03-24, category-filters composition/perf verification re-run #2)

- Выполнен еще один повторный verification pass для `CategoryFilters` composition/perf блока:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
  - Результат: `6/6` suites, `14/14` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅.
- Итог: кодовых изменений и новых backlog-пунктов не требуется.

## Build Update (2026-03-24, category-filters composition/perf verification re-run)

- Выполнен повторный verification pass после закрытия follow-up `M1-M7`:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
  - Результат: `6/6` suites, `14/14` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅ (без новых lint/type регрессий).
- Итог: изменений в коде и новых backlog items в этом повторном прогоне не требуется.

## Build Update (2026-03-24, category-filters composition/perf follow-up M1-M7)

- Выполнен composition/perf follow-up для `CategoryFilters` без изменения бизнес-логики:
  - вынесен typed sections config в `CategoryFilters.sections.ts`;
  - вынесен item renderer registry в `CategoryFilters.itemRenderers.tsx` (экран больше не содержит длинный `switch/if` по item id);
  - header композиция вынесена в отдельную молекулу `CategoryFiltersHeader`;
  - runtime guard для slider-math вынесен в helper `priceSliderMath.ts` и покрыт unit tests.
- Обновлены/добавлены тесты:
  - `screens/CategoryFilters/CategoryFilters.sections.test.ts`
  - `screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts`
  - регрессия по существующим `CategoryFilters` и `utils` тестам.
- Validation:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅ (6/6 suites, 14 tests)
  - `ReadLints` по `satib/screens/CategoryFilters` ✅
- Итог:
  - follow-up microtasks `M1-M7` закрыты;
  - новых backlog items в этом проходе не выявлено.

## Build Update (2026-03-24, category-filters follow-up verification re-run)

- Выполнен повторный `/build` verification pass для `CategoryFilters` follow-up (idempotent check после завершения M1-M7).
- Проверки:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/utils/categoryFiltersViewUtils.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅
  - Результат: `7/7` suites, `19/19` tests green.
  - `ReadLints` по `satib/screens/CategoryFilters` ✅ (без новых lint/type ошибок).
- Итог:
  - дополнительных code изменений и новых backlog пунктов не требуется;
  - задача по follow-up microtasks остается в состоянии completed.

## Build Update (2026-03-24, category-filters follow-up isolation microtasks M1-M7)

- Завершены follow-up microtasks `M1-M7` для post-refactor isolation `CategoryFilters`:
  - вынесен VM builder в `buildCategoryFiltersVm(i18n)` и подключен в `CategoryFilters.connected`;
  - вынесена map-source orchestration в `resolveMapSourceSelection`;
  - вынесены option constants в `CategoryFilters.constants.ts` (`CATEGORY/LOCATION/PROCESSOR/DIAGONAL`);
  - добавлены wrapper-level selectors `getSelectedIdsByLabel` и `getLocationSourceItems`;
  - `CategoryFilters.wrapper` упрощен: меньше inline-ветвлений и inline-коллекций.
- Добавлены unit tests:
  - `screens/CategoryFilters/utils/categoryFiltersVm.test.ts`
  - `screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts`
  - `screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts`
- Regression validation:
  - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/utils/categoryFiltersViewUtils.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅ (7/7 suites, 19 tests)
  - `ReadLints` по измененным `screens/CategoryFilters/*` путям ✅ (после фикса readonly-типов в constants)

## Build Update (2026-03-24, category-filters map picker yandex/webview)

- Выполнен `/build` для backlog-пункта map picker в `CategoryFilters`.
- Что реализовано:
  - добавлен отдельный modal-stack экран `CategoryFiltersMapPicker` с контрактом `source: yandex|webview`;
  - реализован возврат `lat/lng/address` в `CategoryFilters` через route params;
  - в `CategoryFilters` добавлена интеграция открытия map picker из source-modal и включение `mapPoint` в apply payload;
  - расширены shared filter-типы (`SearchFilterPayload`, `CategoryFiltersInitialValues`) для `mapPoint` и prefill полей координат/адреса.
- Validation:
  - `ReadLints` по измененным файлам: ✅ без новых ошибок;
  - `pnpm --dir satib test --runTestsByPath screens/Favorites/Favorites.integration.test.tsx`: ✅;
  - `pnpm --dir satib type-check`: ⚠️ содержит pre-existing ошибки вне scope изменений.

## Build Update (2026-03-24, category-filters search analytics contract)

- Выполнен backlog-пункт по observability для `CategoryFilters`.
- Что реализовано:
  - добавлен runtime-safe analytics adapter `satib/utils/categoryFiltersAnalytics.ts` (no-op contract);
  - подключены события:
    - `category_filters_open` при открытии экрана;
    - `category_filters_apply` при apply;
    - `category_filters_map_source_selected` при выборе source (`list|geolocation|yandex|webview`).
- Validation:
  - `ReadLints` по измененным путям: ✅;
  - `pnpm --dir satib test --runTestsByPath screens/Favorites/Favorites.integration.test.tsx core/react/contexts/SearchContext.test.tsx`: ✅.

## Build Update (2026-03-24, category-filters map flow hardening + tests)

- Выполнен доп. hardening после map picker интеграции:
  - удален лишний `goBack()` в `CategoryFiltersMapPicker` после `navigate(...)`, чтобы избежать потенциального двойного перехода в стеке;
  - добавлены unit-тесты `satib/utils/searchFilters.test.ts` для `mapPoint` normalize/prefill.
- Validation:
  - `ReadLints` по измененным файлам: ✅;
  - `pnpm --dir satib test --runTestsByPath utils/searchFilters.test.ts`: ✅ (3/3).

## Build Update (2026-03-24, searchable-list-modal M7 callback hardening)

- Закрыт backlog-пункт M7 для `SearchableListModal` (callback contract hardening).
- Что реализовано:
  - в `SearchableListModal.connected` добавлены runtime refs для `selectedIds` и `query`, чтобы `onSubmitSelection` использовал **последнее пользовательское состояние** даже в controlled-режиме до parent re-render;
  - single-select submit теперь также использует актуальный query из ref;
  - добавлены edge-case integration tests на payload parity для controlled `selectedIds` и controlled `searchValue`.
- Validation:
  - `ReadLints` по измененным файлам: ✅;
  - `pnpm --dir satib test --runTestsByPath components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx components/Modal/SearchableListModal/SearchableListModal.fixture.test.tsx components/Modal/SearchableListModal/SearchableListModal.screen.test.tsx`: ✅ (13/13).

## Build Update (2026-03-24, category-filters API persistence with fallback)

- Закрыт backlog-пункт по API persistence для `CategoryFilters`.
- Что реализовано:
  - добавлен API adapter `satib/utils/categoryFiltersApi.ts` с контрактом:
    - env base URL: `EXPO_PUBLIC_SATIB_FILTERS_API_URL`;
    - endpoint: `/api/v1/search/filters/latest`;
    - `loadLatest()` (`GET`) и `saveLatest(query)` (`POST`) через authenticated fetch;
  - интеграция в `CategoryFilters.connected.tsx`:
    - при открытии экрана пробуем загрузить последний remote query и использовать его для prefill;
    - при apply сохраняем normalized query в backend (non-blocking), сохраняя локальный flow как source of truth при ошибках.
  - graceful fallback:
    - если URL не задан / сеть недоступна / ответ некорректен — экран работает как прежде через local `useSearch` без runtime-ошибок.
- Validation:
  - `ReadLints` по измененным файлам: ✅;
  - `pnpm --dir satib test --runTestsByPath utils/categoryFiltersApi.test.ts utils/searchFilters.test.ts`: ✅ (6/6).

## Build Update (2026-03-24, category-filters API persistence stabilization)

- Выполнен post-implementation stabilization для `categoryFiltersApi`:
  - lazy-resolve `tokenManager` внутри `resolveAuthFetch`, чтобы unit tests с injected fetch не тянули `SecureStore` runtime.
- Validation:
  - `ReadLints` по `satib/utils/categoryFiltersApi.ts`: ✅;
  - `pnpm --dir satib test --runTestsByPath utils/categoryFiltersApi.test.ts`: ✅ (3/3).

## Build Update (2026-03-24, final regression + RFC sync)

- Выполнен финальный regression pass по всем затронутым зонам:
  - SearchProvider / Favorites integration;
  - CategoryFilters helpers + API persistence adapter;
  - SearchableListModal callback contract hardening.
- Validation:
  - `pnpm --dir satib test --runTestsByPath utils/searchFilters.test.ts utils/categoryFiltersApi.test.ts core/react/contexts/SearchContext.test.tsx screens/Favorites/Favorites.integration.test.tsx components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx components/Modal/SearchableListModal/SearchableListModal.fixture.test.tsx components/Modal/SearchableListModal/SearchableListModal.screen.test.tsx` ✅ (21/21).
- Документация:
  - RFC `rfc-category-filters-search-provider-2026-03-24.md` синхронизирован с фактической реализацией follow-up (map picker, analytics, API persistence, callback hardening).

## Build Update (2026-03-24, cosmos fixtures for category filters)

- Добавлена Cosmos интеграция для новых экранов фильтров:
  - `screens/CategoryFilters/CategoryFilters.fixture.tsx` (`Default`, `WithPickedMap`);
  - `screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.tsx` (`Yandex`, `WebView`).
- Добавлены fixture smoke-тесты:
  - `screens/CategoryFilters/CategoryFilters.fixture.test.tsx`;
  - `screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`.
- Validation:
  - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅ (6/6).

## Build Update (2026-03-24, category-filters useReducer state hook)

- Проведен архитектурный рефактор `CategoryFilters`:
  - screen-level `useState` заменен на custom hook `useCategoryFiltersState` на базе `useReducer`;
  - state transitions вынесены в reducer (`patch/reset/applyPickedMap`) для изолированного тестирования и безопасного расширения параметров фильтра.
- Добавлены unit tests для reducer:
  - `screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts` (patch/reset/applyPickedMap).
- Validation:
  - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅ (9/9);
  - `ReadLints` по измененным файлам ✅.

## Build Update (2026-03-24, category-filters wrapper orchestration split)

- Проведен архитектурный split согласно playbook:
  - `CategoryFilters.screen.tsx` теперь чистый view (отрисовка + callbacks);
  - `CategoryFilters.wrapper.tsx` управляет draft-state + modal orchestration + mapping выбора модалок в значения;
  - `CategoryFilters.connected.tsx` снова отвечает за сборку apply payload и интеграцию runtime (analytics/search/api).
- Validation:
  - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/utils/categoryFiltersViewUtils.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx` ✅ (9/9);
  - `ReadLints` по `screens/CategoryFilters` ✅.

# Session Progress

**Session Date**: 2026-03-23  
**Total Duration**: — minutes  
**Feature**: GitHub issues log automation + command workflow updates  
**Status**: 🟢 Debrief synced

## Debrief Update (2026-03-23)

## Sync RFC Update (2026-03-24, category filters + search provider)

- Создан и синхронизирован RFC:
  - `memory-bank/rfc/rfc-category-filters-search-provider-2026-03-24.md`
- Зафиксированы решения:
  - search-flow отделен от favorites через `SearchProvider`;
  - `CategoryFilters` сохраняет normalized payload и поддерживает prefill из последнего saved query;
  - смоделирован map source modal (`list|geolocation|yandex|webview`) без Google provider.
- Связанные артефакты:
  - ADR: `memory-bank/decisions/adr-20260324-category-filters-map-provider-yandex-webview.md`
  - R&D: `memory-bank/creative/rnd-category-filters-map-provider-yandex-webview.md`
  - Task sync: `memory-bank/tasks.md` (`Core infra` M9).

## Sync RFC Update (2026-03-24, follow-up sync)

- RFC `rfc-category-filters-search-provider-2026-03-24.md` повторно синхронизирован после `/microtasks`.
- Execution Plan отмечен по статусам:
  - шаги 1-6 закрыты;
  - шаг 7 вынесен в backlog как отдельный infra migration.
- `tasks.md` обновлен блоком M10-M16 (`Core infra`) + backlog extraction:
  - search state migration,
  - full map picker,
  - API persistence,
  - search analytics.

## Build Update (2026-03-24)

- Build `/build`: universal-search-modal (M1-M8 complete, M9 pending)
  - Added new reusable modal module:
    - `satib/components/Modal/SearchableListModal/SearchableListModal.types.ts`
    - `satib/components/Modal/SearchableListModal/SearchableListModal.styles.ts`
    - `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx`
    - `satib/components/Modal/SearchableListModal/SearchableListModal.connected.tsx`
    - `satib/components/Modal/SearchableListModal/index.ts`
  - Added fixtures/tests:
    - `satib/components/Modal/SearchableListModal/SearchableListModal.fixture.tsx`
    - `satib/components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx`
  - Compatibility migration:
    - `satib/components/Modal/SortingModal/SortingModal.connected.tsx` moved to compat adapter on top of `SearchableListModal`
    - `satib/components/Modal/index.ts` exported new `SearchableListModal*` API
  - Validation:
    - `pnpm test -- --runTestsByPath components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx components/Modal/SortingModal/SortingModal.integration.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx` ✅
    - `ReadLints` for changed modal files ✅
  - Remaining:
    - `M9` pending: first remote integration with latest-only race guard + analytics events.

- Build `/build` continuation: universal-search-modal (M9 complete)
  - First remote integration wired in:
    - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
    - `satib/screens/advertisement-screen/Advertisement.screen.tsx`
    - `satib/types/advertisementScreen.types.ts`
  - Added search analytics adapter (no-op contract):
    - `satib/utils/searchModalAnalytics.ts`
  - Implemented:
    - remote search modal open/close flow from `onPressSearch`;
    - latest-only guard for query responses via request id check;
    - remote load-more callback path;
    - analytics hooks: `open/query/select/load_more/close`.
  - Tests:
    - `pnpm test -- --runTestsByPath screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx components/Modal/SortingModal/SortingModal.integration.test.tsx` ✅
  - Lints:
    - `ReadLints` for changed files ✅

## Reflect Update (2026-03-24)

- Completed `/reflect` for `universal-search-modal`.
- Created reflection:
  - `memory-bank/reflection/reflection-universal-search-modal-2026-03-24.md`
- Created ADR (runtime integration decisions):
  - `memory-bank/decisions/adr-20260324-universal-search-modal-runtime-integration.md`
- Created R&D (runtime trade-offs):
  - `memory-bank/creative/rnd-universal-search-modal-runtime-tradeoffs.md`
- Created Cursor update proposal:
  - `memory-bank/reflection/cursor-update-proposal-universal-search-modal.md`
- Added backlog items `[discovered-by: reflect]`:
  - extract `useRemoteSearchModal`,
  - add explicit `backdrop` close reason tracking,
  - shared debounce util/hook for search inputs.

## Archive Update (2026-03-24)

- Task `universal-search-modal` archived:
  - `memory-bank/archive/2026-03-24T0215-universal-search-modal/`
- Added archive artifacts:
  - README
  - tasks/progress snapshots
  - RFC snapshot
  - ADR snapshots (architecture + runtime integration)
  - R&D snapshots
  - reflection snapshot
  - cursor update proposal snapshot
- Backlog extraction from archive confirmed:
  - `useRemoteSearchModal` extraction
  - `backdrop` close reason tracking
  - shared debounce util/hook

## Build Update (2026-03-24, runtime follow-up)

- Fixed runtime warning: `Require cycle: FavoritesContent -> WrapperFlatList -> FavoritesContent`.
- Refactor:
  - extracted shared styles to `satib/screens/Favorites/components/FavoritesContent.styles.ts`;
  - updated imports in `FavoritesContent.tsx` and `WrapperFlatList.tsx`.
- Validation:
  - `pnpm test -- --runTestsByPath screens/Favorites/components/FavoritesContent.test.tsx screens/Favorites/components/WrapperFlatList.test.tsx` ✅
  - `ReadLints` on changed files ✅

## Reflect Update (2026-03-24, runtime follow-up)

- Reflection created for quick L1 runtime fix:
  - `memory-bank/reflection/reflection-runtime-hygiene-favorites-require-cycle-2026-03-24.md`
- ADR/R&D skipped intentionally (L1 task, localized structural fix).

## Archive Update (2026-03-24, runtime follow-up)

- Task `runtime-hygiene-favorites-require-cycle` archived:
  - `memory-bank/archive/2026-03-24T0225-runtime-hygiene-favorites-require-cycle/`
- Added archive artifacts:
  - README
  - tasks/progress snapshots
  - reflection snapshot
- No additional backlog items extracted from this archive.

## Sync RFC Update (2026-03-24)

- Re-synced `rfc-universal-search-modal-2026-03-24.md` with final implementation state:
  - marked M1-M9 as completed/archived context,
  - added note about `ModalWrapper.useScrollView` + `SearchableListModal` non-ScrollView mode for VirtualizedList safety,
  - linked runtime hygiene follow-up archive.

- Archive `/archive`: advertisement-sorting-modal (checkpoint)
  - Archive folder:
    - `memory-bank/archive/2026-03-23T2359-advertisement-sorting-modal/`
  - Added snapshots:
    - `README.md`
    - `tasks-2026-03-23-advertisement-sorting-modal.md`
    - `progress-2026-03-23-advertisement-sorting-modal.md`
    - `rfc-advertisement-sorting-modal-snapshot.md`
    - `adr-20260323-advertisement-sorting-modal-client-runtime-snapshot.md`
    - `rnd-advertisement-sorting-modal-snapshot.md`
    - `reflection-advertisement-sorting-modal-snapshot.md`
    - `cursor-update-proposal-advertisement-sorting-modal-snapshot.md`
  - Archive extraction to backlog `[discovered-by: archive]`:
    - manual QA (`M7`) + follow-up items from reflection/proposal.

- Reflect `/reflect`: advertisement-sorting-modal (intermediate, M7 pending)
  - Created reflection:
    - `memory-bank/reflection/reflection-advertisement-sorting-modal-2026-03-23.md`
  - Created ADR:
    - `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
  - Created R&D:
    - `memory-bank/creative/rnd-advertisement-sorting-modal.md`
  - Created Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-advertisement-sorting-modal.md`
  - Added follow-up backlog items `[discovered-by: reflect]`:
    - sortKey persistence, sorting analytics events, maestro testID sync, server-side sorting migration path.

- Build `/build`: advertisement sorting test-integration artifacts
  - Added artifacts:
    - `satib/components/Modal/SortingModal/SortingModal.fixture.tsx` (Cosmos states)
    - `satib/maestro/advertisement_sorting_primary_flow.yaml` (primary sorting flow)
  - Expanded tests:
    - `satib/components/Modal/SortingModal/SortingModal.integration.test.tsx` (all sort options + hidden state)
    - `satib/screens/advertisement-screen/Advertisement.screen.test.tsx` (SortingModal wiring/callbacks)
  - Test run:
    - `pnpm test -- --runTestsByPath components/Modal/SortingModal/SortingModal.integration.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx screens/advertisement-screen/Advertisement.sorting.utils.test.ts` ✅
  - Blocker / remaining:
    - `M7` still pending: manual QA on iOS/Android device runtime required.

- Sync `/sync_rfc`: Advertisement sorting behavior (M1-M6)
  - Updated implementation:
    - `satib/types/advertisementScreen.types.ts` (`AdvertisementSortKey`, optional sortable fields)
    - `satib/screens/advertisement-screen/Advertisement.sorting.utils.ts`
    - `satib/screens/advertisement-screen/Advertisement.connected.tsx` (selected sort state, derived sorted list, label update)
    - `satib/screens/advertisement-screen/Advertisement.connected.test.tsx`
    - `satib/screens/advertisement-screen/Advertisement.sorting.utils.test.ts`
  - Validation:
    - `pnpm test -- --runTestsByPath screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.sorting.utils.test.ts components/Modal/SortingModal/SortingModal.integration.test.tsx` ✅
    - `ReadLints` for touched files ✅
  - Remaining:
    - M7 manual QA iOS/Android pending.

- Sync `/sync_rfc`: Advertisement SortingModal
  - RFC created and synced:
    - `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
  - Implementation synced with RFC:
    - `satib/components/Modal/SortingModal/*`
    - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
    - `satib/screens/advertisement-screen/Advertisement.screen.tsx`
    - `satib/types/advertisementScreen.types.ts`
  - Validation:
    - `pnpm test -- screens/advertisement-screen/Advertisement.connected.test.tsx components/Modal/SortingModal/SortingModal.integration.test.tsx` ✅
    - `ReadLints` for touched files ✅

- Archive `/archive`: payment-method-modal follow-up (`M5` + `M8` cleanup slice)
  - Archive folder:
    - `memory-bank/archive/2026-03-24T0015-payment-method-modal-followup-m5-m8/`
  - Added follow-up snapshots:
    - README, tasks/progress snapshots, RFC snapshot, reflection reference
  - Remaining item intentionally kept in backlog:
    - manual iOS verification for `M8`

- Build `/build`: M8 technical cleanup slice (Home)
  - `satib/screens/Home/Home.screen.tsx`:
    - memoized dynamic footer spacer style for stable render path.
    - style formatting cleanup (`backgroundColor` formatting, removed unused `footerSpacer` style).
  - `satib/screens/Home/Home.connected.tsx`:
    - removed temporary explanatory inline comment in accordion fixture generation.
  - Validation:
    - `pnpm test -- Home.screen.test.tsx Home.connected.test.tsx` ✅
    - `ReadLints` for touched files ✅
  - Note:
    - manual iOS verification remains pending to fully close `M8`.

- Build `/build`: PaymentMethodModal visual polish follow-up (`M5`)
  - UI polish:
    - `PaymentMethodModal.styles.ts`: card narrowed (`92%`, `maxWidth`), spacing/top paddings adjusted for closer match to fixture reference.
    - `PaymentMethodModal.screen.tsx`: icon rendering normalized (`xml string` and `ReactNode` compatible path).
    - `PaymentMethodModal.connected.tsx`: removed debug `Alert` side-effect on submit.
  - Regression fix:
    - `click` payment method made selectable in default methods for expected integration behavior.
  - Validation:
    - `pnpm test -- PaymentMethodModal.integration.test.tsx PaymentMethodModal.fixture.test.tsx` ✅
    - `ReadLints` for touched files ✅
  - Note:
    - `M8` (manual iOS verification + cleanup) remains pending as manual QA step.

- Archive `/archive`: payment-method-modal-smooth-toggle (checkpoint)
  - Archive folder created:
    - `memory-bank/archive/2026-03-23T2340-payment-method-modal-smooth-toggle/`
  - Added archive README + snapshots:
    - RFC / reflection / ADRs / R&D / creative / cursor proposal
    - tasks/progress task-scoped snapshots
  - Follow-up items extracted to backlog `[discovered-by: archive]`:
    - pixel-perfect visual pass (`M5`)
    - manual iOS verification + cleanup (`M8`)

- Reflect `/reflect`: payment-method-modal-smooth-toggle (intermediate)
  - Создан reflection:
    - `memory-bank/reflection/reflection-payment-method-modal-smooth-toggle-2026-03-23.md`
  - Создан ADR:
    - `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`
  - Создан R&D:
    - `memory-bank/creative/rnd-payment-method-modal-interactions.md`
  - Создан proposal для `.cursor`:
    - `memory-bank/reflection/cursor-update-proposal-payment-method-modal-smooth-toggle.md`
  - В backlog добавлены follow-up пункты `[discovered-by: reflect]` по modal gestures/guard hint/tests.

- Build `/build`: interaction fix for `PaymentMethodModal` submit tap
  - Причина: в `bottomSheet` pan gesture мог перехватывать короткие тапы по CTA.
  - Исправление:
    - `satib/wrapper/Modal/wrapper.gesture.tsx`:
      - добавлены `activeOffsetY([-12, 12])`
      - добавлены `failOffsetX([-20, 20])`
  - Fixture clarity:
    - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.tsx`
    - в `GuardBlocked` сценарии добавлен явный `status='blocked'` при guard-fail.
  - Проверки:
    - `pnpm test -- PaymentMethodModal.fixture.test.tsx PaymentMethodModal.integration.test.tsx` ✅
    - `ReadLints` по измененным файлам ✅

- Build `/build`: React Cosmos modal fixture matrix (M22-M25)
  - `PaymentMethodModal.fixture.tsx` расширен до сценариев:
    - `Default`
    - `WithoutBonus`
    - `GuardBlocked` (с визуальным status label)
    - `PreselectedMethod`
    - `LargeAmounts`
  - В `PaymentMethodModal.screen.tsx` добавлены стабильные `testID`:
    - `payment-method-close-button`
    - `payment-method-submit-button`
    - `payment-method-option-{id}`
  - Добавлен smoke test fixtures:
    - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx`
    - проверка набора fixture keys + guard-blocked status change.
  - Обновлены integration tests под `testID`:
    - `PaymentMethodModal.integration.test.tsx`
  - Проверки:
    - `pnpm test -- PaymentMethodModal.integration.test.tsx PaymentMethodModal.fixture.test.tsx` ✅
    - `ReadLints` по измененным файлам ✅

- Build `/build`: ModalDraftWrapper forwardRef + guard (M17-M21)
  - Добавлен generic wrapper:
    - `satib/wrapper/Modal/draft.modal.tsx`
    - экспорт в `satib/wrapper/Modal/index.tsx`
  - Зафиксирован public contract:
    - `ModalDraftHandle<TDraft>`, `ModalGuardResult`
    - submit/close semantics (`close != submit`)
  - `PaymentMethodModalConnected` переведен на `React.forwardRef` + `ModalDraftWrapper`:
    - guard blocking submit,
    - payload submission через `onSubmit` (и backward-compatible `onPay`).
  - Screen-layer aggregation:
    - `satib/screens/Home/Home.connected.tsx` агрегирует modal draft callbacks и обрабатывает submit на уровне screen.
  - Tests:
    - `satib/wrapper/Modal/draft.modal.test.tsx` (handle methods + close/submit + guard fail)
    - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx` (submit semantics + guard path)
    - run: `pnpm test -- wrapper/Modal/draft.modal.test.tsx PaymentMethodModal.integration.test.tsx` ✅
  - Docs:
    - `satib/docs/modal-patterns.md` дополнен разделом draft orchestration + migration checklist.

- Build `/build` follow-up: docs + runtime stabilization
  - Исправлен импорт SVG-компонентов на named imports (`{ Svg, ... }`) в payment icons, чтобы убрать iOS runtime ошибку `prototype of undefined`.
  - Закрыты документационные задачи:
    - `A1`: обновлен `satib/docs/modal-patterns.md` (assets/utils/helpers конвенция)
    - `A3`: добавлен review checklist в `satib/docs/modal-patterns.md`
    - добавлен `satib/docs/style-guide-appendix.md`
  - Повторная проверка тестов:
    - `pnpm test -- PaymentMethodModal.integration.test.tsx RootNavigator.bottomTabs.test.tsx useBottomTabsVisibility.test.tsx` ✅

- Build `/build`: payment-method-modal-smooth-toggle (M9-M16, частично A2)
  - `PaymentMethodModal` переведен на SVG contract (`icon: ReactNode`) + централизованные icons assets (`satib/assets/icons/payment/*`, `satib/assets/icons/index.ts`).
  - Контракт пропсов расширен: `walletAmount`, `bonusAmount`, `payAmount`; callback contract: `onMethodChange`, `onBonusChange`, `onPay(payload)`.
  - Добавлена pluralization/formatting утилита для label-ов через Lingui `plural` и `i18n.number`:
    - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.utils.ts`
  - Реализован глобальный hide/show нижнего таббара:
    - события `ui:bottom-tabs:hide|show` в `core/events/events.types.ts`
    - singleton `uiEventBus`
    - hook `useBottomTabsVisibility`
    - подписка в `RootNavigator`
    - автоматическое hide/show в `ModalWrapper` (cleanup-safe)
  - Тесты:
    - `pnpm test -- PaymentMethodModal.integration.test.tsx RootNavigator.bottomTabs.test.tsx useBottomTabsVisibility.test.tsx` ✅
  - Проверка линтера для измененных файлов: `ReadLints` ✅
  - `pnpm type-check` содержит множественные pre-existing ошибки по проекту (не блокер этой фазы; без новых ошибок в измененных файлах).

- Добавлена кастомная команда `/.issues-log`:
  - `.cursor/commands/issues-log.mdс`
  - обновлен `.cursor/commands/README.md`
- Подготовлен и структурирован GitHub-ready лог выполненных задач:
  - `memory-bank/github-issues-completed-work-2026-03-23.md`
- Добавлен state baseline для инкрементального режима:
  - `memory-bank/.issues-log-state.json`
- Зафиксирована поддержка режимов:
  - `/issues-log state:save`
  - `/issues-log since:last`
  - `/issues-log full`
  - `/issues-log gh:prepare`

## Debrief Update (2026-03-19)

- Подготовлен `/reflect` по задаче `home-marketing-organisms`.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-home-marketing-organisms-2026-03-19.md`
  - `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
  - `memory-bank/creative/rnd-home-marketing-organisms.md`
- В `tasks.md` добавлены follow-up задачи по:
  - удалению зависимости `HomeContent -> NotFoundFooter`,
  - расширению integration/e2e покрытия (`HomeContent`, `.maestro`),
  - до-покрытию `MarketingContactsBlock` тестами/фикстурами.

## Archive Update (2026-03-19)

- Задача `home-marketing-organisms` заархивирована:
  - `memory-bank/archive/2026-03-19T1525-home-marketing-organisms/`
- В архив добавлены snapshot-копии:
  - RFC, Reflection, ADR, R&D
  - `tasks/progress/activeContext/decisionLog` состояния на момент архивации
- Незавершенные пункты выделены в backlog с приоритетами и тегами `[discovered-by: reflect, archive]`.

## Reflect Update (2026-03-19)

- Выполнен повторный `/reflect` по `home-marketing-organisms` после доработок.
- В reflection синхронизированы:
  - закрытие зависимости `HomeContent -> NotFoundFooter`,
  - добавленное тестовое покрытие (`MarketingContactsBlock`, `LegalFooter`, `PrimaryCtaButton`, `NotFound/HowToOrder/Home/Favorites`),
  - актуальные открытые пункты (`.maestro` и `flow-check`).

## Reflect Update (2026-03-20)

- Выполнен `/reflect` по AvatarUpload/useImagePicker/Settings/ProfileSummary/SettingsActionBlock.
- Созданы/обновлены артефакты:
  - `satib/hooks/useImagePicker.test.tsx`
  - `satib/components/Molecules/AvatarUpload/AvatarUpload.view.test.tsx`
  - `satib/components/Molecules/AvatarUpload/AvatarUpload.hook.test.tsx`
  - `satib/components/Molecules/ProfileSummary/ProfileSummary.fixture.tsx`
  - `satib/components/Molecules/ProfileSummary/ProfileSummary.test.tsx`
  - `satib/components/Molecules/SettingsActionRow/SettingsActionRow.test.tsx`
  - `satib/components/Organisms/SettingsActionBlock/SettingsActionBlock.test.tsx`
  - Triple Split и атомизация `Settings` / `SettingsActionBlock` (Row вынесен в Molecules, Block остался в Organisms)
- Устранены iOS TCC падения через ключи приватности в `app.json` и последующий `expo prebuild --platform ios --clean` для регенерации `Info.plist`.

---

## Time Tracking

| Time Block | Phase | Task | Duration | Notes |
|-----------|-------|------|----------|-------|
| 10:00-10:30 | IDEA | `/van` intake | 30 min | Quick feature sizing |
| — | — | — | — | — |

---

## Commits

*Work persisted to git during session:*

| Commit | Time | Phase | Files | Message |
|--------|------|-------|-------|---------|
| — | — | — | — | — |

---

## Summary by Phase

### PHASE 1: IDEA
- ⏱️ **Time Spent**: 30 min (target: 30-60 min for L1)
- **Status**: Started
- **Completed**: `/van`, `/step1`, `/generate_rfc`
- **Next**: Continue `/step2-4` (оставшиеся требования) и затем зафиксировать задачи в PHASE 2

### PHASE 2: PLAN
- ⏱️ **Time Spent**: 0 min
- **Status**: Not started
- **Completed**: —
- **Next**: Waiting for PHASE 1 complete

### PHASE 3: RESULT
- ⏱️ **Time Spent**: — minutes
- **Status**: Started
- **Completed**:
  - SecureStore adapter + TokenManager + authenticatedFetch + runtime wiring + tests (Auth/Security M1–M5)
  - Core infra: SyncStorage (MMKV) + Logger + EventBus + DataStore + AppCoreProvider + FamousContext + PushRouter + WebSocketManager (M1–M8)
- **Build check**:
  - `cd satib && pnpm type-check` ✅
  - `cd satib && pnpm test` ✅ (warnings only)
  - `cd satib && pnpm lint` ✅ (warnings only)
- **Next**: PHASE 4 (DOCS) — reflection/archive/commit (по запросу)

### PHASE 4: DOCS
- ⏱️ **Time Spent**: — minutes
- **Status**: Started
- **Completed**: `/reflect` (reflection-bottom-tab-bar-2026-03-18)
- **Next**: `/archive` (snapshot) и затем git commit (если требуется)

---

## Blockers / Challenges

- 🚧 **Blocker 1**: Description → impact on timeline
- 🚧 **Blocker 2**: Description → impact on timeline

---

## Decisions Made This Session

- ✅ Decision 1: Description → Result: X
- ✅ Decision 2: Description → Result: Y

---

## Discoveries (Off-Roadmap Work)

*New work found during implementation or planning:*

- 🔍 Discovery: Typography system + fonts integration for Cosmos → **Action: implemented now**

---

## Learnings / Insights

- 💡 Insight 1: What surprised you or taught you something?
- 💡 Insight 2: What went better/worse than expected?

---

## Code Stats

- **Files Modified**: X
- **Lines Added/Removed**: +Y, -Z
- **Test Coverage**: X%
- **Build Time**: X ms (avg)

---

## Next Session TODO

*Pick up from here next time:*

- [ ] Continue `/step2-4` to gather full requirements
- [ ] Create RFC via `/generate_rfc`
- [ ] Link to tech decision that might need ADR
- [ ] Full phase checklist: See `activeContext.md`

---

## Session Notes

*Free-form notes about this session:*

```
Session started with fresh context.
Completed initial feature intake via `/van` command.
Sized as L2 complexity (4-8 hours).
Moving into requirements gathering phase.
```

---

## Reference

- **Active Context**: `./activeContext.md` (current phase details)
- **Tasks**: `./tasks.md` (microtasks + backlog)
- **RFC**: `./rfc.md` (feature spec)
- **Reflection**: `./reflection-<date>.md` (learning capture at session end)

---

## Estimated Total Time

- **Time Spent This Session**: — minutes
- **Estimated Total Time**: L1 (2-4 hrs) / L2 (4-8 hrs) / L3 (1-3 days) / L4 (3+ days)
- **Time Remaining**: — minutes/hours
- **Burn Rate**: — (on schedule / ahead / behind)

---

## Build Update (2026-03-24, runtime hygiene follow-up)

- Выполнен `/build` цикл для runtime-предупреждений из iOS terminal logs.
- В `satib/wrapper/Modal/wrapper.modal.tsx` закреплен safe-default:
  - `shouldUseScrollView = useScrollView ?? !bottomSheet`
  - для `bottomSheet` по умолчанию отключен внутренний `ScrollView`, чтобы не провоцировать nested `VirtualizedList`.
- Проверены таргетные тесты:
  - `components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx` ✅
  - `components/Modal/SortingModal/SortingModal.integration.test.tsx` ✅
  - `screens/Favorites/components/FavoritesContent.test.tsx` ✅
  - `screens/Favorites/components/WrapperFlatList.test.tsx` ✅
- По `Require cycle` в `Favorites`: прямой цикл в текущем коде не воспроизводится (shared styles вынесены); предупреждение в runtime-логе вероятно связано с Metro/HMR stale cache. Рекомендован чистый restart bundler (`expo start -c`) и повторная проверка.

## Build Update (2026-03-24, modal windows batch)

- Реализованы новые reusable модалки в `satib/components/Modal`:
  - `ActionModal` (confirm/cancel),
  - `StatusModal` (success/mail),
  - `ActivePromotionsModal` (list modal).
- Выполнена интеграция в экраны:
  - `DeleteAccount` — confirm удаления аккаунта;
  - `EditEmail` — modal подтверждения почты;
  - `RequisitesSettings` — success modal сохранения;
  - `Notifications` — success modal "Уведомления включены";
  - `ChatDialog` — action menu + block/delete confirm flows;
  - `Advertisement` — modal "Активные продвижения".
- Для test stability:
  - заменены импорты модалок на direct imports в экранах;
  - обновлены mocks в тестах connected/screen слоев.
- Validation:
  - `pnpm test -- --runTestsByPath screens/DeleteAccount/DeleteAccount.connected.test.tsx screens/EditEmail/EditEmail.connected.test.tsx screens/RequisitesSettings/RequisitesSettings.connected.test.tsx screens/Notifications/Notifications.connected.test.tsx screens/ChatDialog/ChatDialog.connected.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx` ✅
  - `ReadLints` по touched modal/screen/type файлам ✅

## Build Update (2026-03-24, modal windows batch re-check)

- Выполнен повторный `/build` как resume-верификация без новых code changes.
- Повторно подтвержден зеленый таргетный regression suite по интеграции новых модалок:
  - `pnpm test -- --runTestsByPath screens/DeleteAccount/DeleteAccount.connected.test.tsx screens/EditEmail/EditEmail.connected.test.tsx screens/RequisitesSettings/RequisitesSettings.connected.test.tsx screens/Notifications/Notifications.connected.test.tsx screens/ChatDialog/ChatDialog.connected.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx` ✅
- Статус задачи `modal-windows-batch`: остается `done`, блокеров не обнаружено.

## Sync RFC Update (2026-03-24, modal windows batch follow-up sync)

- Выполнен `/sync_rfc` после доп. интеграции модалок в `Advertisement` flow.
- RFC обновлен:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Зафиксированы новые модули:
  - `satib/components/Modal/ListingActionsModal/*`
  - `satib/components/Modal/AdvertisementStatusesModal/*`
- Зафиксирована chain-интеграция:
  - `ListingActionsModal` -> (`ActivePromotionsModal` | `ActionModal` deactivate confirm)
  - header action -> `AdvertisementStatusesModal`
- Синхронизирован follow-up execution plan (M1-M6) по `ModalWrapper` centered content-fit.
- Текущее состояние:
  - active task в `tasks.md`: `ModalWrapper centered content-fit tuning (follow-up)` (in progress),
  - out-of-scope пункты по advertisement modal flows добавлены в backlog `[discovered-by: microtasks]`.

## Sync RFC Update (2026-03-24, modal windows batch)

- Создан и синхронизирован task-specific RFC:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- В RFC зафиксированы:
  - scope/impact по новым modal modules и экранным интеграциям,
  - data contracts (`ActionModal`, `StatusModal`, `ActivePromotionsModal`),
  - acceptance criteria + test/lint validation,
  - execution plan и follow-ups.
- Обновлен `tasks.md`:
  - `Modal windows batch` теперь с primary RFC ссылкой,
  - в backlog добавлен follow-up по `ModalWrapper` content-fit высоте center-модалок.

## Reflect Update (2026-03-24, modal windows batch)

- Выполнен `/reflect` по задаче `modal-windows-batch`.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
  - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
  - `memory-bank/creative/rnd-modal-windows-batch.md`
  - `memory-bank/reflection/cursor-update-proposal-modal-windows-batch.md`
- Синхронизирован `tasks.md`:
  - добавлены ссылки reflection/ADR/R&D/proposal к задаче;
  - добавлены follow-up backlog пункты `[discovered-by: reflect]`:
    - integration tests callback behavior для новых модалок,
    - единый analytics contract для modal lifecycle.

## Archive Update (2026-03-24, modal windows batch)

- Task `modal-windows-batch` archived:
  - `memory-bank/archive/2026-03-24T0315-modal-windows-batch/`
- Added archive artifacts:
  - `README.md`
  - `tasks-2026-03-24-modal-windows-batch.md`
  - `progress-2026-03-24-modal-windows-batch.md`
  - `rfc-modal-windows-batch-2026-03-24-snapshot.md`
  - `adr-20260324-modal-windows-batch-architecture-snapshot.md`
  - `rnd-modal-windows-batch-snapshot.md`
  - `reflection-modal-windows-batch-2026-03-24-snapshot.md`
  - `cursor-update-proposal-modal-windows-batch-snapshot.md`
- Backlog extraction from archive docs added `[discovered-by: archive]`:
  - aggregated modal fixtures smoke-runner,
  - chat fixtures local asset migration,
  - reviews callback-chain integration coverage,
  - advertisement modal runtime handlers/counters follow-up.
- Verification in archive phase:
  - `pnpm test -- --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx` ✅
  - note: known non-blocking warning `VirtualizedList ... not wrapped in act(...)` remains tracked in backlog.

## Build Update (2026-03-24, modal wrapper centered content-fit follow-up)

- Закрыт follow-up `ModalWrapper centered content-fit tuning (M1-M6)`.
- Реализован centered contract в `ModalWrapper`:
  - для `withCenter=true` и `bottomSheet=false` по умолчанию `useScrollView=false` (content-fit без растяжения);
  - для длинного centered контента поддержан явный opt-in: `useScrollView={true}`.
- Обновлены файлы:
  - `satib/wrapper/Modal/wrapper.modal.tsx`
  - `satib/wrapper/Modal/styles.tsx`
  - `satib/docs/modal-patterns.md`
- Добавлены regression/fixture артефакты:
  - `satib/wrapper/Modal/wrapper.modal.test.tsx`
  - `satib/wrapper/Modal/wrapper.modal.fixture.tsx`
  - `satib/wrapper/Modal/wrapper.modal.fixture.test.tsx`
- Validation:
  - `pnpm test -- --runTestsByPath wrapper/Modal/wrapper.modal.test.tsx wrapper/Modal/wrapper.modal.fixture.test.tsx` ✅
  - `ReadLints` по измененным файлам ✅

## Reflect Update (2026-03-24, modal wrapper centered content-fit follow-up)

- Выполнен `/reflect` по завершенному follow-up `ModalWrapper centered content-fit tuning`.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-modal-windows-batch-centered-content-fit-2026-03-24.md`
  - `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md`
  - `memory-bank/creative/rnd-modalwrapper-centered-content-fit.md`
  - `memory-bank/reflection/cursor-update-proposal-modal-windows-batch-centered-content-fit.md`
- Синхронизирован `tasks.md`:
  - follow-up M1-M6 подтвержден как закрытый;
  - backlog item по centered content-fit помечен как реализованный;
  - добавлены новые `[discovered-by: reflect]` пункты по visual regression и shared modal test helper.

## Reflect Update (2026-03-24, modal windows batch follow-up)

- Выполнен `/reflect` по follow-up пакету (chat/review модалки + Cosmos fixture coverage + input counter semantics).
- Созданы артефакты:
  - `memory-bank/reflection/reflection-modal-windows-batch-followup-2026-03-24.md`
  - `memory-bank/decisions/adr-20260324-modal-followup-chat-review-cosmos.md`
  - `memory-bank/creative/rnd-modal-followup-chat-review-cosmos.md`
- Синхронизирован `tasks.md`:
  - добавлены backlog-пункты `[discovered-by: reflect]`:
    - агрегированный modal fixtures smoke-runner,
    - миграция chat fixture image URIs на локальные mock-assets,
    - integration test callback-chain для review report flow.

## Sync RFC Update (2026-03-24, modal windows batch follow-up)

- Выполнен `/sync_rfc` после follow-up `/reflect`.
- Обновлен RFC:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Синхронизировано в RFC:
  - статус задачи (`follow-up docs synced`);
  - ссылки на follow-up reflection/ADR/R&D;
  - расширенный follow-up список (aggregated smoke-runner, local mock-assets для chat fixtures, review callback-chain integration test).

## Build Update (2026-03-24, modal fixtures aggregated smoke)

- Выполнен `/build` follow-up по backlog пункту `Modal fixtures`.
- Добавлен единый smoke-runner:
  - `satib/components/Modal/modal-fixtures.smoke.test.tsx`
- Покрытие smoke:
  - агрегирует все `*.fixture.tsx` в `satib/components/Modal/*`;
  - рендерит каждый fixture-сценарий в `LinguiProvider`;
  - использует test-runtime mocks для `ModalWrapper`/`ModalDraftWrapper`, `expo-symbols`, `SmoothToggleSwitch`.
- Validation:
  - `pnpm test -- --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx` ✅
  - `ReadLints` по `modal-fixtures.smoke.test.tsx` ✅
- Note:
  - в тест-логе остаются `VirtualizedList ... not wrapped in act(...)` warnings (не blocking, suite green).

## Reflect Update (2026-03-24, modal fixtures smoke runner)

- Выполнен `/reflect` по задаче `modal-fixtures-smoke-runner`.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
  - `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`
  - `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`
  - `memory-bank/reflection/cursor-update-proposal-modal-fixtures-smoke-runner.md`
- Синхронизирован `tasks.md`:
  - добавлены ссылки reflection/ADR/R&D к выполненному backlog пункту про aggregated smoke-runner;
  - добавлен follow-up пункт `[discovered-by: reflect]` на warning hygiene (`VirtualizedList ... not wrapped in act(...)`).

## Archive Update (2026-03-24, modal fixtures smoke runner)

- Задача `modal-fixtures-smoke-runner` заархивирована:
  - `memory-bank/archive/2026-03-24T0345-modal-fixtures-smoke-runner/`
- Добавлены snapshot-артефакты:
  - `README.md`
  - `tasks-2026-03-24-modal-fixtures-smoke-runner.md`
  - `progress-2026-03-24-modal-fixtures-smoke-runner.md`
  - `reflection-modal-fixtures-smoke-runner-2026-03-24-snapshot.md`
  - `adr-20260324-modal-fixtures-smoke-runner-snapshot.md`
  - `rnd-modal-fixtures-smoke-runner-snapshot.md`
  - `rfc-modal-windows-batch-snapshot.md`
- Backlog extraction:
  - подтвержден открытый follow-up: warning hygiene для `VirtualizedList ... not wrapped in act(...)`.

## Archive Update (2026-03-24, modal fixtures smoke runner re-check)

- Выполнен повторный `/archive` check (idempotent) для `modal-fixtures-smoke-runner`.
- Подтверждено:
  - архивная папка и snapshot-артефакты уже существуют и валидны;
  - pre-archive checklist соблюден (reflection + ADR + R&D + tests references);
  - `decisionLog` дополнен ADR ссылкой `adr-20260324-modalwrapper-centered-content-fit.md`.
- Текущее состояние: контекст готов к старту новой задачи через `/van`.

## Build Update (2026-03-24, modal-system-unification, Batch B)

- Продолжен `/build` по задаче `modal-system-unification`.
- Выполнена миграция Batch B:
  - `satib/components/Modal/ListingActionsModal/*`
  - `satib/components/Modal/AdvertisementStatusesModal/*`
  - `satib/components/Modal/ChatContextActionsModal/*`
- Что сделано:
  - модалки переведены на shared molecules (`ModalAppHeader`, `ModalOptionRow`);
  - добавлен unified close-contract (`closeLabel`, `showCloseButton`);
  - удален `expo-symbols` из production screen-файлов Batch B; иконки идут через `components/Modal/assets` с fallback.
- Проверки:
  - `ReadLints` по затронутым файлам: без новых ошибок;
  - `pnpm test -- --runTestsByPath` для fixture-тестов Batch B: 3/3 suite green.

## Build Update (2026-03-24, modal-system-unification, Batch C + icon migration)

- Выполнен Batch C:
  - `ReviewActionsModal`, `ReviewReportModal`, `ReviewReplyModal`, `ActionModal`, `StatusModal`, `ActivePromotionsModal`.
- Что сделано:
  - production screens переведены с `expo-symbols` на shared modal assets / glyph fallback;
  - применены shared contracts (`ModalAppHeader`, `ModalOptionRow`, `ModalButton`) в модалках Batch C;
  - выровнены close semantics через `showCloseButton`/`closeLabel` в модалках с header-close.
- Проверки:
  - `rg` по `*.screen.tsx` в `components/Modal`: `SymbolView|expo-symbols` не найдено;
  - `ReadLints` по Batch C путям: без новых ошибок;
  - `pnpm test -- --runTestsByPath` (6 fixture suites Batch C): 6/6 suites green.

## Build Update (2026-03-24, modal-system-unification, API normalization + quality gates)

- Выполнены M10-M13:
  - нормализован API `ReviewActionsModal`: добавлен `onSelect` с backward-compatible alias `onSelectAction`;
  - добавлены тесты shared molecules:
    - `components/Molecules/Modal/ModalAppHeader.test.tsx`
    - `components/Molecules/Modal/ModalButton.test.tsx`
    - `components/Molecules/Modal/ModalOptionRow.test.tsx`
    - `components/Molecules/Modal/ModalState.test.tsx`
  - добавлена fixture-матрица molecules:
    - `components/Molecules/Modal/Modal.fixture.tsx`
    - `components/Molecules/Modal/Modal.fixture.test.tsx`
  - обновлен aggregated smoke:
    - `components/Modal/modal-fixtures.smoke.test.tsx` (добавлен набор `ModalMolecules`).
- Validation:
  - `ReadLints` по измененным modal/molecules путям: ✅ без новых ошибок;
  - `pnpm test -- --runTestsByPath` для molecules + modal smoke + ReviewActions fixture: ✅ 7/7 suite green.
- Note:
  - в `modal-fixtures.smoke.test.tsx` остаются неблокирующие warnings `VirtualizedList ... not wrapped in act(...)` (как и ранее).

## Build Update (2026-03-24, modal-system-unification, final verification re-run)

- Выполнен повторный финальный прогон quality gates (idempotent check):
  - `pnpm test -- --runTestsByPath` для `modal-fixtures.smoke` + всех test/fixture файлов shared molecules;
  - `ReadLints` по `components/Modal` и `components/Molecules/Modal`;
  - `rg` по `components/Modal/*.screen.tsx` на `SymbolView|expo-symbols`.
- Результат:
  - тесты: ✅ 6/6 suites green;
  - линтер: ✅ без новых ошибок;
  - `expo-symbols` в production modal screens: ✅ отсутствует.
- Задача `modal-system-unification` помечена completed в `tasks.md`.

## Build Update (2026-03-24, searchable-list follow-up: keyboard + multi regroup)

- Реализованы follow-up изменения для `SearchableListModal`:
  - keyboard viewport hardening: ограничен keyboard-lift в `wrapper.gesture` (safe-area clamp), чтобы header/close не уходили под notch/dynamic-island;
  - list viewport: `FlatList` остается единственной scrollable областью с адаптивной `maxHeight` для keyboard/mode;
  - multi regrouping UX: выбранные элементы поднимаются вверх, добавлены секции `Выбрано` / `Не выбрано`.
- Тесты и валидация:
  - `SearchableListModal.fixture.test.tsx` ✅ (добавлены сценарии/проверки для keyboard + grouped labels)
  - `wrapper.modal.test.tsx` ✅
  - `modal-fixtures.smoke.test.tsx` ✅
  - `ReadLints` по измененным файлам ✅
- Status:
  - в follow-up microtasks закрыты M1, M2, M3, M4, M5, M6, M8, M9;
  - M7 (`callbacks/contracts edge-cases`) оставлен pending до отдельного callback-focused прохода.

## Reflect Update (2026-03-24, searchable-list-modal follow-up)

- Выполнен `/reflect` по follow-up задаче keyboard viewport + multi regrouping.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-searchable-list-modal-followup-2026-03-24.md`
  - `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md`
  - `memory-bank/creative/rnd-searchable-list-modal-keyboard-behavior.md`
  - `memory-bank/reflection/cursor-update-proposal-searchable-list-modal-followup-2026-03-24.md`
- Синхронизирован `tasks.md`:
  - добавлены ссылки на reflection/ADR/R&D/proposal к follow-up задаче;
  - в backlog добавлены пункты `[discovered-by: reflect]` по M7 hardening, shared keyboard policy helper и device-level QA checklist.

## Archive Update (2026-03-24, searchable-list-modal follow-up)

- Задача `searchable-list-modal-followup` заархивирована как checkpoint:
  - `memory-bank/archive/2026-03-24T2253-searchable-list-modal-followup/`
- Добавлены snapshot-артефакты:
  - `README.md`
  - `tasks-2026-03-24-searchable-list-modal-followup.md`
  - `progress-2026-03-24-searchable-list-modal-followup.md`
  - `rfc-modal-system-unification-searchable-list-followup-snapshot.md`
  - `reflection-searchable-list-modal-followup-2026-03-24-snapshot.md`
  - `adr-20260324-searchable-list-modal-keyboard-viewport-snapshot.md`
  - `rnd-searchable-list-modal-keyboard-behavior-snapshot.md`
  - `cursor-update-proposal-searchable-list-modal-followup-2026-03-24-snapshot.md`
- Backlog extraction:
  - `M7` callback-contract hardening сохранен как отдельный high-priority пункт;
  - добавлены пункты `[discovered-by: archive]` для shared keyboard helper и device-level QA checklist.

## Build Update (2026-03-24, advertisement-connected optimization hardening)

- Выполнен `/build`-проход по `satib/screens/advertisement-screen/Advertisement.connected.tsx` с фокусом на runtime-stability и упрощение данных:
  - вынесен константный список брендов в `BRAND_LABELS` (убрано дублирование inline-массива);
  - добавлен lifecycle-safe контроль таймеров:
    - `searchRequestTimerRef` для remote search page simulation;
    - `listLoadTimerRef` для list load-more simulation;
    - `clearTimeout` перед каждым новым запросом и cleanup на unmount.
- Поведение экрана/UX не изменено; изменения только в safety/perf hygiene.
- Validation:
  - `pnpm exec jest screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
  - `ReadLints` по `Advertisement.connected.tsx` ✅

## Build Update (2026-03-24, advertisement-connected split: search orchestration hook)

- Выполнен первый шаг декомпозиции `Advertisement.connected.tsx`:
  - вынесена search-modal orchestration логика в `satib/screens/advertisement-screen/hooks/useAdvertisementSearchModal.ts`;
  - `Advertisement.connected.tsx` переведен на hook API (state + analytics handlers + retry/load-more + cleanup timers);
  - сохранено текущее runtime-поведение и тестовый контракт.
- Validation:
  - `pnpm exec jest screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
  - `ReadLints` по `Advertisement.connected.tsx` и `hooks/useAdvertisementSearchModal.ts` ✅

## Build Update (2026-03-24, advertisement-connected split: list pagination hook)

- Выполнен второй шаг декомпозиции `Advertisement.connected.tsx`:
  - добавлен `satib/screens/advertisement-screen/hooks/useAdvertisementListPagination.ts`;
  - в hook вынесены сортировка + initial slice + `onListLoadMore` + `listHasMore` + timer-cleanup;
  - `Advertisement.connected.tsx` упрощен: удалены локальные refs/timer/pagination-ветки, оставлена компоновка через hook.
- Runtime-поведение экрана сохранено, контракт `AdvertisementScreenView` не изменен.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
  - `ReadLints` по `Advertisement.connected.tsx` и `hooks/useAdvertisementListPagination.ts` ✅

## Build Update (2026-03-24, advertisement-connected split: actions hook)

- Выполнен финальный шаг декомпозиции `Advertisement.connected.tsx`:
  - добавлен `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`;
  - в hook вынесены modal visibility orchestration + handlers (`onPressDelete`, `onPressMore`, `onPressHeaderStatus`, `onSelectListingAction`, `onConfirmDeactivate`) и данные модалок;
  - `Advertisement.connected.tsx` очищен от action/modal-веток, оставлена сборка view-props.
- Итого split завершен: `useAdvertisementSearchModal` + `useAdvertisementListPagination` + `useAdvertisementActions`.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
  - `ReadLints` по `Advertisement.connected.tsx` и `hooks/useAdvertisementActions.ts` ✅

## Build Update (2026-03-24, advertisement hooks test hardening)

- Добавлены таргетные unit-тесты для новых hooks:
  - `satib/screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx`
  - `satib/screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx`
- Покрыты ключевые сценарии:
  - pagination: initial page, append next page, exhausted load-more/cancel;
  - actions: open handlers, `promotions`/`deactivate` route branches, confirm deactivate close.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx` ✅
  - `ReadLints` по новым test-файлам ✅

## Build Update (2026-03-24, advertisement hooks edge-case pass)

- Добавлен дополнительный edge-case coverage для хуков:
  - `useAdvertisementListPagination`: cleanup pending timer на unmount;
  - `useAdvertisementActions`: `onSelectStatusListItem -> hide status modal`, `onSelectListingAction('edit')` закрывает только actions modal.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
  - `ReadLints` по обновленным test-файлам ✅

## Build Update (2026-03-24, advertisement final regression pass)

- Выполнен финальный regression-pass по advertisement screen module после декомпозиции connected/hook слоев.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx screens/advertisement-screen/Advertisement.sorting.utils.test.ts screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx` ✅
  - `ReadLints` по `satib/screens/advertisement-screen` ✅
- Итог: модуль advertisement прошел полный таргетный тестовый срез (27 tests, 5 suites), новых блокеров не обнаружено.

## Build Update (2026-03-24, settings delete-account modal flow)

- Выполнен целевой UX фикс в `Settings`:
  - действие `Удалить учётную запись` больше не ведет на отдельный экран;
  - вместо этого открывается `ActionModal` непосредственно на `Settings` экране через `useModalVisible`.
- Обновлены тесты connected-слоя:
  - проверяется отсутствие навигации на `DeleteAccount`;
  - проверяется открытие `ActionModal` (`visible=true`, `testIDPrefix='delete-account-modal'`).
- Validation:
  - `pnpm test -- --runTestsByPath screens/Settings/Settings.connected.test.tsx` ✅
  - `ReadLints` по `satib/screens/Settings/Settings.connected.tsx` и `satib/screens/Settings/Settings.connected.test.tsx` ✅

## Build Update (2026-03-24, notifications status-modal test coverage)

- Выполнен targeted quality-pass для `Notifications.connected`:
  - добавлен тест на modal trigger contract: только `onPressNotification('activated')` открывает `StatusModal`, остальные id не открывают;
  - добавлен `act(...)` wrapper для state-updating handlers в тесте.
- Validation:
  - `pnpm --dir satib exec jest screens/Notifications/Notifications.connected.test.tsx` ✅
  - `ReadLints` по `satib/screens/Notifications/Notifications.connected.test.tsx` ✅

## Build Update (2026-03-24, mywallet top-up flow test hardening)

- Выполнен targeted hardening для wallet/payment flow:
  - добавлен `satib/screens/MyWallet/MyWallet.connected.test.tsx` с кейсами:
    - `onPressTopUp` открывает `PaymentMethodModal`;
    - `PaymentMethodModal.onSubmit` вызывает `applyTopUpPayment(payload)` и закрывает modal (`hide`).
  - в `WalletTopUpFooter` убран неиспользуемый импорт `Pressable`.
- Validation:
  - `pnpm --dir satib exec jest screens/MyWallet/MyWallet.connected.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` ✅
  - `ReadLints` по `MyWallet.connected.test.tsx` и `WalletTopUpFooter.tsx` ✅

## Build Update (2026-03-25, mywallet browser-return flow + loading/error UX)

- Выполнен `/build` по user-scenario пополнения кошелька:
  - `MyWallet.connected`: submit flow открывает браузер (`googlechrome://` с fallback на `https://`), отслеживает возврат через `AppState`, показывает `StatusModal` success после возврата;
  - добавлен fail-safe: если URL не открылся/таймаут возврата (90s), показывается `ActionModal` ошибки (`Повторить/Отмена`);
  - добавлен loading-lock contract: блокируются input/chips/method-select/top-up button, при этом scroll экрана сохраняется;
  - `WalletTopUpFooter`: spinner + `Загрузка...` на CTA в loading-состоянии.
- Обновлены связанные wallet view contracts:
  - `MyWallet.types` + `MyWallet.screen` + wallet molecules/organisms для `isLoading`.
- Validation:
  - `pnpm --dir satib test -- --runTestsByPath screens/MyWallet/MyWallet.connected.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` ✅
  - `ReadLints` по измененным `MyWallet/*` и wallet component файлам ✅

## Build Update (2026-03-25, Auth SMS flow + cookie transport + Jest stabilization)

- Auth transport:
  - добавлен `EXPO_PUBLIC_AUTH_TRANSPORT` (`bearer | cookie`) и условная логика для cookie-сессии (httpOnly).
  - внедрен `CookieSessionManager` (native cookie store) и persist `Set-Cookie` на auth/refresh.
- Runtime поведение:
  - `401 -> refresh -> retry once` в cookie-mode без бесконечных ретраев.
  - `logout` в cookie-mode чистит cookies в `finally` (сессия гарантированно инвалидируется).
  - logout из модалки профиля: UI `signOut()` сразу, сетевой `authApi.logout()` — в фоне.
- Качество/тесты:
  - стабилизирован Jest runtime (`TextEncoder`, cookies-native mock, safe-area mock, worklets/reanimated mocks).
  - обновлены тесты под 4-значный OTP и текущие контракты UI.
- Validation:
  - `cd satib && pnpm test --runInBand` ✅

## Build Update (2026-03-25, notifications backend integration — Phase 1–4)

- Подключён `notification-service` к mobile слою (axios + React Query):
  - добавлен сервис `satib/api/notification/*` (types + api + queries + mutations);
  - `useInfiniteQuery` для `/notification/feed` (cursor pagination) + `useQuery` для `/notification/unread-count`;
  - мутации `read/dismiss/read-all` обновляют unreadCount из ответа и инвалидают feed.
- Экран `satib/screens/Notifications` переведён с моков на backend feed:
  - секции “Сегодня/Вчера/Ранее” строятся через pure helper `notificationFeedVm.ts`;
  - tap по уведомлению открывает модалку (MVP) и квитирует `read` для unread;
  - “Прочитать всё” добавлено в rightActions хедера.
- Badge “колокольчика” на Home теперь зависит от `unreadCount` (dot если `count>0`), с invalidate от push `notifications:invalidate`.
- Тесты:
  - unit: `screens/Notifications/utils/notificationFeedVm.test.ts` ✅
  - connected: `screens/Notifications/Notifications.connected.test.tsx` ✅
- Targeted validation:
  - `pnpm test -- --runTestsByPath screens/Notifications/utils/notificationFeedVm.test.ts screens/Notifications/Notifications.connected.test.tsx` ✅

## Archive Update (2026-03-25, notifications-backend-integration)

- Архив создан: `memory-bank/archive/2026-03-25T2130-notifications-backend-integration/`
- Артефакты: README + snapshot’ы RFC/reflection/ADR/R&D/proposal + tasks/progress фрагменты.

## Archive Update (2026-03-25, auth-cookie-transport)

- Архив создан: `memory-bank/archive/2026-03-25T1900-auth-cookie-transport/`
- Артефакты: README + snapshot’ы reflection/ADR/R&D/RFC/tasks/progress.

## Reflect Update (2026-03-25, mywallet browser-return flow)

- Выполнен `/reflect` по задаче `mywallet-topup-browser-return`.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-mywallet-topup-browser-return-2026-03-25.md`
  - `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`
  - `memory-bank/creative/rnd-mywallet-topup-browser-return-flow.md`
  - `memory-bank/reflection/cursor-update-proposal-mywallet-topup-browser-return-2026-03-25.md`
- В `tasks.md` добавлены follow-up backlog пункты `[discovered-by: reflect]`:
  - backend-confirmed payment status перед success modal;
  - shared hook `useExternalFlowReturn`;
  - analytics events для top-up browser lifecycle.

## Build Update (2026-03-25, Crystal Phase E — волна E4 advertisement)

- Исправлена опечатка в `restyleTheme.ts`: `advertisementListStatusIconStroke` (`c['color-text-secondary']`).
- Расширена семантика темы: `advertisementScreenCanvas`, листинг/хедер/фильтр, wash для промо; без дублирования `advertisementFilterSurface`.
- Миграция с hex на `useTheme` / Polaris: `useAdvertisementActions`, `Advertisement.connected` (фон экрана), `AdvertisementCard`, `AdvertisementScreenListItem` (SVG через плейсхолдер + stroke из темы), `AdvertisementScreenFilterBar`, `AdvertisementHeader`, `AdvertisementFilterRow`, `AdvertisementListingCountsRow`, `SymbolStatInline`, `ImageCornerBadge`, `ListingActiveActionsRow`, `ListingModerationActionsRow` (`listingModerationActionTrayBg`).
- Тесты/фикстуры: `AppRestyleProvider` / `appRestyleThemeLight.colors.*` где нужно; `Advertisement.screen.test` по-прежнему может падать на Worklets (известный блокер импорта цепочки).
- Validation: `jest useAdvertisementActions.test.tsx`, `Advertisement.connected.test.tsx`, `AdvertisementCard/Header/FilterRow` — зелёные.

## Reflect / Docs Update (2026-03-26, HomeOfferCardFeatured + mock accordion images)

- Обновлены стили: `satib/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.tsx` вынесены в `HomeOfferCardFeatured.styles.ts`.
- Обновлены mock ассеты: `satib/screens/Home/hooks/HomeSectionListMockBuilder.ts` + `useHomeMockViewModel.ts` (добавлен `accordionStrip` на 5 картинок).
- Validation:
  - `pnpm exec jest components/Molecules/HomeOfferCard/HomeOfferCard.test.tsx` ✅
  - `ReadLints` по затронутым файлам — без новых ошибок.

## Build Update (2026-03-26, DeleteAccount modal-only migration)

- Удалён отдельный `DeleteAccountScreen`; флоу удаления аккаунта перенесён в модалку `Settings`.
- Вынесена бизнес-логика удаления в `satib/screens/Settings/hooks/useDeleteAccountAction.ts`:
  - `DELETE /users/:id` → `signOut` → `tokenManager.clearTokens('delete-account')` в bearer transport.
  - structured logs: `attempt/blocked/success/error`.
- В `Settings.connected` добавлены:
  - guard на отсутствие `userId`/неавторизованное состояние;
  - `StatusModal` “Нужна авторизация” вместо silent no-op;
  - `ActionModal` подтверждения с реальным `onPrimaryPress={onConfirmDelete}`.
- Навигация очищена от `DeleteAccount` route:
  - `satib/navigation/AppNavigator.tsx`
  - `satib/navigation/types.ts`
  - `satib/constants/ROUTER.tsx`
- Удалены файлы `satib/screens/DeleteAccount/*` (экран, хук, тесты, fixture).
- Тесты:
  - `pnpm test -- --runTestsByPath screens/Settings/hooks/useDeleteAccountAction.test.tsx screens/Settings/Settings.connected.test.tsx` ✅
  - `ReadLints` по затронутым файлам — без новых ошибок (кроме pre-existing warning в `AppNavigator` про неиспользуемый `HomeRouteStack`).

## Reflect Update (2026-03-26, delete-account-modal-only-2026-03-26)

- Выполнен `/reflect` для modal-only миграции удаления аккаунта.
- Созданы артефакты:
  - `memory-bank/reflection/reflection-delete-account-modal-only-2026-03-26.md`
  - `memory-bank/decisions/adr-20260326-delete-account-modal-only.md`
  - `memory-bank/creative/rnd-delete-account-modal-only.md`
  - `memory-bank/reflection/cursor-update-proposal-delete-account-modal-only-2026-03-26.md`
- Синхронизированы ссылки и backlog-формулировки в `tasks.md` под новый target (`Settings.connected`, route-less delete flow).

## Archive Update (2026-03-26, delete-account-modal-only-2026-03-26)

- Архив создан: `memory-bank/archive/2026-03-26T2359-delete-account-modal-only/`
- Добавлены snapshot-артефакты: README, reflection/ADR/R&D/proposal snapshots, tasks/progress snapshots.
- В `tasks.md` задача перенесена в `Previous Tasks (Archived)`.
- Из архива в backlog добавлен follow-up: cleanup `HomeRouteStack` warning в `AppNavigator`.

## Build Update (2026-03-27, DeleteAccount session cleanup hardening D1-D2)

- `useDeleteAccountAction` усилен для cookie transport:
  - добавлен явный `cookieSessionCleanup` шаг в delete-flow;
  - дефолтный runtime cleanup вызывает `authApi.logout()` через lazy import (без import-side effects в unit tests).
- Расширен integration test `useDeleteAccountAction.integration.test.tsx`:
  - cookie-кейс теперь проверяет не только `DELETE /users/:id`, но и cleanup последовательность (`POST /auth/logout` + clear cookie jar callback).
- Validation:
  - `pnpm test -- --runTestsByPath screens/Settings/hooks/useDeleteAccountAction.test.tsx screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx screens/Settings/Settings.connected.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, DeleteAccount session cleanup hardening D3-D4-D6)

- Закрыт D6: в `satib/screens/Settings/Settings.connected.tsx` создание `ConsoleLogger` стабилизировано через `useMemo`, чтобы избежать нового инстанса на каждый рендер.
- Закрыт D4: расширен `satib/screens/Settings/Settings.connected.test.tsx` сценарием full happy-path (open delete modal -> confirm -> вызовы delete mutation + signOut).
- D3 зафиксирован как выполненный по integration coverage bearer cleanup в `satib/screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx`.
- Validation:
  - `pnpm jest screens/Settings/Settings.connected.test.tsx screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, DeleteAccount session cleanup hardening D5)

- Реализован явный error UX для delete-flow:
  - в `useDeleteAccountAction` добавлен `onDeleteError` callback, вызываемый в `catch` после закрытия confirm modal;
  - в `Settings.connected` добавлен отдельный `StatusModal` (`testIDPrefix='delete-account-error'`) с текстом ошибки и CTA `Повторить`.
- Обновлены тесты:
  - `Settings.connected.test.tsx`: новый сценарий `shows delete-error modal when delete fails`;
  - `useDeleteAccountAction.test.tsx`: проверка `onDeleteError` при rejected delete.
- Validation:
  - `pnpm jest screens/Settings/Settings.connected.test.tsx screens/Settings/hooks/useDeleteAccountAction.test.tsx screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, DeleteAccount hardening M2-M4 sync)

- Синхронизирован backlog после выполненного D-блока:
  - `M2` и `M3` отмечены как выполненные (error UX + connected happy/error tests уже реализованы в `Settings.connected` и тестах).
- Закрыт `M4`:
  - обновлён `satib/screens/Settings/Settings.integration.fixture.tsx`;
  - добавлены сценарии `DeleteFlowConfirmOpened` и `DeleteFlowErrorStatus`;
  - fixture приведён к `StyleSheet.create` (без inline style).
- Validation:
  - `pnpm jest screens/Settings/Settings.connected.test.tsx screens/Settings/hooks/useDeleteAccountAction.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, DeleteAccount hardening M1)

- Закрыт `M1` по Restyle tokens для `ActionModal`:
  - в `CtaButton` добавлены modal-варианты (`modalPrimary`, `modalSecondary`, `modalDestructive`);
  - `ctaButtonCatalog` для этих вариантов использует `theme.colors.modalButton*`;
  - `ActionModal.screen.tsx` переведён с `destructive/secondary` на `modalDestructive/modalSecondary`.
- Validation:
  - `pnpm jest components/Modal/ActionModal/ActionModal.fixture.test.tsx components/Molecules/CtaButton/CtaButton.test.tsx screens/Settings/Settings.connected.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, DeleteAccount hardening M5)

- Добавлен shared helper `parseApiError(err, fallback)` в `satib/api/http/httpError.ts`:
  - нормализует ошибку к `{ status, message }`;
  - покрыт тестами в `satib/api/http/httpError.test.ts`.
- Интеграция helper:
  - `satib/screens/Settings/Settings.connected.tsx` — delete error modal теперь показывает parsed message вместо фиксированной строки.
  - `satib/screens/NotificationsSettings/NotificationsSettings.connected.tsx` — добавлен runtime fallback для toggle-ошибок с `StatusModal` и сообщением через `parseApiError`.
- `useDeleteAccountAction` расширен: `onDeleteError` принимает исходный `error` (`unknown`), чтобы connected-слой мог отрисовать корректное сообщение.
- Validation:
  - `pnpm jest api/http/httpError.test.ts screens/Settings/Settings.connected.test.tsx screens/Settings/hooks/useDeleteAccountAction.test.tsx` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-03-27, Follow-up: test for NotificationsSettings error modal)

- Добавлен smoke-тест `satib/screens/NotificationsSettings/NotificationsSettings.connected.test.tsx`:
  - проверяет, что connected-экран отдаёт базовые viewProps;
  - и что error `StatusModal` (`notifications-settings-toggle-error`) по умолчанию скрыт.
- Validation:
  - `pnpm jest screens/NotificationsSettings/NotificationsSettings.connected.test.tsx api/http/httpError.test.ts screens/Settings/Settings.connected.test.tsx` ✅
  - `ReadLints` по новому тесту ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 1-2)

- Task: `my-ads-ads-service-full-actions-2026-03-27`
- Phase 1 (API layer):
  - `satib/api/ads/ads.types.ts` расширен DTO для actions: `DirectPromoteAdDto`, `SelectedTariffDto`, `PromoteAdMethodDto`, response DTO + `paidStatus` в `AdListItemDto`.
  - `satib/api/ads/adsApi.ts`: добавлены методы:
    - `promoteAd(adId, payload)` → `POST /ads/{id}/promote`
    - `bumpFree(adId)` → `POST /ads/{id}/bump-free`
    - `archiveAd(adId)` → `PATCH /ads/{id}/archive`
    - логирование подавлено в `test` окружении.
  - Tests:
    - `satib/api/ads/adsApi.test.ts` ✅
    - `pnpm --dir satib exec jest api/ads/adsApi.test.ts --runInBand` ✅
- Phase 2 (wiring + disable):
  - `useAdvertisementActions` теперь хранит `selectedAdId` и `isCommandInProgress`;
  - `ListingActionsModal` получает `isLoading` во время выполнения команд;
  - `PaymentMethodModal` получает `guard` для блокировки submit при `isCommandInProgress`;
  - `archive/promote/bump-free` дергают `adsApi.*` и показывают fallback (“В разработке” / “Ошибка”) через existing modal.
  - Tests:
    - `pnpm --dir satib exec jest screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx --runInBand` ✅
    - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 3)

- Phase 3 (post-mutation list reload + paidStatus plumbing):
  - `AdvertisementItemModel` расширен: `paidStatus?: string` (для источника `ActivePromotionsModal`).
  - `useAdvertisementMyAdsPagination`:
    - маппит `dto.paidStatus` в UI item;
    - добавлен `reload()` (nonce-trigger) для refetch первой страницы с текущими `status/search/sort`.
  - `Advertisement.connected.tsx`:
    - `useAdvertisementActions` получает `onDidMutateList: reload` и `resolvePaidStatusByAdId` (из текущего `items`).
  - `useAdvertisementActions`:
    - `ActivePromotionsModal` теперь использует `paidStatus` выбранного объявления (минимальный mapping v1; unknown/empty → “Не подключено”).
  - Tests:
    - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 4)

- Phase 4 (ActivePromotions unknown paidStatus + final test gate):
  - `useAdvertisementActions`:
    - если для выбранного объявления backend вернул `paidStatus`, который **не маппится** на известные UI-пакеты — открываем «В разработке» с указанием `paidStatus` (как reason/debug info);
    - `ActivePromotionsModal` остаётся доступной для известных/пустых значений.
  - Validation (target suite):
    - `pnpm --dir satib exec jest api/ads/adsApi.test.ts screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 5: prod list UX)

- `useAdvertisementMyAdsPagination`:
  - добавлены явные состояния `isListLoading/isFetchingMore/errorText/retry`;
  - load-more теперь добавляет элементы через `ScrollPaginatedFlatList` `appendItems()` (и хранит `loadedItems` для resolver’ов);
  - ошибки 401/прочие маппятся через `parseApiError` в user-friendly текст.
- UI:
  - добавлен `AdvertisementMyAdsListEmptyState` (loading/error/empty + retry);
  - “поиск по брендам” удалён: поиск теперь через `AppTextField` в `AdvertisementScreenFilterBar` (query → `search`).
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 6: list query tests)

- Tests:
  - добавлен `satib/screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination.test.tsx`:
    - проверка query params (`status/search/page/limit`);
    - appendItems на load-more;
    - 401 → user-friendly error text;
    - “С фото” как filter + autofill следующей страницы.
  - `pnpm --dir satib exec jest screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination.test.tsx --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 7: status filter)

- Status filtering:
  - `AdvertisementStatusesModal` уже выдаёт `id: all|active|moderation|archive` (и `unpublished` остаётся “В разработке”);
  - `useAdvertisementMyAdsPagination` маппит выбранный статус в `GET /ads/my` `status=ACTIVE|PENDING_MODERATION|ARCHIVED`;
  - тестом зафиксировано, что смена `selectedStatusId` меняет query params (см. `useAdvertisementMyAdsPagination.test.tsx`).

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 8: promote payment mapping)

- Promote method mapping:
  - `wallet` → `INTERNAL`, `click` → `CLICK`, `payme` → `PAYME`;
  - `paynet` больше **не маппится молча** в `INTERNAL` — вместо этого показываем «В разработке» (нет backend контракта в `PromoteAdMethodDto`).
- Tests:
  - `useAdvertisementActions.test.tsx` расширен: проверка mapping методов + блокировка paynet.
  - `pnpm --dir satib exec jest screens/advertisement-screen --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 9: status labels i18n)

- i18n:
  - лейблы `AdvertisementStatusesModal` теперь готовятся в `Advertisement.connected.tsx` через Lingui (`t`), а не хардкодятся в `useAdvertisementActions`.
- Validation:
  - `pnpm --dir satib exec jest screens/advertisement-screen --runInBand` ✅

## Build Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27 — Phase 10: wallet insufficient + status counts)

- PaymentMethodModal:
  - метод `wallet` становится disabled, если `walletAmount < payAmount` (и не выбирается, submit не уходит “в кошелёк”);
  - добавлено описание “Недостаточно средств”.
  - тест: `components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx` ✅
- Advertisement statuses counts:
  - счётчики в `AdvertisementStatusesModal` теперь считаются из `loadedItems` (вместо hardcoded).
  - тест: `screens/advertisement-screen/Advertisement.connected.test.tsx` ✅

## Reflect Update (2026-03-27, delete-account-hardening-2026-03-27)

- Созданы артефакты `/reflect`:
  - `memory-bank/reflection/reflection-delete-account-hardening-2026-03-27.md`
  - `memory-bank/decisions/adr-20260327-delete-account-hardening-ui-error-and-modal-tokens.md`
  - `memory-bank/creative/rnd-20260327-api-error-parsing-and-modal-cta-variants.md`
  - `memory-bank/reflection/cursor-update-proposal-delete-account-hardening-2026-03-27.md`
- `memory-bank/decisionLog.md` обновлён ссылками на артефакты.
- `memory-bank/activeContext.md` обновлён: следующий шаг `/archive`.

## Archive Update (2026-03-27, delete-account-hardening-2026-03-27)

- Архив создан: `memory-bank/archive/2026-03-27T1200-delete-account-hardening/`
- Добавлены snapshot-артефакты: README, reflection/ADR/R&D/proposal snapshots, tasks/progress snapshots.

## Reflect Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27)

- Созданы артефакты `/reflect`:
  - `memory-bank/reflection/reflection-my-ads-ads-service-full-actions-2026-03-27.md`
  - `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
  - `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md`
  - `memory-bank/reflection/cursor-update-proposal-my-ads-ads-service-full-actions-2026-03-27.md`
- `memory-bank/decisionLog.md` обновлен ссылками на новые артефакты.
- В `tasks.md` добавлены follow-up пункты из reflection (`status countdown refresh`, `promotion icon registry guard test`).

## Archive Update (2026-03-27, my-ads-ads-service-full-actions-2026-03-27)

- Архив создан: `memory-bank/archive/2026-03-27T1300-my-ads-ads-service-full-actions/`
- Добавлены snapshot-артефакты: README, snapshots RFC/ADR/R&D/reflection/cursor proposal, а также snapshots tasks/progress.
- Активная задача в `tasks.md` переведена в завершенные с ссылкой на архив; дальнейшие улучшения оставлены в `## Backlog`.

## Build Update (2026-03-27, home-backend-feed-integration-2026-03-27)

- Контекст `/build` восстановлен: `activeContext`, `tasks`, `progress`, RFC/ADR/R&D/creative документы.
- Добавлен RFC: `memory-bank/rfc/rfc-home-backend-feed-integration-2026-03-27.md`.
- Реализация выполнена:
  - `satib/api/ads/*`: добавлены `getAds`, `getRecommendedAds`, тип `AdsCursorPaginationResponseDto`.
  - `satib/api/categories/*`: добавлен categories client (`tree`, `category by id`).
  - `satib/screens/Home/hooks/useHomeBackendViewModel.ts`: backend orchestration + fallback на mock VM.
  - `satib/screens/Home/Home.connected.tsx`: переключен на `useHomeBackendViewModel`.
- Лимиты применены: `featured/recommendations` ограничены до `120`.
- Валидация:
  - `ReadLints` по измененным файлам — без ошибок.
  - `pnpm test -- screens/Home/Home.screen.test.tsx --runInBand` — passed.

## Build Update (2026-03-27, home-resilient-loading-block-states-2026-03-27)

- Контекст `/build` восстановлен: `activeContext`, `tasks`, `progress`, ADR/R&D/creative, добавлен RFC для нового task_id.
- Добавлен RFC: `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`.
- Реализация (Phase 1/2 + pagination baseline):
  - `satib/screens/Home/hooks/useHomeBackendViewModel.ts`: block-level state модель (`status.*`, `isInitialLoading`, `isAllEmpty`, `isFetching`), split initial/incremental, cursor load-more callbacks.
  - `satib/screens/Home/Home.connected.tsx`: проброс resilient-state props в view.
  - `satib/screens/Home/Home.screen.tsx`: initial fullscreen loader, refresh overlay, per-block loading/empty/error hide rules, global empty state, retry CTA, recommendations load-more button.
  - `satib/screens/Home/Home.screen.test.tsx`: обновлен рендер с новым props contract.
- Data-source cleanup:
  - runtime fallback через `HomeSectionListMockBuilder` удален из `useHomeBackendViewModel`.
- Валидация:
  - `ReadLints` по измененным Home-файлам — без ошибок.
  - `pnpm test -- screens/Home/Home.screen.test.tsx --runInBand` — passed.
- Осталось в рамках task_id: M6/M7 (mapping hardening), M9 (policy по `/ads/recommended` page-based), M10 (расширить test-matrix под partial/global empty/load-more).

## Build Update (2026-03-27, home-resilient-loading-block-states-2026-03-27, completion pass)

- Завершены оставшиеся пункты: M6, M7, M9, M10.
- `M6`/`M7`:
  - подтверждена backend-first runtime модель Home (без runtime fallback на `HomeSectionListMockBuilder`);
  - в `useHomeBackendViewModel` добавлен hardening маппинга (`safeText`, `resolveCategoryLabel`, устойчивые fallback values для category label/offer/subtitle).
- `M9`:
  - обновлен RFC `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md` с явной pagination policy:
    - `/ads` = cursor load-more feed;
    - `/ads/recommended` = curated capped list (cap 120), без отдельной page-based догрузки в текущем UX.
- `M10`:
  - расширен `satib/screens/Home/Home.screen.test.tsx`:
    - initial loader;
    - global empty;
    - refresh overlay;
    - partial success (featured hidden on empty);
    - load-more action visibility/callback.
- UX fix:
  - load-more CTA перенесен в `SectionList` footer, чтобы path догрузки был стабильно доступен при virtualized rendering.
- Валидация:
  - `ReadLints` по затронутым Home-файлам — без ошибок.
  - `pnpm test -- screens/Home/Home.screen.test.tsx --runInBand` — passed (6 tests).

## Build Update (2026-03-27, home-resilient-loading-block-states-2026-03-27, UI polish + Cosmos contracts)

- UI polish: Home категории (subcategories carousel)
  - сетка приведена к 2×2, ширина карточки рассчитывается от `pageWidth` (без больших пустых отступов);
  - убраны пустые плейсхолдеры на последней странице (без “лишней карточки”), одинарный ряд центрируется;
  - фон карточки категории детерминирован по `label` (электроника/услуги/транспорт/недвижимость) + fallback;
  - фоновые изображения сделаны полупрозрачными, чтобы цвет читался; border — “посочнее” в тон фону.
  - dots индикатор: windowing (показываем ограниченное окно точек + edge/ellipsis), чтобы прогресс читался на 50+ страницах.
- UI polish: Home featured cards
  - добавлен индикатор страниц (тот же dots компонент) для `HomeFeaturedHorizontal` с отдельным `testIdPrefix`.
- Data source split (по уточнению):
  - `featuredItems` ← `/serverApi/ads/recommended`
  - `recommendationsItems` ← `/serverApi/ads` (cursor feed) + load-more от `/ads`
- React Cosmos:
  - добавлен интерактивный fixture `HomeFeaturedHorizontal.RecommendedFromApiInteractive`:
    - маппинг payload `/ads/recommended` → `HomeSectionItem[]`
    - `onPressItem` сохраняет выбранный элемент в state и показывает “что нажали”.
- Валидация:
  - `ReadLints` по затронутым файлам — без ошибок.
  - таргетные тесты: `Home.screen.test.tsx`, `HomeSubcategoriesHorizontalGridCarousel.test.tsx`, `HomeFeaturedHorizontal.test.tsx` — passed.

## Debrief Update (2026-03-30, home-resilient-loading-block-states-2026-03-27, subcategories height animation + ref control)

- Subcategories block:
  - добавлен организм `HomeSubcategoriesAnimatedBlock` (анимационное изменение высоты: loading → 2 ряда, 1–2 элемента → 1 ряд, 3+ → 2 ряда, empty/error → схлопывание в 0);
  - вынесена логика в отдельный слой + добавлен `forwardRef` controller (`setVisibleCount/setScenario`) и connected wrapper.
- React Cosmos:
  - добавлен `SubcategoriesHeightDebug` (кнопки сценариев + autoplay) для проверки в рантайме.
- Dev deps:
  - TypeScript обновлён и выровнен под Expo peer: `typescript ~5.9.3` (lockfile обновлён).
- Validation:
  - таргетные тесты Home (`Home.screen.test.tsx`) — passed.
  - `pnpm -C satib type-check` падает на большом числе legacy TS-ошибок (вне текущего scope).

## Build Update (2026-03-30, home-loading-logger-2026-03-30)

- Добавлен dev-only UI logger:
  - `satib/core/logger/uiLog.ts` (`[ui]` prefix, поля редактируются через `Logger.redactFields` в `ConsoleLogger`).
- Home subcategories:
  - `home.subcategories.state`: transitions по `status`/`count`/`visibleCount` (без дублей);
  - `home.subcategories.action`: `tap_category`, `scroll_page`, `set_visible_count`.
- Loading/Error/Empty паттерн:
  - `HomeGlobalEmptyState` пишет `lee.screen.state` и `lee.screen.action: retry`.
  - `AdvertisementMyAdsListEmptyState` пишет `lee.screen.state` (loading/error/empty) и `lee.screen.action: retry`.
- RFC:
  - `memory-bank/rfc/rfc-home-loading-logger-2026-03-30.md`.
- Validation:
  - `pnpm -C satib test Home.screen.test.tsx` ✅
  - `pnpm -C satib test Advertisement.connected.test.tsx` ✅

- Canonical L/E/E component:
  - `satib/components/Molecules/Modal/ModalState.tsx` расширен dev-only логированием `lee.screen.state` и `lee.screen.action: retry` (через `uiLogInfo`), опционально через `logContext`.
  - Это даёт единый слой логирования для большинства modal-екранов/листов, использующих `ModalState`.

## Build Update (2026-03-30, Home RBS microtask)

- Home screen:
  - добавлен минимальный helper паттерна **Resilient Block Shell (RBS)** в `satib/screens/Home/Home.screen.tsx` и применён к `accordion` (loading → loader, error/empty → hidden);
  - исправлены зависимости `renderItem` (`useCallback`) чтобы убрать риск stale render при изменениях `status.*`/`vm.*`.
- Tests:
  - `pnpm -C satib test Home.screen.test.tsx --runInBand` ✅ (добавлены проверки accordion: loading/empty/error).

## Build Update (2026-03-30, BlockShell standardization)

- Добавлен общий компонент-оболочка для блоков:
  - `satib/components/Organisms/ResilientBlockShell/ResilientBlockShell.tsx` (policies для empty/error + loader height/minHeight).
- Home screen:
  - `accordion/featured/recommendations` переведены на `ResilientBlockShell` вместо локальных `if`.
- Validation:
  - `pnpm -C satib test Home.screen.test.tsx --runInBand` ✅

## Build Update (2026-03-30, Cosmos section fixtures for BlockShell)

- Cosmos: добавлены “секционные” fixtures для визуальной проверки `ResilientBlockShell + блок` без целого `HomeView`:
  - `satib/components/Organisms/HomeFeaturedHorizontal/HomeFeaturedHorizontal.section.fixture.tsx`
  - `satib/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.section.fixture.tsx`
  - `satib/components/Organisms/ResilientBlockShell/ResilientBlockShell.fixture.tsx` (policy coverage: hide/render + empty/error/loading/content)
- Validation:
  - `ReadLints` по новым fixture-файлам ✅
  - таргетные тесты: `Home.screen.test.tsx`, `ResilientBlockShell.test.tsx` ✅

## Debrief Update (2026-03-31, blocks-registry-simplification-2026-03-31)

- Упрощены `Home` и `RealEstateCategory`: удалён слой registry/build для blocks, статус-ключи унифицированы с `kind`, kinds/ids вынесены в конфиги, дедуплицированы `*BlockKind` типы между screen/renderers.
- Validation:
  - `pnpm -C satib test -- screens/Home screens/RealEstateCategory` ✅
- Docs:
  - Reflection: `memory-bank/reflection/reflection-blocks-registry-simplification-2026-03-31.md`
  - ADR: `memory-bank/decisions/adr-20260331-blocks-registry-simplification.md`
  - R&D: `memory-bank/creative/rnd-blocks-registry-vs-tuple-config-2026-03-31.md`
- Archive:
  - `memory-bank/archive/2026-03-31T2300-blocks-registry-simplification/`

## Debrief Update (2026-03-31, notifications-render-error)

- Fix: устранён iOS RN креш `Element type is invalid ... got: undefined` на экране `Notifications`.
  - Root cause: импорт `ConditionalWrapper` из `Home.screen.tsx` (не экспортировался) → в рантайме `undefined`.
  - Решение: заменено на общий `ScreenOverlayState`, убраны кросс‑импорты `Notifications ↔ Home`, добавлен `isInitialLoading` в `NotificationsViewProps`.
- Docs:
  - Reflection: `memory-bank/reflection/reflection-notifications-render-error-2026-03-31.md`
  - Archive: `memory-bank/archive/2026-03-31T2154-notifications-render-error/`

## Debrief Update (2026-03-31, satib-auth-hybrid-transport-2026-03-31)

- Auth transport:
  - добавлен режим `hybrid` (`bearer|cookie|hybrid`) в `satib/api/config.ts`;
  - `axiosClient`: `withCredentials` для cookie/hybrid, `401→refresh→retry once`, hybrid refresh fallback (bearer → cookie);
  - `authenticatedFetch`: `credentials: include` для cookie/hybrid + refresh через `/auth/refresh`.
- Auth API:
  - `authApi` сохраняет `Set-Cookie` не только в cookie, но и в hybrid.
- UX hardening:
  - `TokenManager.setTokens` переведён на best-effort persist (`Promise.allSettled`), чтобы side-effect SecureStore не ломал успешный логин.
- Tests:
  - таргетные unit-тесты: `authenticatedFetch.test.ts`, `TokenManager.test.ts` — passed.
- Docs:
  - Reflection: `memory-bank/reflection/reflection-satib-auth-hybrid-transport-2026-03-31.md`
  - ADR: `memory-bank/decisions/adr-20260331-auth-transport-hybrid.md`
  - R&D: `memory-bank/creative/rnd-satib-auth-transport-hybrid-2026-03-31.md`

## Reflect Update (2026-03-31, chats-prod-mock-server-2026-03-31)

- Docs:
  - Reflection: `memory-bank/reflection/reflection-chats-prod-mock-server-2026-03-31.md`
  - ADR: `memory-bank/decisions/adr-20260331-chats-prod-mock-server.md`
  - R&D: `memory-bank/creative/rnd-chats-prod-mock-server-2026-03-31.md`
- Next: `/archive` для immutable snapshot артефактов задачи.

## Archive Update (2026-04-03, chats-prod-mock-server-2026-03-31)

- Проверен pre-archive checklist: Reflection/ADR/R&D/RFC присутствуют и связаны с task_id.
- Подтверждены тесты перед архивацией:
  - `pnpm -C satib exec jest satib/screens/Chats/Chats.connected.test.tsx satib/screens/ChatDialog/ChatDialog.connected.test.tsx --runInBand` ✅
- Архивная папка и snapshot-артефакты зафиксированы:
  - `memory-bank/archive/2026-03-31T2359-chats-prod-mock-server/`
- `memory-bank/tasks.md` синхронизирован:
  - задача перенесена в `Previous tasks` с ссылкой на архив;
  - в `Backlog` добавлен follow-up `[discovered-by: archive]` по smoke-контрактным тестам mock-server v1.
- `memory-bank/activeContext.md` сброшен в состояние готовности к следующей задаче.

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M3 decomposition)

- Home VM refactor: `useHomeBackendViewModel` декомпозирован на подхуки:
  - `satib/screens/Home/hooks/useHomeRuntimeSettings.ts` (market/locale + version defaults)
  - `satib/screens/Home/hooks/useHomeCategoriesData.ts` (categories tree + details)
  - `satib/screens/Home/hooks/useHomeAdsData.ts` (featured + ads feed + loadMore)
- Контракт агрегатора сохранён: `HomeBackendViewModelResult` (vm/status/retry/loadMore).
- Validation (targeted tests):
  - `pnpm -C satib test -- Home.connected.test.tsx HomeSubcategories.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M3.1 retry/refetch policy)

- Retry/refetch policy: добавлены guards против параллельных refetch для Home data hooks:
  - `satib/screens/Home/hooks/useHomeAdsData.ts` (не рефетчим, если уже `isFetching`/`isFetchingNextPage`)
  - `satib/screens/Home/hooks/useHomeCategoriesData.ts` (не рефетчим, если уже `isFetching`)
- Validation (targeted tests):
  - `pnpm -C satib test -- Home.connected.test.tsx HomeSubcategories.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M5 search CTA navigation)

- Home search CTA: `home-search-menu` теперь пытается перейти на выделенный route `Search` (если он зарегистрирован в стеке), иначе делает fallback на `APP_ROUTER.CategoryFilters`.
  - Код: `satib/screens/Home/Home.connected.tsx`
- Tests:
  - `satib/screens/Home/Home.connected.test.tsx` — добавлены кейсы: fallback на `CategoryFilters` и переход на `Search` при наличии route. ✅
  - `pnpm -C satib test -- Home.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M6 unread-count invalidate + no-loop)

- Unread-count query:
  - добавлен `staleTime: 30_000` в `useNotificationUnreadCountQuery` для снижения лишних refetch.
- EventBus invalidate:
  - `Home.connected` теперь делает `invalidateQueries(notificationUnreadCountQueryKey())` только если query не в `fetchStatus: 'fetching'` (guard от лишних invalidate / refetch-loop).
- Tests:
  - `satib/screens/Home/Home.connected.test.tsx` — добавлены кейсы на invalidate + guard. ✅
  - `pnpm -C satib test -- Home.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M7 mock-first removal)

- Home использует backend VM как primary путь (`Home.connected` → `useHomeBackendViewModel`), явного mock-first / скрытого fallback на mock не обнаружено.

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M8 Home integration tests matrix)

- Добавлены интеграционные тесты для backend VM + расширены UI-level тесты:
  - `satib/screens/Home/hooks/useHomeBackendViewModel.integration.test.tsx`:
    - happy-path (ads+categories)
    - settings switch: locale change (`ru` → `en`) влияет на запросы (locale участвует в query key/params)
  - `satib/screens/Home/Home.screen.test.tsx`:
    - retry с глобального empty-state (`home-empty-retry-button` → `onRetryAll`)
    - partial failure: featured error не ломает остальные блоки
- Validation:
  - `pnpm -C satib test -- Home.screen.test.tsx useHomeBackendViewModel.integration.test.tsx Home.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M9 verify)

- Targeted verification:
  - `pnpm -C satib test -- Home.connected.test.tsx Home.screen.test.tsx useHomeBackendViewModel.integration.test.tsx HomeSubcategories.connected.test.tsx` ✅

## Build Update (2026-04-03, home-requests-integration-2026-04-03 — M1/M2/M2.1 closeout)

- Docs (M1): RFC обновлён — зафиксированы источники truth для `market/locale/version` и подтверждён in-scope API inventory.
- Runtime settings (M2):
  - `market` из `MarketContext` участвует в query params/keys и покрыт тестом.
  - `locale` из Lingui `i18n.locale` участвует в query params/keys и покрыт тестом.
- API version (M2.1):
  - `version=24` вынесен в `satib/api/config.ts` (`SATIB_API_VERSION_TREE`, `SATIB_API_VERSION_BY_ID`), Home больше не хардкодит.
- Tests:
  - `pnpm -C satib test -- useHomeBackendViewModel.integration.test.tsx` ✅

## Build Update (2026-04-03, notifications-global-state-push-ux-2026-04-03 — Phase A)

- Мост Expo → тот же `EventBus`: `AppWrapper` передаёт `eventBus` в `PushNotificationsRuntime`; foreground `onNotificationReceived` → `normalizeExpoPushToPushReceivedMeta` → `emit('push:received', meta)` (при `isSignedIn`, как и регистрация токена).
- Нормализатор: в allowlist добавлен **`messageId`** (совместимость с `PushRouter` для chat-пушей).
- Тесты: `expoPushNormalize.test.ts`, расширен `PushRouter.test.ts` (`search_update`), smoke `AppCoreProvider.reactors.test.tsx` (`push:received` notification → `notifications:invalidate`).
- Validation: `pnpm exec jest core/notifications/expoPushNormalize.test.ts core/push/PushRouter.test.ts core/react/AppCoreProvider.reactors.test.tsx` (satib) ✅

## Build Update (2026-04-03, notifications-global-state-push-ux-2026-04-03 — Phase B1)

- **MMKV staging:** `satib/core/notifications/pushNotificationStaging.ts` — очередь продуктовых пушей (`type === 'notification'`), дедуп по id, лимит 50; гость — только id/время без title/body (EC-01); очистка при **logout** (EC-10).
- **Мост:** `PushNotificationsRuntime` — слушатель доставки **всегда** (не только signed-in); запись в staging; `push:received` в шину — по-прежнему только при `isSignedIn`; регистрация токена — отдельный effect при signed-in.
- **Inbox:** `Notifications.connected` — `useFocusEffect` → `clearPushStagingStore` (TC-B3).
- **Тесты:** `pushNotificationStaging.test.ts`, мок `useFocusEffect` + кейс TC-B3 в `Notifications.connected.test.tsx`.
- **Импорт:** экран тянет `clearPushStagingStore` из `pushNotificationStaging.ts` напрямую (избежать side-effect барабана `index` → `PushNotificationsRuntime` в Jest).
- **Отложено в B3:** `POST .../read` при навигации с **Home**-модалки (см. tasks B1 пометку).

## Build Update (2026-04-06, listing-wizard-characteristics-2026-04-06 — LW-CHR A–D)

- Реализован шаг 2 визарда **«Характеристики»** на основе динамической схемы категории:
  - API: `categoriesApi.getCategorySchema({ id, lang })` + endpoint `GET /categories/:id/schema`.
  - Модель: `draft.characteristics` расширен до `string | string[] | boolean`; `DRAFT_SET_CHARACTERISTIC` принимает union.
  - Domain: `isListingWizardStep2Valid({ schema, characteristics })` + Jest.
  - UI: новый компонент `ListingWizardStep2/` (FlatList строк + модалки `SearchableListModal` single/multi и bottom-sheet ввод через `AppTextField`), подключён в `useCreateListingWizardConnector` как `stepSlots[2]`.
  - Guards: primary CTA и swipe guard блокируют переход на шаг 3 при невалидных required характеристиках; для loading/error — отдельные тосты.
- i18n: `lingui extract` + `compile` (satib) после добавления новых строк шага 2.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern='CreateListing|listing-wizard'` ✅ (есть известный `VirtualizedList act(...)` warning в integration, но тесты зелёные)

## Build Update (2026-04-06, listing-wizard-media-step-2026-04-06 — verification rerun)

- Context: RFC `memory-bank/rfc/rfc-listing-wizard-media-step-2026-04-06.md` помечен **done**, реализация шага 3 (фото/видео) уже влита в код (draft: `videoUris[]`, `mediaMetaByUri`, UI + guards).
- Validation:
  - `pnpm -C satib run type-check` ✅
  - `pnpm -C satib exec jest --testPathPattern='CreateListing|ListingWizardStep3|useMediaPicker|listingWizardStep3Validation|listingWizardReducer'` ✅
  - Примечание: в тест-логе есть `outdated JSX transform` warning от зависимости и `VirtualizedList act(...)` warning в integration (известная проблема), но тесты зелёные.

## Build Update (2026-04-06, listing-wizard-description-step-2026-04-06 — Step 4 “Описание”)

- Реализован шаг 4 визарда **«Описание»**:
  - Domain: `isListingWizardStep4Valid(description)` (trim >= 40) + константы `LISTING_WIZARD_DESCRIPTION_MIN_LEN/MAX_LEN`.
  - UI: `ListingWizardStep4/` (multiline input + helper + `x/9000`).
  - Guards: CTA disabled на шаге 4 + toast/scroll-guard при попытке перейти дальше с невалидным текстом.
- Validation:
  - `pnpm -C satib exec jest --testPathPattern 'listingWizardStep4Validation|ListingWizardStep4'` ✅

## Archive Debrief (2026-04-06, listing-wizard-description-step-2026-04-06)

- Архив создан: `memory-bank/archive/2026-04-06T1559-listing-wizard-description-step-2026-04-06/README.md`

## Reflect Debrief (2026-04-06, listing-wizard-media-step-2026-04-06)

- Оформлены артефакты закрытия: reflection + ADR + R&D.
- Зафиксированы follow-up темы: max size видео, нормализация `ph://`/`content://` на submit, thumbnails/дедуп.

## Archive Debrief (2026-04-06, listing-wizard-media-step-2026-04-06)

- Архив создан: `memory-bank/archive/2026-04-06T2359-listing-wizard-media-step-2026-04-06/README.md`

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — Phase A/A2 старт)

- Вынесены runtime settings из `screens/Home/**` в общий слой:
  - добавлен `satib/hooks/useSatibRuntimeSettings.ts`;
  - `satib/screens/Home/data/useHomeRuntimeSettings.ts` оставлен как shim re-export;
  - `CreateListing` и `CategoryFilters` больше не импортируют `screens/Home/**`; тестовые моки обновлены.
- Навигация визарда переведена на nested stack:
  - добавлен `satib/screens/CreateListing/flow/CreateListingFlowStack.tsx`;
  - `AppNavigator` теперь открывает `CreateListingFlowStack` вместо `CreateListingConnected`.
- Добавлен flow-level provider для publish-state:
  - `satib/screens/CreateListing/flow/CreateListingFlowProvider.tsx` (draft + publish state).
- Refactor: вынесены React Query части в data hooks:
  - `satib/screens/CreateListing/data/useListingWizardCategoriesTree.ts`
  - `satib/screens/CreateListing/data/useListingWizardCategorySchema.ts`
- Types boundary (A3):
  - тип `ListingWizardStepCtaVm` вынесен из `hooks/` в `satib/screens/CreateListing/CreateListingCta.types.ts`;
  - `CreateListing.types.ts` больше не импортирует типы из `hooks/`.
- Inline styles cleanup (A5):
  - Step0: `inputRowStyle/inputStyle` вынесены из JSX в `ListingWizardStep0.styles.ts` (`titleInputRow`, `titleInput`).
- Унификация “modal picker kit” (минимальный шаг):
  - добавлен shared styles модуль `satib/components/Modal/_shared/createSearchableModalStyles.ts`;
  - `CategoryTreeSearchModal` и `SearchableListModal` используют единый набор styles (shell унифицирован).
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing'` ✅
  - `pnpm -C satib exec jest --testPathPattern 'SearchableListModal|CategoryTreeSearchModal'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-N4)

- Типизация flow-навигации вынесена в отдельный модуль:
  - добавлен `satib/screens/CreateListing/flow/CreateListingFlowParamList.ts` (small options: `mode`/`initialStep` только на входе Step0);
  - `CreateListingFlowStack.tsx` теперь использует общий `CreateListingFlowParamList`, draft по-прежнему не передаётся через params.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-N3)

- Введён единый domain-guard переходов визарда:
  - `satib/features/listing-wizard/domain/listingWizardGoToStep.ts` → `listingWizardCanGoToStep({ fromIndex, toIndex, draft, deps... })`;
  - коннектор (`useCreateListingWizardConnector`) использует guard для primary CTA и для “jump-to-step” (не даём прыгнуть дальше первого невалидного шага).
- Tests:
  - `features/listing-wizard/domain/listingWizardGoToStep.test.ts` ✅
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing|listingWizardGoToStep'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-A4)

- Убрана “JSX-композиция шагов” из коннектора:
  - `useCreateListingWizardConnector` теперь возвращает `stepProps` (VM/handlers для шагов), без сборки `ReactNode` слотов.
  - Рендер шагов перенесён в presentation слой:
    - pager: `CreateListing.screen.tsx` (switch по индексу);
    - stack: `flow/CreateListingFlowStack.tsx` (switch по `stepIndex`).
  - Удалены утилиты для `stepSlots` (`presentation/createListingWizardStepSlots.tsx`, `utils/emptyListingWizardStepSlots.ts`) и обновлены экспорты/тесты.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-B2)

- Медиа-оркестрация шага 3 вынесена в единый хук:
  - добавлен `satib/screens/CreateListing/hooks/useListingWizardMedia.ts` (add/remove/reorder);
  - коннектор теперь использует `mediaVm`, Step3 получает компактный контракт.
- Подготовлен контракт нормализованной модели:
  - добавлен тип `LocalMediaItem` (`satib/features/listing-wizard/model/localMediaItem.ts`) как основа для publish/upload пайплайна.
  - Полная миграция draft с `uri[]` на `id` добавлена в Backlog (high) как follow-up, чтобы реально отвязать publish от raw uri.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-C1 (partial))

- Добавлен чистый data-service `uploadMediaBatch()`:
  - `satib/screens/CreateListing/data/uploadMediaBatch.ts` — concurrency limit, собирает `uploadedById`/`failedById`;
  - `uploadMediaBatch.test.ts` — покрыт сценарий “partial fail → retry only failed → success”.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'uploadMediaBatch|CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-C2 (partial))

- Добавлен каркас publish-flow (upload → позже create listing):
  - `satib/screens/CreateListing/hooks/usePublishListing.ts`:
    - lock от двойного сабмита;
    - retry только failed (`retryFailed`);
    - результаты upload хранятся в publish-context (`uploadedById`, `failedById`).
  - `CreateListingFlowProvider` расширен (upload results) и добавлен safe-hook `useOptionalCreateListingPublish`, чтобы legacy `CreateListingConnected` не падал.
  - `useCreateListingWizardConnector`: на шаге 6 primary CTA вызывает `publishVm.publish()` вместо прямого тоста.
- Tests:
  - `usePublishListing.test.tsx` (partial fail → retry → success) ✅
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing|uploadMediaBatch|CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-C3 (partial))

- Submit pipeline защищён от `ph://` / `content://`:
  - добавлен `normalizeUploadUri()` (detector) в `satib/screens/CreateListing/data/normalizeUploadUri.ts`;
  - `usePublishListing` теперь помечает такие items как failed (`unsupported_uri_scheme`) и показывает понятную деградацию вместо “молчаливого” падения.
  - добавлен тест в `usePublishListing.test.tsx`.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing|CreateListing'` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-N5)

- CreateListing flow stack сделан “тонким”:
  - удалена универсальная параметризованная StepScreen-обёртка;
  - добавлен flow-level VM provider (wiring/коннектор один раз на flow) + `CreateListingStepShell`;
  - шаги в stack зарегистрированы как реальные компоненты `CreateListingStep0…6Screen` без `stepIndex` параметризации.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'CreateListingFlowStack'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-C3 (content:// normalization))

- Добавлен best-effort шаг нормализации URI перед upload:
  - `ensureUploadableFileUri()` копирует `content://` в `file://` (cache) через `expo-file-system/legacy`;
  - `usePublishListing` использует результат перед построением upload plan, чтобы не блокировать publish на Android content URIs.
- Tests / Validation:
  - `ensureUploadableFileUri.test.ts` ✅
  - `usePublishListing.test.tsx` обновлён под новые причины fail (`copy_failed`) ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LW-CL-C3 (ph:// export via assetId))

- Добита нормализация iOS Photos `ph://`:
  - `ListingWizardMediaMeta` расширен полем `assetId?` (из `expo-image-picker` assets);
  - `ensureUploadableFileUriWithMeta()` экспортирует `ph://` в `file://` через `expo-media-library.getAssetInfoAsync(assetId)` (берём `localUri`).
- Tests / Validation:
  - `ensureUploadableFileUri.test.ts` (ph:// + assetId) ✅
  - `pnpm -C satib exec jest --testPathPattern 'ensureUploadableFileUri|usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — cleanup temp file copies)

- В `usePublishListing` добавлен best-effort cleanup для временных `file://` копий, созданных при `content:// → file://` нормализации:
  - после batch upload (и в ранних return-ветках) удаляем созданные temp-файлы через `expo-file-system/legacy.deleteAsync(..., { idempotent: true })`.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing|ensureUploadableFileUri'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — ph:// export permission hardening)

- `ensureUploadableFileUriWithMeta()` теперь делает явный permission-check для `expo-media-library` перед `getAssetInfoAsync(assetId)`.
- Tests / Validation:
  - `ensureUploadableFileUri.test.ts` (denied permission) ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — nested stack navigation context fix)

- Исправлен runtime warning React Navigation: `NAVIGATE CreateListingStep1 was not handled by any navigator`.
  - Причина: flow-level VM provider был обёрнут вокруг `Stack.Navigator`, поэтому `useNavigation()` внутри него брал родительский навигатор.
  - Fix: перенёс sync переходов в `CreateListingStepShell` (внутри `Stack.Screen`), а в provider оставил только parent `goBack`.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'CreateListingFlowStack'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — expo-media-library permission strings)

- После добавления `expo-media-library` обновлён `satib/app.json` plugins:
  - добавлен plugin `expo-media-library` + `photosPermission` (чтобы iOS permission prompt был корректным для publish/exports).
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — LocalMediaItem.id: kind:assetId (shim))

- В publish pipeline уменьшили зависимость от raw `uri` как идентификатора:
  - `draftToLocalMediaItems()` теперь формирует `LocalMediaItem.id` как `${kind}:${assetId ?? uri}` (коллизия-безопасно + assetId-first).
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — extract LocalMediaItem.id helper)

- Вынесли правило генерации `LocalMediaItem.id` в общий helper:
  - `features/listing-wizard/model/localMediaItem.ts`: `makeLocalMediaItemId({ kind, localUri, assetId? })`
  - `usePublishListing`: использует helper вместо ручного шаблона.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing|CreateListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — unit tests for makeLocalMediaItemId)

- Добавлены unit-тесты для правила `LocalMediaItem.id`:
  - `features/listing-wizard/model/localMediaItem.test.ts` (kind-prefix + assetId-first).
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'localMediaItem\\.test'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — expose LocalMediaItem helpers via feature public API)

- Убрали deep-import из `CreateListing` во внутренности фичи `listing-wizard`:
  - `features/listing-wizard/index.ts` теперь экспортирует `makeLocalMediaItemId`, `LocalMediaItem`, `LocalMediaItemId`.
  - `usePublishListing` импортирует всё через `@/features/listing-wizard`.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'usePublishListing|CreateListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — move draft→LocalMedia mapping into feature model)

- Перенесли маппинг draft медиа (`photoUris/videoUris/mediaMetaByUri`) → `LocalMediaItem[]` в модель фичи:
  - `features/listing-wizard/model/localMediaItem.ts`: `draftMediaToLocalMediaItems()`
  - экспорт через `features/listing-wizard/index.ts`
  - `usePublishListing` больше не содержит локальный `draftToLocalMediaItems()`.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'localMediaItem\\.test|usePublishListing|CreateListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — type publish state maps by LocalMediaItemId)

- Усилили типизацию publish-state:
  - `CreateListingFlowProvider`: `uploadedById` / `failedById` теперь `Record<LocalMediaItemId, ...>` вместо `Record<string, ...>`.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing|usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-06, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — type ensureFailedById by LocalMediaItemId)

- `usePublishListing`: `ensureFailedById` теперь `Record<LocalMediaItemId, string>` (в publish и retryFailed), чтобы ключи ошибок были строго id-ориентированными.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'CreateListing|usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Build Update (2026-04-07, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — createListing payload builder (pure) + tests)

- Добавлен pure builder для сборки payload `createListing` из draft и uploaded refs:
  - `satib/screens/CreateListing/domain/buildCreateListingPayload.ts`
    - вход: `ListingWizardDraft` (id-based `photoIds/videoIds/mediaById`) + `uploadedById: Record<LocalMediaItemId, { serverId; kind }>`
    - выход: `CreateListingPayload` (JSON-safe, без localUri) или `{ ok:false, reason:'missing_uploaded_refs' }`
    - media: сохраняем порядок по `photoIds/videoIds`; cover = первое фото.
- Тесты:
  - `satib/screens/CreateListing/domain/buildCreateListingPayload.test.ts` (order+cover, missing refs, price parse)
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'buildCreateListingPayload|CreateListing|usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## RFC Sync (2026-04-07): listing-wizard-create-listing-structure-batch-upload-2026-04-06 — publish/createAd contract alignment

- Обновлён каноничный контракт публикации в RFC:
  - `POST /serverApi/ads` (`createAdDto`) + `POST /serverApi/ads/resolve` (по lat/lng) как источник `region_code`/`region_name_*`
  - `CreateListingPayload`/`buildCreateListingPayload()` закреплены как **внутренний DTO** (draft+upload), а не API контракт
  - open questions: привязка медиа к объявлению (в swagger create медиа нет), источник `city_name`
- `memory-bank/tasks.md`: Phase D расширена микротасками **LW-CL-D1.5–D1.8** (resolve/createAd/region mapping/builder) и обновлён **LW-CL-D1.4** под реальный submit.

## Build Update (2026-04-07, listing-wizard-price-contacts-step-2026-04-07 — Step5 “Цена и контакты” + validation + wiring)

- UI:
  - Добавлен колоцированный компонент шага 5: `satib/screens/CreateListing/components/PriceContactsWizard/*` (tabs Цена/Бесплатно/Обмен, сумма, “Договорная”, телефон).
  - Добавлены wrapper-экраны: `satib/screens/CreateListing/steps/WizardStep5/*`, `satib/screens/CreateListing/steps/WizardStep6/*` (step6 placeholder).
  - Починен stack wiring: `CreateListingFlowStack` теперь подключает `WizardStep5Connected`/`WizardStep6Connected`.
- Domain / guards / CTA:
  - Добавлен валидатор `isListingWizardStep5Valid` + unit tests; `listingWizardCanGoToStep` блокирует переход на step6 при invalid step5.
  - `useCreateListingWizardConnector` вычисляет `isStep5Valid` и прокидывает в `useListingWizardStepCtaVm` (disabled “Далее” на step5).
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'PriceContactsWizard|isListingWizardStep5Valid|listingWizardCanGoToStep|CreateListing'` ✅
  - `pnpm -C satib exec jest --testPathPattern 'screens/CreateListing'` ✅

## Build Update (2026-04-07, listing-wizard-contacts-step-2026-04-07 — Step6 “Контакты” + Step7 “Превью” + guards)

- Model:
  - `ListingWizardDraft` расширен: `contacts` (type/name/email/phone country+digits).
  - Добавлены actions/reducer кейсы для `contacts.*`.
- Domain:
  - Добавлен валидатор `isListingWizardStep6Valid` + unit tests.
  - `listingWizardCanGoToStep` обновлён: gate на Step7 при `step6_invalid`.
- UI/Flow:
  - Step6 теперь экран “Контакты”: сегменты private/business + `AppTextField` (name/email) + `PhoneField` (country+digits).
  - Добавлен Step7 placeholder “Превью”; CTA publish перенесён на Step7; disabled “Далее” на Step6 при invalid.
- Tests / Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅
  - `pnpm -C satib exec jest --testPathPattern 'isListingWizardStep6Valid|CreateListing\\.integration'` ✅

## Build Update (2026-04-07, listing-wizard-create-listing-structure-batch-upload-2026-04-06 — Phase D1.5–D1.8 + D1.4 wiring)

- Draft location расширен: `ListingWizardLocation.cityName/regionName` (для `createAdDto.location.city_name` и UI), заполнение на Step1:
  - `useListingWizardStep1`: при выборе подсказки пробуем `secondaryText → cityName`;
  - при reverse-geocode через `expo-location` сохраняем `cityName/regionName` вместе с `addressLabel`.
- Ads API (swagger submit):
  - `adsApi.resolveLocation({ latitude, longitude })` → `POST /ads/resolve`
  - `adsApi.createAd(payload: CreateAdDto)` → `POST /ads`
  - добавлены типы: `CreateAdDto`, `LocationInputDto`, `ResolveLocationResponseDto` + `AdsRegionDto`/`AdsMarketDto`.
- Domain:
  - добавлен pure builder `buildCreateAdDtoFromDraft({ draft, settings, resolvedLocation })` + маппинг `regionCodeToRegionEnum`.
- Publish wiring:
  - `usePublishListing`: после `uploadMediaBatch` вызывает `resolve → buildCreateAdDtoFromDraft → createAd`; при fail не теряет upload результаты.
- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern 'adsApi|buildCreateAdDtoFromDraft|usePublishListing'` ✅
  - `pnpm -C satib exec tsc --noEmit` ✅

## Archive (2026-04-07): listing-wizard-price-contacts-step-2026-04-07

- Archive: `memory-bank/archive/2026-04-07T1200-listing-wizard-price-contacts-step-2026-04-07/README.md`

## Build Update (2026-04-09, menu-stack-navigation-2026-04-09 — MenuStack wiring + placeholder + categories drill-down)

- Tests / Validation:
  - `pnpm -C satib exec jest --testPathPattern "MenuHome|Placeholder|MenuCategory|MenuSubcategory|navigateToMenuHome|useHomeHeaderActions"` ✅
  - `pnpm -C satib exec tsc --noEmit` ❌ (repo-wide errors outside MenuStack scope; tracked in Backlog as “Satib: починить repo-wide tsc --noEmit”)

- `tsc --noEmit` failures (snapshot):
  - `api/ads/adsApi.test.ts`: `LocationInputDto` now требует `region_code`, `countryCode`
  - `screens/ChatDialog/__tests__/ChatDialog.connected.test.tsx`: missing `@tanstack/query-core` types + implicit any
  - `screens/Chats/__tests__/chatListVmMapper.test.ts`: `null` → `string` mismatch
  - `screens/CreateListing/__fixtures__/CatalogSelectWizardView.step.fixture.tsx`: missing exports/types
  - `screens/CreateListing/__tests__/CreateListing.screen.test.tsx`: `MediaDocumentsWizardCopy` missing fields
  - `screens/CreateListing/hooks/*`: unused imports/vars
  - `screens/Details/*`: params mismatch + readonly array mutability mismatch
  - `screens/HomeSubcategories/domain/homeAdsMapper.ts`: `priceKind` typing mismatch

## Build Update (2026-04-09, my-ads-price-display-2026-04-09 — My Ads priceText by price kind)

- Mobile:
  - `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.ts`:
    - `priceText` теперь учитывает `isFree/isExchange/isNegotiable` (лейблы **Бесплатно/Обмен/Договорная**).
    - fixed-цена форматируется через `formatListingPriceText` с учётом `dto.currency` (fallback `сум`).
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi"` ✅

## Build Update (2026-04-09, details-price-fallback-2026-04-09 — Details priceText render resilience)

- Mobile:
  - `satib/screens/Details/utils/toDetailsViewModel.ts`:
    - нормализуем `priceText` через `formatListingPriceText` на уровне VM (защита от сырого значения/пробелов).
    - в `emptyDetailsFallback` теперь `priceText = '—'`, чтобы цена не “пропадала” при фоллбэке/ошибке загрузки.
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "screens/Details"` ✅

## Build Update (2026-04-09, satib-price-formatting-unification-2026-04-09 — compact fixed-price formatting)

- Mobile:
  - `satib/utils/formatPrice.ts`: используется deterministic `formatPriceCompactAmount` / `formatListingPriceCompactText` для `тыс/млн/млрд` (`1,2 млн сум`), без reliance на `Intl` compact-notation.
  - Home:
    - `satib/screens/Home/domain/homeAdsMapper.ts` → fixed-цена теперь `formatPriceCompactAmount(ad.price)`
    - `satib/components/Molecules/HomeOfferCard/HomeOfferCardGrid.tsx` → fixed-цена больше не проходит через `formatPriceDisplay` (убрана `.00` семантика); строка строится как `<compact> <currencyCode>`.
  - My Ads:
    - `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.ts` → fixed-цена `formatListingPriceCompactText(dto.price, dto.currency)`; fallback `'сум'` убран.
  - HomeSubcategories:
    - `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts` → fixed-цена `formatPriceCompactAmount(ad.price)`
  - Favorites:
    - `satib/screens/Favorites/Favorites.connected.tsx` → numeric fallback цены теперь `formatListingPriceCompactText(price, currency)` (без `Intl.NumberFormat`).
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "formatPrice|HomeOfferCardGrid|advertisementMyAdsMapping\\.backendToUi"` ✅
  - `pnpm -C satib test --testPathPattern "HomeSubcategories.*Home\\.screen|homeAdsMapper"` ✅

## Build Update (2026-04-09, satib-price-formatting-unification-2026-04-09 — RFC baseline)

- Docs:
  - Added RFC: `memory-bank/rfc/rfc-satib-price-formatting-unification-2026-04-09.md`
  - R&D SoT: `memory-bank/creative/rnd-my-ads-price-formatting-2026-04-09.md`

## Build Update (2026-04-09, satib-price-formatting-unification-2026-04-09 — PF-M1: deterministic compact price formatter)

- Mobile:
  - `satib/utils/formatPrice.ts`: добавлены `formatPriceCompactAmount` + `formatListingPriceCompactText` (без `Intl` compact-notation).
  - `satib/utils/formatPrice.test.ts`: добавлены unit-тесты по диапазонам/округлению/запятой.
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "formatPrice"` ✅

## Build Update (2026-04-09, home-subcategories-ads-display-2026-04-09 — `search/ads` for scoped feed)

- Mobile:
  - `satib/api/ads/adsEndpoints.ts`: `getSearchAdsPath()` → `/search/ads`
  - `satib/api/ads/adsApi.ts`: `adsApi.searchAds()` (public client) + логи `ads.search.*`
  - `satib/screens/HomeSubcategories/data/useHomeAdsData.ts`: infinite feed использует `adsApi.searchAds()` (scoped по `categoryId`)
- Tests / Validation:
  - `pnpm --dir satib test -- adsApi.test.ts HomeSubcategories` ✅

## Build Update (2026-04-09, home-subcategories-ads-display-2026-04-09 — re-verify)

- Tests / Validation:
  - повторный прогон `pnpm --dir satib test -- adsApi.test.ts HomeSubcategories` ✅

## Build Update (2026-04-09, add-to-favorites-2026-04-09 — hybrid favorite toggle baseline)

- Docs:
  - Added RFC: `memory-bank/rfc/rfc-add-to-favorites-2026-04-09.md`
- Mobile:
  - Details favorites теперь поддерживают **local-first** через `Famous` + best-effort `favoritesApi`:
    - `satib/screens/Details/hooks/useHybridFavorite.ts` (new)
    - `satib/screens/Details/hooks/useDetailsScreenData.ts` → использует `useHybridFavorite`
    - `satib/screens/Details/hooks/useOptimisticFavorite.ts` → поправлен приоритет `local || server` + trim itemId
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "useHybridFavorite|useOptimisticFavorite\\.hybrid|useDetailsScreenData\\.resolvedAddress"` ✅

## Build Update (2026-04-09, ads-missing-price-and-flags-2026-04-09 — My Ads missing price fallback)

- Mobile:
  - `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.ts`:
    - если нет `price` и нет `isFree/isExchange/isNegotiable` → `priceText='Цена не указана'` (вместо `—`).
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi"` ✅
- Docs:
  - Added RFC: `memory-bank/rfc/rfc-ads-missing-price-and-flags-2026-04-09.md`
  - R&D: `memory-bank/creative/rnd-ads-missing-price-and-flags-2026-04-09.md`

## Build Update (2026-04-09, add-to-favorites-2026-04-09 — hybrid local-first favorite toggle)

- Docs:
  - RFC: `memory-bank/rfc/rfc-add-to-favorites-2026-04-09.md`
- Mobile:
  - `satib/screens/Details/hooks/useHybridFavorite.ts`: local-first toggle через `Famous` (DataStore + MMKV) + best-effort server sync через `favoritesApi.add/remove` без rollback локального состояния.
- Tests / Validation:
  - `pnpm --dir satib test --runTestsByPath screens/Details/hooks/__tests__/useHybridFavorite.test.tsx` ✅

## Build Update (2026-04-09, add-to-favorites-2026-04-09 — re-verify after follow-up changes)

- Tests / Validation:
  - `pnpm --dir satib test --runTestsByPath core/react/contexts/FamousContext.test.tsx` ✅
  - `pnpm --dir satib test --testPathPattern "Details\\.screen|useOptimisticFavorite|Favorite"` ✅

## Build Update (2026-04-09, ads-missing-price-and-flags-2026-04-09 — Favorites hide missing price)

- Mobile:
  - `satib/screens/Favorites/Favorites.connected.tsx`: numeric fallback цены при отсутствии `price` теперь `''` (вместо `—`) — чтобы карточка не показывала мусорный символ.
  - `satib/screens/Favorites/components/FavoriteCard.tsx`: строка цены не рендерится, если `priceText` пустой.
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "FavoriteCard\\.test|WrapperFlatList|formatPrice"` ✅

## Build Update (2026-04-09, misc — targeted re-verify + docs sync)

- Docs:
  - `memory-bank/activeContext.md`: пункты `my-ads-price-display-2026-04-09` и `add-to-favorites-2026-04-09` отмечены как **BUILT** (вместо VAN); следующий шаг — `/reflect` (и `/archive` при необходимости).
- Tests / Validation:
  - `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi|useHybridFavorite|FavoriteCard"` ✅

## Build Update (2026-04-09, build testify — listing price resolver utils)

- Tests:
  - Added: `satib/utils/listingPrice.test.ts` — unit coverage for `resolveListingPriceKindFromFlags` and `resolveListingPriceHintFromListDto` (free/exchange/negotiable priority, fixed formatting callback, unknown/missing fallback).
- Validation:
  - `pnpm -C satib test --testPathPattern "listingPrice\\.test"` ✅

## Reflect Update (2026-04-09, ads-missing-price-and-flags-2026-04-09)

- Reflection:
  - `memory-bank/reflection/reflection-ads-missing-price-and-flags-2026-04-09.md`
- ADR:
  - `memory-bank/decisions/adr-20260409-details-pricehint-bridge.md`

## Archive (2026-04-09): ads-missing-price-and-flags-2026-04-09

- Archive: `memory-bank/archive/2026-04-09T2045-ads-missing-price-and-flags-2026-04-09/README.md`

## Reflect Update (2026-04-09, home-subcategories-ads-display-2026-04-09)

- Reflection:
  - `memory-bank/reflection/reflection-home-subcategories-ads-display-2026-04-09.md`

## Archive (2026-04-09): home-subcategories-ads-display-2026-04-09

- Archive: `memory-bank/archive/2026-04-09T1859-home-subcategories-ads-display-2026-04-09/README.md`

## Build Update (2026-04-09, HS-REC — HomeSubcategories recommendations empty-state)

- Problem: блок `recommendations` на `HomeSubcategories` “пропадал”, потому что `ResilientBlockShell` по умолчанию скрывает блок при `isEmpty=true` (`emptyPolicy='hide'`).
- Fix:
  - `HomeBlocksRenderers`: для `recommendations` включён `emptyPolicy: 'render'` + `renderEmpty` через `HomeRecommendationsGrid` с корректным empty-copy для категории.
  - `useHomeCustomText`: добавлены строки `recommendationsEmptyText/recommendationsEmptyDescription`.
- Tests:
  - Updated: `screens/HomeSubcategories/__tests__/Home.screen.test.tsx` — новый кейс “recommendations empty-state does not silently hide”.
- Validation:
  - `pnpm -C satib test --testPathPattern "screens/HomeSubcategories/__tests__/Home\\.screen\\.test\\.tsx"` ✅

## Build Update (2026-04-09, MODALS — components/Modal fixtures + behavioral tests)

- Smoke runner:
  - Updated: `satib/components/Modal/modal-fixtures.smoke.test.tsx` — рендер через `renderWithRestyle`, чтобы fixtures с `useTheme` стабильно монтировались (включая `PushNotificationPromptModal`).
- Fixtures:
  - Updated: `satib/components/Modal/CenteredErrorModal/CenteredErrorModal.fixture.tsx` — добавлены `WithoutDescription`, `WithoutRetry`.
  - Updated: `satib/components/Modal/PushNotificationPromptModal/PushNotificationPromptModal.fixture.tsx` — добавлены `QueueFirst`, `QueueLastSeenLoading`.
- Tests (new):
  - Added: `satib/components/Modal/CenteredErrorModal/CenteredErrorModal.test.tsx`
  - Added: `satib/components/Modal/CenteredLoadingModal/CenteredLoadingModal.test.tsx`
  - Added: `satib/components/Modal/PushNotificationPromptModal/PushNotificationPromptModal.test.tsx`
- Validation:
  - `pnpm -C satib test --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx components/Modal/CenteredErrorModal/CenteredErrorModal.test.tsx components/Modal/CenteredLoadingModal/CenteredLoadingModal.test.tsx components/Modal/PushNotificationPromptModal/PushNotificationPromptModal.test.tsx` ✅

## Build Update (2026-04-09, SCX-W1 — HomeSubcategories screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/HomeSubcategories/__fixtures__/Home.integration.fixture.tsx`
    - Added edge-heavy variants for UX regressions: mixed block states, search-active empty, long titles/subtitles, many items stress.
    - Fixed fixture typing drift: added `copy.recommendationsEmptyText/recommendationsEmptyDescription` and `onPressBack` stub.
- Tests:
  - Added: `satib/cosmos/scx-w1-home-subcategories-screen.fixture.test.tsx` (Jest smoke mount for key variants under `renderWithRestyle`).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w1-home-subcategories-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W2 — Advertisement screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/advertisement-screen/__fixtures__/Advertisement.integration.fixture.tsx`
    - Added edge-heavy variants: long search query modal, long header/filter text, many items stress list.
    - Added baseline list states: `ListLoading`, `ListError_WithRetry`.
- Tests:
  - Added: `satib/cosmos/scx-w2-advertisement-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w2-advertisement-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W3 — Payments screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/Payments/Payments.integration.fixture.tsx`
    - Added variants: long list scroll stress, refreshing, loading more footer, search modal open with long query, long header/filter text.
- Tests:
  - Added: `satib/cosmos/scx-w3-payments-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w3-payments-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W4 — Settings screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/Settings/Settings.integration.fixture.tsx`
    - Added edge-heavy variants: `LongLabels`, `ManyRows`, `ManyRows_LongLabels`.
    - Added explicit status state variant: `AuthRequiredStatusOpened` (auth-required modal visible).
- Tests:
  - Added: `satib/cosmos/scx-w4-settings-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w4-settings-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W5 — ChatDialog screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/ChatDialog/__fixtures__/ChatDialog.integration.fixture.tsx`
    - Added variants: `EmptyMessages`, `DraftFilled`, `LongMessages_ManyItems`, `LoadingMore`.
- Tests:
  - Added: `satib/cosmos/scx-w5-chatdialog-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w5-chatdialog-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W6 — Favorites screen Cosmos UX fixtures)

- Mobile:
  - Updated: `satib/screens/Favorites/Favorites.integration.fixture.tsx`
    - Refactored from single interactive flow to multi-variants with seeded scenarios (`Empty`, `PinnedTwo`, `ManyPaymos_Stress150`, `SavedSearchesTwo`, `Mixed_PinnedAndSearches`) + kept `IntegrationFlowInteractivePanel`.
- Tests:
  - Added: `satib/cosmos/scx-w6-favorites-screen.fixture.test.tsx` (Jest smoke mount under core providers: `AppCoreProvider` + `SearchProvider` + `FamousProvider`).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w6-favorites-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, INLINE-MODALS-M1 — Satib screens inline modals inventory)

- Docs:
  - Updated: `memory-bank/tasks.md` — added inventory table for `satib-screens-inline-modals-isolation-2026-04-09` (INLINE-MODALS-M1).
- Findings:
  - No direct usage of `react-native-modal`, `@gorhom/bottom-sheet`, `react-native-actions-sheet` inside `satib/screens/**`.
  - Screen modal flows are mostly orchestrated via `useModalVisible()` + reusable `satib/components/Modal/*`.
  - Screen-only “modals aggregators” exist: `AdvertisementScreenModals`, `ReviewsScreenModals` (composition layer, not reusable modal implementations).

## Build Update (2026-04-09, INLINE-MODALS-M2..M5 — Satib screens inline modals isolation)

- Result:
  - No code changes required: there are no inline “from-scratch” modals inside `satib/screens/**` that need extraction.
  - Remaining microtasks M2–M5 marked as completed with `N/A` outcomes in `memory-bank/tasks.md`.

## Build Update (2026-04-09, SCX-W7 — Notifications screen Cosmos UX fixtures)

- Mobile:
  - Added: `satib/screens/Notifications/Notifications.integration.fixture.tsx`
    - Variants: `Default`, `InitialLoading`, `FeedError`, `Empty`, `RefreshingOverlay`, `LongText`, `ManyItems_60`, `WithAvatar`, `ModalOpened`, `NoInsets`.
- Tests:
  - Added: `satib/cosmos/scx-w7-notifications-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w7-notifications-screen.fixture.test.tsx` ✅

## Build Update (2026-04-09, SCX-W8 — Details screen Cosmos UX fixtures)

- Mobile:
  - Added: `satib/screens/Details/Details.integration.fixture.tsx`
    - Variants: `Default`, `InitialLoading`, `Error`, `Empty`, `LongText`, `ManyCharacteristics_40`, `ManyImages_12`, `SimilarMany_20`, `ExistingChatPreview`, `DescriptionImagePreviewOpened`, `NoCoordinates`.
- Tests:
  - Added: `satib/cosmos/scx-w8-details-screen.fixture.test.tsx` (Jest smoke mount for key variants).
- Validation:
  - `pnpm -C satib test --runTestsByPath cosmos/scx-w8-details-screen.fixture.test.tsx` ✅

## Build Update (2026-04-10, CH-UB-M1..M8 — chat unblock + composer hide + archive CTA)

- Task: `chat-unblock-composer-archive-2026-04-10`
- Mobile / API:
  - Added `blockedByMe?: boolean` to `ChatListItemDto`.
  - Added block state cache helpers: `chatBlockedByMeQueryKey`, `readChatBlockedByMe`, `writeChatBlockedByMe` (`satib/api/chats/chatsBlockedByMeQuery.ts`).
  - `blockUser` / `unblockUser` typed to `BlockResponseDto`.
  - Chats hub now propagates `blockedByMe` into `ChatDialog` navigation params.
  - Navigation types extended: `ChatDialog` and `OpenChatDialogParams` include optional `blockedByMe`.
  - `ChatDialog.connected`: dynamic menu action (Block/Unblock), new `unblockMutation`, local/cache sync for blocked state, `showComposer: !effectiveBlockedByMe`.
  - `ChatDialog.screen`: composer rendered conditionally via `showComposer` (ADR-20260405 respected; no empty KAV wrapper with hidden composer).
  - Block success `StatusModal` now has secondary CTA `В архив` wired to existing archive flow.
- Tests:
  - Added `satib/api/chats/chatsBlockedByMeQuery.test.ts`.
  - Updated `chatListVmMapper.test.ts`, `ChatDialog.connected.test.tsx`, `ChatDialog.screen.test.tsx`.
  - Targeted run: `pnpm -C satib test -- "chatsBlockedByMeQuery.test|chatListVmMapper.test|ChatDialog.connected.test|ChatDialog.screen.test" --no-cache` ✅ (4 suites, 18 tests).
- i18n:
  - `pnpm -C satib exec lingui extract && lingui compile` ✅.

## Build Update (2026-04-10, PAY-SRCH-M1..M7 — payments multi-field search + hybrid sorting)

- Task: `payments-search-sort-modal-local-backend-validation-2026-04-10`
- Mobile:
  - Added `PaymentsSearchCriteria` + `EMPTY_PAYMENTS_SEARCH_CRITERIA` and migrated `PaymentsViewProps` from `searchValue` string to structured criteria object.
  - Extended `PaymentsSearchModal` to 6 fields: `amountFrom/amountTo/dateFrom/dateTo/paymentNumber/productQuery`; `Apply` returns typed criteria, `Reset` clears all fields.
  - `Payments.connected`:
    - implemented helpers `normalizeNumberInput`, `parseDateInput`, `normalizePaymentNumber`;
    - implemented pure filter `applyPaymentsSearchCriteria`;
    - split sort boundary: `new/old` -> backend `order=desc/asc`, `amount-high/amount-low` -> local sort after filtering;
    - added `hasActiveSearch` and `searchSummaryText`.
  - `Payments.screen` renders active-search summary badge and passes structured criteria to modal.
  - Updated fixture: `Payments.integration.fixture.tsx` and `PaymentsSearchModal.fixture.tsx` for new props.
- Tests:
  - Added: `satib/components/Modal/PaymentsSearchModal/PaymentsSearchModal.test.tsx`.
  - Updated: `satib/screens/Payments/Payments.connected.test.tsx`, `satib/screens/Payments/Payments.screen.test.tsx`.
  - Validation:
    - `pnpm -C satib test -- --runTestsByPath screens/Payments/Payments.connected.test.tsx screens/Payments/Payments.screen.test.tsx components/Modal/PaymentsSearchModal/PaymentsSearchModal.test.tsx` ✅
    - `pnpm -C satib exec lingui extract && pnpm -C satib exec lingui compile` ✅
    - `pnpm -C satib exec tsc --noEmit` ⚠️ initially failed on unrelated chat unused bindings.

## Build Update (2026-04-10, PAY-SRCH follow-up — unblock repo typecheck)

- Cleanup:
  - `satib/screens/Chats/components/ChatSupportCard.tsx` — removed unused `AppImage` import.
- Validation:
  - `pnpm -C satib exec tsc --noEmit` ✅

## Reflect Update (2026-04-10, payments-search-sort-modal-local-backend-validation-2026-04-10)

- Reflection created:
  - `memory-bank/reflection/reflection-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- Cursor update proposal created:
  - `memory-bank/reflection/cursor-update-proposal-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- Debrief:
  - task closed as reflected (Level 1 flow),
  - no separate ADR required,
  - next step: `/archive` snapshot for immutable record.

## Archive Update (2026-04-10, payments-search-sort-modal-local-backend-validation-2026-04-10)

- Archive created:
  - `memory-bank/archive/2026-04-10T1700-payments-search-sort-modal-local-backend-validation-2026-04-10/README.md`
- Snapshot files stored:
  - reflection snapshot,
  - R&D snapshot,
  - cursor proposal snapshot,
  - tasks excerpt,
  - progress excerpt.
- Task lifecycle status: IDEA -> PLAN -> RESULT -> DOCS complete.

## Build Update (2026-04-10, CH-UB-M9 follow-up — send 403/409 blocked UX)

- Task: `chat-unblock-composer-archive-2026-04-10`
- Mobile:
  - `useChatDialogController`:
    - added blocked-send detection for `sendMessage` errors (`status` 403/409 + blocked wording),
    - when detected: set session state `blockedByMe=true` via local state and `writeChatBlockedByMe`,
    - expose dynamic send-error modal copy (`title`, primary/secondary labels),
    - secondary action triggers `unblockUser` and closes modal.
  - `ChatDialog.connected`:
    - send-error `StatusModal` now supports dynamic blocked copy + secondary CTA `Разблокировать`.
- Tests:
  - Updated `ChatDialog.connected.test.tsx`:
    - mocked `StatusModal` props capture,
    - added scenario: send reject 403 blocked -> modal with blocked title + CTA `Разблокировать`,
    - asserts secondary CTA calls `unblockUser`.
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/ChatDialog/__tests__/ChatDialog.connected.test.tsx` ✅
  - `ReadLints` for changed files ✅ (no diagnostics).
  - `pnpm -C satib exec lingui extract && pnpm -C satib exec lingui compile` ✅

## Build Update (2026-04-10, CH-UB-M10 follow-up — Details «Спросить у продавца» blocked modal)

- Task: `chat-unblock-composer-archive-2026-04-10`
- Mobile:
  - `useDetailsAskSellerFlow`:
    - добавлен детект blocked-send ошибок (`403/409` + blocked wording),
    - добавлен callback `onShowBlockedSendModal({ chatId, message })` для entry-point `Details`,
    - добавлен action `onRetryAfterUnblock` с последовательностью `unblockUser -> sendMessage -> invalidate -> navigateToChat`.
  - `Details.connected`:
    - вместо `Alert` для blocked-send теперь `StatusModal` (`details-ask-seller-blocked-modal`),
    - secondary CTA `Разблокировать и отправить` вызывает `askSeller.onRetryAfterUnblock(...)`.
  - `useDetailsCustomText` / `Details.types`:
    - добавлены локализуемые строки для blocked-send модалки.
- Tests:
  - `screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx`:
    - кейс blocked-send 403 -> callback показа модалки,
    - кейс `onRetryAfterUnblock` happy-path (`unblockUser` + retry send + open chat).
  - `screens/Details/__tests__/Details.screen.test.tsx` — regression smoke green.
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx screens/Details/__tests__/Details.screen.test.tsx` ✅
  - `pnpm -C satib exec lingui extract && pnpm -C satib exec lingui compile` ✅
  - `ReadLints` по изменённым файлам ✅ (no diagnostics)

## Build Update (2026-04-10, CH-UB-M10 edge-case hardening — blocked after createChat)

- Task: `chat-unblock-composer-archive-2026-04-10`
- Fix:
  - `useDetailsAskSellerFlow` теперь хранит `resolvedChatId` вне `try`-блока.
  - Это позволяет корректно показать blocked modal, даже когда чат создан в текущем submit (`existingChatId` отсутствовал), а `sendMessage` вернул 403/409 blocked.
- Tests:
  - `useDetailsAskSellerFlow.test.tsx`: добавлен кейс `createChat -> send 403 blocked -> onShowBlockedSendModal(chatId from createChat)`.
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx` ✅
  - `ReadLints` ✅

## Build Update (2026-04-10, CH-UB-M10 verification pass)

- Regression verification:
  - `pnpm -C satib test -- --runTestsByPath screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx screens/Details/__tests__/Details.screen.test.tsx screens/ChatDialog/__tests__/ChatDialog.connected.test.tsx` ✅
- Result:
  - `Details` blocked-send modal flow и `ChatDialog` blocked/unblock flow совместимы, регрессий в покрытых сценариях не обнаружено.

## Build Update (2026-04-10, CH-UB-M10 bugfix — blocked on createChat)

- Incident from simulator:
  - в `Details / Спросить у продавца` сервер возвращает `POST /chats` -> `403 "Пользователь заблокирован"`.
  - из-за отсутствующего `chatId` показывался legacy `Alert` (`Ошибка`) вместо нового blocked modal.
- Fix:
  - `useDetailsAskSellerFlow` теперь вызывает `onShowBlockedSendModal` и при blocked-ошибке на `createChat` (payload: `chatId: null`).
  - `Details.connected` показывает `StatusModal` в этом сценарии тоже; secondary CTA скрывается, если `chatId` отсутствует.
- Tests:
  - `useDetailsAskSellerFlow.test.tsx`: новый кейс `createChat 403 blocked -> onShowBlockedSendModal({ chatId: null, ... })`.
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx` ✅
  - `ReadLints` ✅

## Build Update (2026-04-10, CH-UB-M11..M15 — fallback CTA "Перейти в чаты")

- Task: `chat-unblock-composer-archive-2026-04-10`
- Mobile:
  - `Details.connected`:
    - для blocked modal теперь всегда есть secondary CTA:
      - при `chatId != null`: `Разблокировать и отправить`,
      - при `chatId == null`: `Перейти в чаты`.
    - `onSecondaryPress` при `chatId == null`: закрывает модалку и делает `navigation.navigate(APP_ROUTER.Chats, { screen: APP_ROUTER.Chats })`.
  - `useDetailsCustomText` / `Details.types`:
    - добавлен ключ копирайта `blockedSendNoChatSecondaryLabel`.
- Tests:
  - Новый тест `screens/Details/__tests__/Details.connected.blockedModal.test.tsx`:
    - проверка secondary label (`go-chats` vs `unblock-send`) по `chatId`,
    - проверка навигации на список чатов при `chatId == null`.
  - `screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx` — сохранён кейс blocked на `createChat` (`chatId: null`).
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/Details/__tests__/Details.connected.blockedModal.test.tsx screens/Details/hooks/__tests__/useDetailsAskSellerFlow.test.tsx screens/ChatDialog/__tests__/ChatDialog.connected.test.tsx` ✅
  - `pnpm -C satib exec lingui extract && pnpm -C satib exec lingui compile` ✅
  - `ReadLints` по изменённым файлам ✅

## Build Update (2026-04-10, Chats pipeline verification rerun)

- Task: `satib-chats-ux-sync-epic-2026-04-04` (verification pass only, без новых фич)
- Validation:
  - `pnpm -C satib test -- --runTestsByPath screens/Chats/__tests__/Chats.connected.test.tsx screens/Chats/hooks/__tests__/useChatsController.test.tsx screens/ChatDialog/__tests__/ChatDialog.connected.test.tsx` ✅
  - `ReadLints` для изменённых файлов `satib/screens/Chats/**` ✅ (no diagnostics)
- Notes:
  - Тесты стабильны и зелёные; в `useChatsController.test.tsx` остаются `act(...)` warning-логи от React Query notify cycle (не блокируют прохождение, функционально без регрессий).

## Build Update (2026-04-10, CategoryFiltersMapPicker coordinates validation closeout)

- Task: `category-filters-map-picker-validation`
- Changes:
  - Added strict parser/validator: `satib/screens/CategoryFiltersMapPicker/utils/mapPickerCoordinates.ts`.
  - Connected wiring updated: `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx`.
    - `onBlurCoordinateFields` now recenters camera only for valid/ranged coordinates.
    - `onSave` now blocks invalid values and shows user-facing `Alert` with allowed ranges.
    - Removed silent fallback to `lat/lng = 0`.
  - Added tests: `satib/screens/CategoryFiltersMapPicker/utils/mapPickerCoordinates.test.ts`.
- Validation:
  - `pnpm --dir satib test -- CategoryFiltersMapPicker --no-cache` ✅
  - Result: 5/5 suites passed, 24/24 tests passed.
  - `ReadLints` on changed files ✅

## Reflect Update (2026-04-13, auth-add-tajikistan-phone-country-2026-04-13)

- Reflection created:
  - `memory-bank/reflection/reflection-auth-add-tajikistan-phone-country-2026-04-13.md`
- Cursor update proposal created:
  - `memory-bank/reflection/cursor-update-proposal-auth-add-tajikistan-phone-country-2026-04-13.md`
- Debrief:
  - task reflected as Level 1 enhancement (`tj` / `+992` in auth country flow),
  - separate ADR/R&D intentionally skipped per Level 1 policy,
  - follow-up added to backlog: unify auth country source-of-truth.

## Archive Update (2026-04-13, auth-add-tajikistan-phone-country-2026-04-13)

- Archive created:
  - `memory-bank/archive/2026-04-13T1705-auth-add-tajikistan-phone-country-2026-04-13/README.md`
- Snapshot artifacts added:
  - reflection snapshot,
  - cursor proposal snapshot,
  - tasks snapshot,
  - progress snapshot.
- Lifecycle status:
  - IDEA → PLAN → RESULT → DOCS complete for `auth-add-tajikistan-phone-country-2026-04-13`.

## Reflect Update (2026-04-13, firebase-disable-runtime-safe-navigation-2026-04-13)

- Reflection created:
  - `memory-bank/reflection/reflection-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- ADR created:
  - `memory-bank/decisions/adr-20260413-firebase-disable-runtime-safe-navigation.md`
- R&D created:
  - `memory-bank/creative/rnd-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- Cursor update proposal created:
  - `memory-bank/reflection/cursor-update-proposal-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- Debrief:
  - Firebase fully removed from `satib` (Expo config, Android Gradle wiring, runtime imports, jest mocks, service files, dependencies/lockfile),
  - runtime-safe navigation wrappers standardized across `AppNavigator`, `AuthNavigator`, and `RootNavigator`,
  - backlog extended with CI guard against Firebase reintroduction and local log export diagnostics.

## Archive Update (2026-04-13, firebase-disable-runtime-safe-navigation-2026-04-13)

- Archive created:
  - `memory-bank/archive/2026-04-13T2235-firebase-disable-runtime-safe-navigation-2026-04-13/README.md`
- Snapshot artifacts added:
  - reflection snapshot,
  - ADR snapshot,
  - R&D snapshot,
  - cursor proposal snapshot,
  - tasks snapshot,
  - progress snapshot.
- Tests verified before archive:
  - targeted Jest run for `navigation/RootNavigator.bottomTabs`, `core/runtime/__tests__/*`, `core/logger/__tests__/*` (8 suites, 19 tests passed).

## Reflect Update (2026-04-13, create-listing-map-shell-osm-parity-2026-04-13)

- Reflection created:
  - `memory-bank/reflection/reflection-create-listing-map-shell-osm-parity-2026-04-13.md`
- ADR created:
  - `memory-bank/decisions/adr-20260413-create-listing-map-shell-osm-parity.md`
- R&D created:
  - `memory-bank/creative/rnd-create-listing-map-shell-osm-parity-2026-04-13.md`
- Cursor update proposal created:
  - `memory-bank/reflection/cursor-update-proposal-create-listing-map-shell-osm-parity-2026-04-13.md`
- Debrief:
  - выделен новый `MapShell` molecule со slot API и engine `auto` (Android OSM / iOS RNM),
  - `MapsSelectWizard` переведён на shell-композицию; скрытый fallback placeholder удалён,
  - Step3 media UI polished (`remove` icon + `Обложка` contrast),
  - заполнены missing переводы в `satib/locales/en|kk|uz|tg` (рабочие ключи), obsolete ключи вынесены в follow-up cleanup.

## Archive Update (2026-04-13, create-listing-map-shell-osm-parity-2026-04-13)

- Archive created:
  - `memory-bank/archive/2026-04-13T1945-create-listing-map-shell-osm-parity-2026-04-13/README.md`
- Snapshot artifacts created:
  - reflection snapshot,
  - ADR snapshot,
  - R&D snapshot,
  - cursor proposal snapshot,
  - tasks snapshot,
  - progress snapshot,
  - design snapshot,
  - plan snapshot.
- Tests verified before archive:
  - `pnpm --dir satib test -- MapShell.test.tsx MapsSelectWizard.screen.test.tsx CreateListing.screen.test.tsx` (3 suites, 18 tests passed)

## Reflect Update (2026-04-14, home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14)

- Reflection created:
  - `memory-bank/reflection/reflection-home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14.md`
- ADR created:
  - `memory-bank/decisions/adr-20260414-home-subcategories-favorites-feature-flags-card-tap.md`
- R&D created:
  - `memory-bank/creative/rnd-home-subcategories-favorites-feature-flags-card-tap-2026-04-14.md`
- Cursor update proposal created:
  - `memory-bank/reflection/cursor-update-proposal-home-subcategories-favorites-feature-flags-card-tap-2026-04-14.md`
- Debrief:
  - `Home` / `HomeSubcategories`: visibility policy для `reels`/`promoSlot` через feature flags (default=false);
  - parity helper внедрён в category/tile distribution (`even -> top`, `odd -> bottom`);
  - `HomeOfferCardGrid`: root-tap details navigation + isolated favorite action;
  - `Favorites` mapping выровнен на `listingDisplay` factory outputs для display-полей;
  - таргетные suite (`Home`, `HomeSubcategories`, `Favorites`, `HomeBlocksRenderers`, `HomeOfferCardGrid`) зелёные.

## Archive Update (2026-04-14, home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14)

- Archive created:
  - `memory-bank/archive/2026-04-14T2359-home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14/README.md`
- Snapshot artifacts added:
  - reflection snapshot,
  - ADR snapshot,
  - R&D snapshot,
  - cursor proposal snapshot,
  - tasks snapshot,
  - progress snapshot.
- Lifecycle status:
  - IDEA -> PLAN -> RESULT -> DOCS -> ARCHIVE complete for `home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14`.

## Build Update (2026-04-23, create-listing-geo-backend-yandex-replacement-2026-04-23)

- Completed microtasks: `CL-GEO-B1` .. `CL-GEO-B7` (см. ниже CL-GEO-B7 observability).
- Implemented backend geo adapter in `location-kit`:
  - new runtime contracts and fetchers for `/serverApi/geo/reverse` and `/serverApi/geo/suggest`,
  - backend mapping to `LocationAddressParts` and forward candidates.
- Reverse pipeline reordered to ADR policy: `history -> backend -> osm -> expo -> local_heuristic -> fallback`.
- Forward/search path switched from Yandex to backend suggest in `CreateListing` address search port (with short-query guard and persisted local cache).
- Tests updated and green:
  - `pnpm --dir satib test -- --runInBand core/location-kit/__tests__/reverseGeocodeChain.test.ts core/location-kit/__tests__/forwardGeocodeFactory.test.ts core/location-kit/__tests__/layerOrder.test.ts screens/CreateListing/__tests__/useListingWizardStep1.test.tsx`.

## Build Update (2026-04-23, CL-GEO-B7 observability)

- Добавлены каноничные UI-события для мониторинга geo-migration:
  - `geo.reverse.http_error` / `geo.suggest.http_error` (status + correlationId);
  - `geo.suggest.short_query` (клиентский guard длины 1 символ в address search port);
  - `geo.provider.fallback` — reverse: miss backend при `isGeoBackendConfigured()`; forward: пустой suggest + непустой OSM.
- HTTP к backend geo не уходит, если `isGeoBackendConfigured()` false (в т.ч. Jest без `EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST=1`).
- Тесты: `satib/core/location-kit/__tests__/geoBackendObservability.test.ts` (HTTP error paths с `EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST=1`).

### Rollout checklist (geo backend)

- **Prod:** backend geo включён по умолчанию при наличии `EXPO_PUBLIC_SATIB_SERVER_API_URL`.
- **Dev:** при необходимости ручной проверки включить `EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_DEV=1`.
- **Jest / CI:** для сценариев с реальным fetch-mock backend — `EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST=1`.
- **Дашборды / алерты:** считать rate по `geo.reverse.http_error`, `geo.suggest.http_error`, `geo.provider.fallback`, `geo.suggest.short_query`; коррелировать с `locationKit.reverse.*` / `createListing.step1.*`.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, Phase 1 slice)

- Выполнен foundation slice по microtasks `MAP-M1`, `MAP-M13`, `MAP-M14`:
  - `core/location-kit/types.ts` + `core/location-kit/index.ts`: введён канонический `GeoPoint` (`lat/lng`).
  - `core/maps/fabric/types.ts`: engine-kind расширен до `react-native-maps | react-native-yamap-plus`, добавлены `MapGeoPoint`/`MapRegion`.
  - `core/maps/fabric/createMapEngineAdapter.ts`: capabilities зависят от engine-kind, `resolveMapEngineKind` переключён на `react-native-yamap-plus`, RNM-типы отвязаны от прямого импорта `react-native-maps` (локальный `MapViewLike` контракт).
  - `core/maps/fabric/region.ts`: `buildInitialRegionFromLocationKit` с приоритетом `route -> cache -> myPin -> fallback`, плюс converters `toMapLatLng`/`toGeoPoint`.
  - `core/maps/fabric/onMapReadyPipeline.ts`: queue/mark/flush/sync pipeline с one-shot viewport sync.
- Добавлены unit suites:
  - `core/maps/fabric/mapEngineAdapter.test.ts`
  - `core/maps/fabric/region.test.ts`
  - `core/maps/fabric/onMapReadyPipeline.test.ts`
- Verification:
  - Запуск: `pnpm test -- --runInBand core/maps/fabric/mapEngineAdapter.test.ts core/maps/fabric/region.test.ts core/maps/fabric/onMapReadyPipeline.test.ts`
  - Статус: **blocked** (pre-existing jest env issue — `Cannot find module 'react-native-maps' from 'jest.setup.ts'`).
  - Дополнительно: `ReadLints` по изменённым файлам — ошибок нет.
- Следующий шаг `/build`:
  - закрыть `MAP-M2` + `MAP-M3` (yamap adapter bridge + centralized `MapService`);
  - продолжить `MAP-M15`/`MAP-M20` после внедрения service layer;
  - отдельно устранить test blocker `react-native-maps` в jest env, чтобы открыть verification gate.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, Phase 1 continuation)

- Закрыты microtasks:
  - `MAP-M2`: `core/maps/fabric/createMapEngineAdapter.ts` расширен YaMap bridge (`getYamapMap`) и runtime routing camera/bounds (`setCenter`, `fitBounds`, `zoomBy`, `getBounds`) по `engine kind`.
  - `MAP-M3`: введён `core/maps/fabric/mapService.ts` как centralized store/facade (`getState/subscribe`, pin reducer events, `initialRegion`, `myPinInitialCoordinate`, `isMapReady`, post-ready queue hooks).
- Экспорты обновлены в `core/maps/fabric/index.ts`.
- Test env blocker снят:
  - `jest.setup.ts`: mock `react-native-maps` переведён на virtual module (`{ virtual: true }`), чтобы suite не падали без установленного RNM пакета.
- Verification (targeted):
  - `pnpm test -- --runInBand core/maps/fabric/mapEngineAdapter.test.ts core/maps/fabric/mapService.test.ts core/maps/fabric/region.test.ts core/maps/fabric/onMapReadyPipeline.test.ts`
  - Результат: **4/4 suites passed**, **13 tests passed**.
- Краткий статус фазы:
  - Foundation contract layer (`MAP-M1`, `MAP-M2`, `MAP-M3`, `MAP-M13`, `MAP-M14`) в рабочем состоянии.
  - Следующий шаг: `MAP-M15` (bootstrap `myPinInitialCoordinate`) и переход к screen migration (`MAP-M4`/`MAP-M5`).

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M15)

- Закрыт `MAP-M15`:
  - `core/maps/fabric/mapService.ts`: `bootstrapMyPinInitialCoordinate` теперь использует `core/location-kit` history cache (`locationHistoryCacheStore`) через `readLocationCache` abstraction;
  - добавлен deterministic policy:
    - приоритет `locationCacheEntry` (explicit) -> cache by `seedCoordinate` -> `fallback` -> `null`.
- Test coverage:
  - `core/maps/fabric/mapService.test.ts`: добавлены кейсы cache hit/miss для bootstrap my-pin.
- Verification:
  - `pnpm test -- --runInBand core/maps/fabric/mapService.test.ts core/maps/fabric/mapEngineAdapter.test.ts core/maps/fabric/region.test.ts core/maps/fabric/onMapReadyPipeline.test.ts`
  - Результат: **4/4 suites passed**, **15 tests passed**.
- Следующий шаг `/build`:
  - начать Phase 2 (`MAP-M4` CategoryFiltersMapPicker integration на `MapService`) и частично `MAP-M5` для CreateListing map shell branch cleanup.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M4)

- Закрыт **MAP-M4** (экранный слой на `MapService`):
  - `satib/core/maps/fabric/mapService.ts`: добавлены `dispatchMarkerCardEvent` и `patchMarkerCardStack` для стека карточек маркеров рядом с pin reducer.
  - `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx`: локальный `useReducer` pin controller + `useState` marker stack заменены на один экземпляр `createMapService()` + `useSyncExternalStore`; все вызовы идут через `dispatchPinEvent` / `patchMarkerCardStack` / `dispatchMarkerCardEvent`.
- Тесты:
  - `core/maps/fabric/mapService.test.ts`: кейс для marker card API.
- Verification:
  - `pnpm test -- --runInBand core/maps/fabric/mapService.test.ts screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
  - Результат: **2/2 suites passed**, **20 tests passed**.
- Следующий шаг `/build`: **MAP-M5** (CreateListing / MapShell), затем MAP-M6–M8 по RFC.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M5)

- Закрыт **MAP-M5** (`CreateListing/MapShell`):
  - `satib/components/Molecules/MapShell/MapShell.tsx`: удалён legacy dual-engine (`osm|rnm`) branch, оставлен единый map-layer path (`*-engine-unified`) c `MapService` dispatch для map-pick событий.
  - `satib/components/Molecules/MapShell/types.ts`: убран `engine` prop и старые `MapShellEngine` варианты.
  - `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx`: добавлен стабильный root testID `listing-wizard-step1-root` для integration-contract.
- Тесты обновлены:
  - `satib/components/Molecules/MapShell/MapShell.test.tsx`
  - `satib/screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx`
- Verification:
  - `pnpm --dir satib test -- --runInBand components/Molecules/MapShell/MapShell.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx`
  - Результат: **3/3 suites passed**, **21 tests passed**.
- Следующий шаг `/build`: **MAP-M6** (`DetailsMap` marker/card/focus flow), затем `MAP-M7`/`MAP-M8`.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M6)

- Закрыт **MAP-M6** (`DetailsMap`):
  - `satib/screens/DetailsMap/DetailsMap.connected.tsx`: единый `MapService` на экран (`createMapService` + `useSyncExternalStore`); `isMapReady` из состояния сервиса; `onMapReady` вызывает `markMapReady` + `flushPostReadyRequests`; фокус маркера (`animateCamera`) через `enqueuePostReadyRequest` с дедуп id `details-map-focus-marker`; в stream-mode выбор маркера дублируется в сервис через `SELECT_PIN` (без `SET_SOURCE_PINS`, чтобы не менять кластеризацию/число маркеров на карте).
- Verification:
  - `pnpm --dir satib test -- --runInBand screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx`
  - Результат: **1/1 suite passed**, **7 tests passed**.
- Следующий шаг `/build`: **MAP-M7** (`RealtyMap` clustering migration), затем **MAP-M8**.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M7)

- Закрыт **MAP-M7** (`RealtyMap` / JS precluster вместо `react-native-map-clustering`):
  - `satib/core/maps/fabric/pins.ts`: у `ClusterableListingPin` добавлено поле `memberIds` для кластеров (подпись мин. цены и `fitToCoordinates` без разбора `id` по дефису).
  - `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`: `MapView` + `clusterListingPinsAdaptive`; кластер — `RealtyMarkerBubble`, тап кластера — `fitToCoordinates` по участникам; dev-лог `realty_map.canvas.cluster_counts` уточнён под multi/single.
  - `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.helpers.ts`: удалены неиспользуемые тип/функция для supercluster press points.
  - `satib/screens/RealtyMap/components/__tests__/RealtyMapControls.test.tsx`: ассерты по стабильным `testID` (иконки без текстовых лейблов).
- Verification:
  - `pnpm --dir satib exec jest screens/RealtyMap --runInBand --watchman=false`
  - Результат: **11/11 suites passed**, **41 tests passed**.
- Следующий шаг `/build`: **MAP-M8** (`MarketingMapBlock`), затем MAP-M9+.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M8)

- Закрыт **MAP-M8** (`MarketingMapBlock`):
  - `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`: убраны screen-local RNM helper-вызовы (`utils/reactNativeMapViewRef`), добавлены `createMapEngineAdapter` + `createMapService`; `onMapReady` теперь проходит через `markMapReady/flushPostReadyRequests` и `fitBounds`, marker tap — через adapter `setCenter` + post-ready queue.
  - Добавлены стабильные marker `testID` (`*-marker-0/1`) для прозрачного контракта тестов.
  - `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.test.tsx`: тесты синхронизированы с текущим API блока (map + marker press -> caption).
  - `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.fixture.tsx`: фикстуры очищены от legacy `caption/markerLabel` props и выровнены под актуальный контракт.
- Verification:
  - `pnpm --dir satib exec jest components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.test.tsx --runInBand --watchman=false`
  - Результат: **1/1 suite passed**, **2 tests passed**.
- Следующий шаг `/build`: **MAP-M9** (marker UI migration в Atomic Design), затем MAP-M16/17/18/19.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M9)

- Закрыт **MAP-M9** (marker UI migration в Atomic Design):
  - Добавлены глобальные молекулы `satib/components/Molecules/RealtyMarker/RealtyMarker.tsx` и `satib/components/Molecules/RealtyMarker/RealtyMarkerBubble.tsx` + публичный `index.ts`.
  - `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx` и `satib/screens/DetailsMap/DetailsMap.connected.tsx` переведены на импорты из `@/components/Molecules/RealtyMarker`.
  - Тест `satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx` обновлён на новый shared import.
  - Удалены screen-local marker компоненты:
    - `satib/screens/RealtyMap/components/RealtyMarker/RealtyMarker.tsx`
    - `satib/screens/RealtyMap/components/RealtyMarker/RealtyMarkerBubble.tsx`
- Verification:
  - `pnpm --dir satib exec jest screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx --runInBand --watchman=false`
  - Результат: **2/2 suites passed**, **11 tests passed**.
- Следующий шаг `/build`: **MAP-M16** (extract `MapControlsKit`), затем **MAP-M17/M18/M19**.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M16)

- Закрыт **MAP-M16** (`MapControlsKit` extraction):
  - Добавлен глобальный organism `satib/components/Organisms/MapControlsKit/MapControlsKit.tsx` + публичный `index.ts`.
  - `satib/screens/RealtyMap/RealtyMap.screen.tsx` переведён со screen-local `RealtyMapControls` на `MapControlsKit`.
  - Обновлён тест `satib/screens/RealtyMap/components/__tests__/RealtyMapControls.test.tsx` на новый shared organism API.
  - Удалён legacy screen-local контрол:
    - `satib/screens/RealtyMap/components/RealtyMapControls/RealtyMapControls.tsx`
- Verification:
  - `pnpm --dir satib exec jest screens/RealtyMap/components/__tests__/RealtyMapControls.test.tsx screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx --runInBand --watchman=false`
  - Результат: **2/2 suites passed**, **10 tests passed**.
- Следующий шаг `/build`: **MAP-M17** (`MapAddressPickerField`), затем **MAP-M18/M19**.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M17)

- Закрыт **MAP-M17** (`MapAddressPickerField` extraction):
  - Добавлена глобальная молекула `satib/components/Molecules/MapAddressPickerField/MapAddressPickerField.tsx` + публичный `index.ts`.
  - `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx` переведён на `MapAddressPickerField`; screen-local разметка поискового поля/кнопки открытия модалки вынесена из экрана в shared слой без изменения контрактных `testID`.
  - Сохранён текущий UX flow:
    - tap по picker-полю открывает address modal,
    - отдельная кнопка фильтра открывает editor path через `openAddressModal`.
- Verification:
  - `pnpm --dir satib exec jest screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx --runInBand --watchman=false`
  - Результат: **2/2 suites passed**, **16 tests passed**.
- Следующий шаг `/build`: **MAP-M18** (`MapAddressEditorModal`), затем **MAP-M19**.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M18)

- Закрыт **MAP-M18** (`MapAddressEditorModal` extraction):
  - Добавлен глобальный organism-экспорт:
    - `satib/components/Organisms/MapAddressEditorModal/MapAddressEditorModal.tsx`
    - `satib/components/Organisms/MapAddressEditorModal/index.ts`
  - `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx` переведён на использование `MapAddressEditorModal` и `MapAddressEditorModalFieldId` из shared слоя.
  - Поведение сохранено полностью (modal session key, initial focus, submit/reset/error flow), без изменения контрактных `testID`.
- Verification:
  - `pnpm --dir satib exec jest screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.validation.test.tsx screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.order.test.ts --runInBand --watchman=false`
  - Результат: **3/3 suites passed**, **13 tests passed**.
- Следующий шаг `/build`: **MAP-M19** (`MapListingCardOverlay` extraction), затем **MAP-M21** cleanup gate.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M19)

- Закрыт **MAP-M19** (`MapListingCardOverlay` extraction):
  - Добавлен глобальный organism:
    - `satib/components/Organisms/MapListingCardOverlay/MapListingCardOverlay.tsx`
    - `satib/components/Organisms/MapListingCardOverlay/index.ts`
  - `satib/screens/RealtyMap/RealtyMap.screen.tsx` очищен от screen-local selected-card composition/state (`DetailsMapCardOverlayState`, `DetailsMapListingCard`, `ListingImageGalleryModal` + локальные favorite/gallery state handlers) и переведён на `MapListingCardOverlay`.
  - Извлечённый organism инкапсулирует card/gallery/favorite поведение и принимает только необходимые данные/handlers (`selectedCard`, `selectedPoint`, `selectedListingId`, `onToggleFavorite`, `bottomInset`, `markerCount`, `isPointLoading`).
- Verification:
  - `pnpm --dir satib exec jest screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx --runInBand --watchman=false`
  - Результат: **2/2 suites passed**, **12 tests passed**.
- Следующий шаг `/build`: **MAP-M21** cleanup/deletion gate, затем MAP-M20/M10/M11/M12/M22 verification wave.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M20)

- Закрыт **MAP-M20** (unified marker interaction fallback):
  - `satib/core/maps/fabric/mapService.ts` расширен методом `handleMarkerInteraction(...)`:
    - marker-hit path: детерминированно dispatch `SELECT_PIN`;
    - marker-miss path: fallback на `setInitialRegionFromLocationKit(...)` с приоритетом route/cache/myPin/fallbackCenter.
  - Это централизует поведение `marker press` vs `missing marker` на уровне `MapService` вместо ad-hoc screen обработки.
- Тесты:
  - `satib/core/maps/fabric/mapService.test.ts` добавлены кейсы:
    - marker exists -> `mode: marker` + `selected/focused` sync;
    - marker missing -> `mode: fallback` + корректный `initialRegion`.
- Verification:
  - `pnpm --dir satib exec jest core/maps/fabric/mapService.test.ts --runInBand --watchman=false`
  - Результат: **1/1 suite passed**, **8 tests passed**.
- Следующий шаг `/build`: **MAP-M21** cleanup/deletion gate, затем **MAP-M10/M11/M12/M22** verification wave.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M21)

- Закрыт **MAP-M21** (cleanup/deletion gate legacy screen-local UI):
  - В `satib/components/Organisms/MapAddressEditorModal/MapAddressEditorModal.tsx` перенесена полная реализация модального редактора адреса (без re-export из screen слоя).
  - Удалён legacy файл `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx`.
  - Тесты переведены на shared organism API:
    - `satib/screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.order.test.ts`
    - `satib/screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.validation.test.tsx`
- Deletion gate check:
  - Поиск по `screens/CreateListing/components/MapsSelectWizard/AddressModal` и `from '../AddressModal'` не вернул совпадений.
- Verification:
  - `pnpm --dir satib exec jest screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.order.test.ts screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.validation.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx --runInBand --watchman=false`
  - Результат: **3/3 suites passed**, **13 tests passed**.
- Следующий шаг `/build`: **MAP-M10** (map debug logging helper + instrumentation), затем **MAP-M11/M12/M22** verification wave.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M10)

- Закрыт **MAP-M10** (map debug logging helper + instrumentation):
  - Добавлен единый helper `satib/core/maps/fabric/mapDebugLogger.ts` (`mapDebugInfo|Warn|Error`) с namespace `map.debug.*`.
  - `MapService` дополнен стандартными debug событиями:
    - `map.debug.selection.changed`
    - `map.debug.initial_region.resolved`
    - `map.debug.my_pin.initialized`
    - `map.debug.map_ready.flush`
    - `map.debug.marker_fallback_to_initial`
  - На UI-слое добавлено screen-level логирование:
    - `MapControlsKit` -> `map.debug.controls.action`
    - `MapAddressPickerField` -> `map.debug.address_picker.opened`
    - `MapAddressEditorModal` -> `map.debug.address_modal.opened|submitted`
    - `MapShell` / `RealtyMapCanvas` -> `map.debug.marker.pressed`, `map.debug.marker.rendered`, `map.debug.cluster.computed`, `map.debug.viewport.changed`
  - Экспорты обновлены в `satib/core/maps/fabric/index.ts`.
- Тесты:
  - Добавлен `satib/core/maps/fabric/mapDebugLogger.test.ts`.
  - Расширен `satib/core/maps/fabric/mapService.test.ts` (assert marker fallback debug event).
- Verification:
  - `pnpm --dir satib exec jest core/maps/fabric/mapService.test.ts core/maps/fabric/mapDebugLogger.test.ts components/Molecules/MapShell/MapShell.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx screens/CreateListing/components/MapsSelectWizard/__tests__/AddressModal.validation.test.tsx screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx --runInBand --watchman=false`
  - Результат: **6/6 suites passed**, **31 tests passed**.
- Следующий шаг `/build`: **MAP-M11** (unified jest harness `yamap-plus`), затем **MAP-M12/M22** verification wave.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M11)

- Закрыт **MAP-M11** (unified jest harness `yamap-plus`):
  - В `satib/jest.setup.ts` введён единый map harness:
    - централизованный mock для `react-native-maps` (MapView/Marker с ref-methods + press semantics),
    - централизованный mock для `react-native-yamap-plus`.
  - Из target suites удалены локальные RNM-only моки `jest.mock('react-native-maps', ...)`:
    - `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
    - `satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx`
    - `satib/screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx`
    - `satib/screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx`
  - Тесты карт теперь опираются на единый harness и не содержат screen-local RNM mock duplication.
- Verification:
  - `pnpm --dir satib exec jest screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx components/Molecules/MapShell/MapShell.test.tsx --runInBand --watchman=false`
  - Результат: **6/6 suites passed**, **42 tests passed**.
- Следующий шаг `/build`: **MAP-M12** (i18n/telemetry cleanup + regression matrix), затем **MAP-M22** verification gate.

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M12)

- Закрыт **MAP-M12** (telemetry cleanup + regression matrix):
  - Устранён `screen: unknown` в `map.debug.*` событиях через явный debug-context в `createMapService(...)`:
    - `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx`
    - `satib/screens/DetailsMap/DetailsMap.connected.tsx`
    - `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`
  - Выравнен telemetry payload по `screen/engineKind` для map flows (`CategoryFiltersMapPicker`, `DetailsMap`, `MarketingMapBlock`).
- Regression matrix (automated):
  - `pnpm --dir satib exec jest screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.test.tsx screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx components/Molecules/MapShell/MapShell.test.tsx --runInBand --watchman=false`
  - Результат: **8/8 suites passed**, **53 tests passed**.
  - Примечание: в `DetailsMap.connected.test.tsx` остаются известные non-blocking `act(...)` warnings (до этой фазы уже существовали).

## Build Update (2026-04-24, maps-yamap-plus-migration-unified-map-service-2026-04-24, MAP-M22)

- Закрыт **MAP-M22** (verification gate evidence):
  - Verification command #1 (core map fabric):
    - `pnpm --dir satib exec jest core/maps/fabric/region.test.ts core/maps/fabric/onMapReadyPipeline.test.ts core/maps/fabric/mapService.test.ts --runInBand --watchman=false`
    - Результат: **3/3 suites passed**, **13 tests passed**.
  - Verification command #2 (target screen integration):
    - `pnpm --dir satib exec jest screens/RealtyMap/__tests__/RealtyMap.screen.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx --runInBand --watchman=false`
    - Результат: **2/2 suites passed**, **14 tests passed**.
  - Verification command #3 (map UI/smoke-oriented suites):
    - `pnpm --dir satib exec jest components/Molecules/MapShell/MapShell.test.tsx screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.test.tsx --runInBand --watchman=false`
    - Результат: **4/4 suites passed**, **18 tests passed**.
- Smoke protocol:
  - Automated smoke-equivalent suites (`RealtyMap`, `CreateListing`, `DetailsMap`, `CategoryFiltersMapPicker`, `MarketingMapBlock`) зелёные.
  - Manual device smoke (iOS/Android) помечен как вне текущей CI/Jest сессии; блокеров по автопроверкам нет.
- Следующий шаг `/build`: verification wave по RFC закрыта; далее — **`/reflect`** для task `maps-yamap-plus-migration-unified-map-service-2026-04-24`.

## Build Update (2026-04-24, mobile-release-fastlane-secrets-hardening-2026-04-24, M1-M9 pass)

- Закрыты security microtasks **M1, M2, M3, M4, M5, M7, M8, M9**:
  - `satib/scripts/release-secrets/shared.js`: error taxonomy + path redaction helper (`redactSecretPath`, `redactSecretsText`) + safe event logger.
  - `satib/scripts/validate-signing-manifest.js`: schema `v1.0.0`, profile contract, file-type checks, `.releaseKeystore` name/alias/store/key validation.
  - `satib/scripts/check-secrets-boundary.js`: recursive workspace leak guard for signing file patterns.
  - `satib/scripts/release-with-local-secrets.js`: deterministic chain `boundary -> validate -> build` with profile/mode support.
  - `satib/scripts/__tests__/release-secrets.test.ts`: automated coverage for manifest happy-path, release keystore mismatch, boundary violation, and redaction.
- Pipeline/docs integration:
  - `satib/package.json`: `secrets:validate-manifest`, `secrets:check-boundary`, `release:local`.
  - `satib/EAS-SETUP.md` + `satib/docs/maps-keys.md`: local-vs-CI split and release signing rules.
  - `memory-bank/features/mobile-release-fastlane-secrets-hardening-2026-04-24/contracts.md`: schema `v1.0.0` freeze + explicit mapping table context.
- Ignore policy status (**M6 partial**):
  - updated: `.gitignore`, `.agentignore`, `satib/.gitignore`;
  - blocked: `/.cursorignore` write denied by permissions guard in current session.
- Verification:
  - `pnpm --dir /Users/jsnanodegree/Desktop/EEECCSSS/satib exec jest scripts/__tests__/release-secrets.test.ts --runInBand --watchman=false`
  - Result: **1/1 suite passed**, **4/4 tests passed**.
- Next step:
  - close remaining **M6** (`/.cursorignore` policy alignment) and run **M10** smoke verification for `preview` + `production` release commands.

## Build Update (2026-04-24, mobile-release-fastlane-secrets-hardening-2026-04-24, M10 verification)

- Выполнен verification gate для release wrapper (`preview` + `production`) на temporary local manifest:
  - `SATIB_SIGNING_MANIFEST_PATH=<tmp-manifest> node ./scripts/release-with-local-secrets.js --mode=local --profile=preview -- "echo preview-smoke-ok"`
  - `SATIB_SIGNING_MANIFEST_PATH=<tmp-manifest> node ./scripts/release-with-local-secrets.js --mode=local --profile=production -- "echo production-smoke-ok"`
- Result:
  - preflight chain `boundary -> validate -> build command` отработал для обоих профилей;
  - `.releaseKeystore` name/alias/storePass/keyPass validation подтверждён;
  - redaction работает (`@.securuty/***` в логах, без raw-path leakage).
- Blocker status:
  - `/.cursorignore` по-прежнему недоступен для записи (permissions configuration), поэтому **M6** остаётся partial и требует ручного обновления policy файла.
