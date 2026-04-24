# Decision Log

**Updated**: 2026-04-24 (`/sync_rfc` mobile-release-fastlane-secrets-hardening-2026-04-24)  
**Scope**: Carelink Mobile development decisions  
**Archive**: Decisions from completed features; see `archive/` for older decisions

### ADR (2026-04-24) — `mobile-release-fastlane-secrets-hardening-2026-04-24`

- **[ADR-20260424-local-signing-secrets-boundary-and-build-contract](decisions/adr-20260424-local-signing-secrets-boundary-and-build-contract.md)** — зафиксирован secure boundary: локальный `@.securuty` как единственный источник signing secrets, path-pointer контракт `SATIB_SIGNING_MANIFEST_PATH`, deterministic preflight chain и разделение local/CI secret контуров.

### R&D (2026-04-24) — `mobile-release-fastlane-secrets-hardening-2026-04-24`

- **2026-04-24** | `rnd-mobile-release-local-secrets-boundary-and-ci-contract-2026-04-24.md` | Рассмотрены local-only, CI-only и hybrid модели; выбран hybrid boundary (локальный secure container + CI-native secrets) с parity mapping и log redaction.
- **Sync addendum:** в RFC/contracts добавлен Android release keystore sub-contract (`.releaseKeystore` name + alias + store/key password) как обязательный validation gate для `preview/production`.

### ADR (2026-04-22) — `details-complaint-submit-contract-alignment-2026-04-22`

- **[ADR-20260422-details-complaint-submit-contract-alignment](decisions/adr-20260422-details-complaint-submit-contract-alignment.md)** — зафиксировано выравнивание complaints submit контракта в `Details` по runtime backend (`objectType/objectId/reason`) с удалением legacy полей `type/text` и разделением complaints/chat fallback copy.

### R&D (2026-04-22) — `details-complaint-submit-contract-alignment-2026-04-22`

- **2026-04-22** | `rnd-details-complaint-submit-contract-alignment-2026-04-22.md` | Сравнены 3 подхода (UI-only, contract-first, dual-shape fallback); выбран Option 2 — contract-first alignment + targeted tests.

### Reflection (2026-04-22) — `details-complaint-submit-contract-alignment-2026-04-22`

- **Reflection:** `memory-bank/reflection/reflection-details-complaint-submit-contract-alignment-2026-04-22.md` — устранён details complaints regression: исправлены copy boundaries и payload shape, подтверждён runtime `201` для нового request contract. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-details-complaint-submit-contract-alignment-2026-04-22.md`.

### Archive (2026-04-22) — `location-kit-unified-history-cache-2026-04-22`

- **Immutable snapshot:** `memory-bank/archive/2026-04-22T2350-location-kit-unified-history-cache-2026-04-22/README.md` — archived unified `location-kit` history-cache policy rollout (typed `LocationCacheStore` + singleton config + reverse/forward history integration) with snapshots reflection/ADR/R&D/cursor/tasks/progress and targeted verify run.

### ADR (2026-04-22) — `location-kit-unified-history-cache-2026-04-22`

- **[ADR-20260422-location-kit-unified-history-cache](decisions/adr-20260422-location-kit-unified-history-cache.md)** — принята единая cache policy для `location-kit` через typed `LocationCacheStore` (TTL/LRU/dedup/schemaVersion) и singleton configuration для history path.

### R&D addendum (2026-04-22) — `listing-location-persistence-and-cache-validation-2026-04-22`

- **2026-04-22** | `rnd-listing-location-persistence-and-cache-validation-2026-04-22.md` | Уточнён scope: в `CreateListing` использовать только `resolveAddressFromLatLng` + `fetchForwardGeocodeFirst`; сохранять `lat/lng` и адресный snapshot для всех объявлений; перед submit выполнять strict match-validation.

### R&D (2026-04-21) — `my-ads-payment-methods-wallet-payme-2026-04-21`

- **2026-04-21** | `rnd-my-ads-payment-methods-wallet-payme-2026-04-21.md` | Для `My Ads` выбран Option 2: включить оплату через существующий pipeline (`PaymentMethodModal` + `useAdvertisementActions`) и ограничить методы до `wallet/payme` через feature-level resolver, без нового backend-контракта в текущем scope.

### R&D (2026-04-18) — `location-kit-resolve-address-usage-2026-04-18`

- **2026-04-18** | `rnd-location-kit-resolve-address-usage-2026-04-18.md` | Инвентаризация: `resolveAddressFromLatLng` — reverse geocode (не координаты), 3+ прод call site; Expo только в `expoReverse.ts`; рекомендация — выровнять опции/`localHeuristic` между экранами (Option 2).

### R&D (2026-04-17) — `sorting-places-inventory-2026-04-17`

- **2026-04-17** | `rnd-sorting-places-inventory-2026-04-17.md` | Выполнена структурная инвентаризация всех ключевых sort-точек (Feature layer, SortingModal, Home/HomeSearch маппинг, ads API, Advertisement client-sort, Payments, тесты); выбран Option 2 как каноничный способ поиска и сопровождения.

### ADR (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- **[ADR-20260416-faq-grouped-my-profile-nested-accordion](decisions/adr-20260416-faq-grouped-my-profile-nested-accordion.md)** — закреплён discriminated FAQ contract (`flat/grouped`) и двухуровневый state expansion (`expandedSectionId` + `expandedGroupedItemId`) для nested accordion поведения секции `Мой профиль`.

### R&D (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- **2026-04-16** | `rnd-faq-grouped-my-profile-2026-04-16.md` | Сравнены 3 подхода (UI special-case, discriminated contract, full tree-engine); выбран Option 2 — mode-based contract + section/item state split.

### Reflection (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- **Reflection:** `memory-bank/reflection/reflection-faq-grouped-my-profile-2026-04-16.md` — внедрён grouped nested accordion в FAQ (`Мой профиль`) с сохранением flat поведения остальных секций, обновлён filter/search contract и усилено покрытие `domain/connected/screen`. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-faq-grouped-my-profile-2026-04-16.md`.

### Archive (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- **Immutable snapshot:** `memory-bank/archive/2026-04-16T1500-faq-grouped-my-profile-2026-04-16/README.md` — archived FAQ grouped-accordion rollout для `my-profile` c snapshots reflection/ADR/R&D/cursor/tasks/progress/spec/plan и verify run (FAQ targeted tests green).

### ADR (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- **[ADR-20260416-create-listing-help-faq-review-remediation](decisions/adr-20260416-create-listing-help-faq-review-remediation.md)** — зафиксирована targeted remediation стратегия после preview fallback rollout: compile contract fix в `HelpViewBlock`, conditional query gating в `CreateListing`, FAQ render-log cleanup и regression hardening тестов.

### R&D (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- **2026-04-16** | `rnd-create-listing-help-faq-review-remediation-2026-04-16.md` | Сравнены 3 подхода (rollback, targeted remediation, broad cleanup); выбран Option 2 — локальные fixes с минимальным blast radius.

### Reflection (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-help-faq-review-remediation-2026-04-16.md` — закрыта post-review remediation wave по `CreateListing`/`Help`/`Faq`, добавлен cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-help-faq-review-remediation-2026-04-16.md`.

### Archive (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- **Immutable snapshot:** `memory-bank/archive/2026-04-16T1435-create-listing-help-faq-review-remediation-2026-04-16/README.md` — post-review remediation wave по `CreateListing`/`Help`/`Faq` с snapshots reflection/ADR/R&D/cursor/tasks/progress и verify run (2 suites, 20 tests passed).

### ADR (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- **[ADR-20260416-create-listing-attributes-mixed-contract](decisions/adr-20260416-create-listing-attributes-mixed-contract.md)** — зафиксирован гибридный transport-контракт `CreateListing` attributes: integer/decimal-like значения сериализуются как `number`, а backend string-only исключения (`capacity_kg`, `shutter_count`, `plant_type`, `size`, `features`) отправляются как `string`.

### R&D (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- **2026-04-16** | `rnd-create-listing-attributes-mixed-contract-2026-04-16.md` | Сравнены 3 подхода (number-first, string-only, hybrid); выбран Option 3 — hybrid serializer + synced UI validation policy.

### Reflection (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-attributes-mixed-contract-2026-04-16.md` — закрыт mixed-type publish инцидент (`TYPE_MISMATCH`) в `CreateListing`, обновлены contract tests и добавлен cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-attributes-mixed-contract-2026-04-16.md`.

### Archive (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- **Immutable snapshot:** `memory-bank/archive/2026-04-16T1305-create-listing-attributes-mixed-contract-2026-04-16/README.md` — archived mixed-contract serialization fix для `CreateListing` (`attributes`) с snapshots reflection/ADR/R&D/cursor/tasks/progress и verify run (2 suites, 14 tests passed).

### ADR (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- **[ADR-20260416-create-listing-step5-mode-state-sync](decisions/adr-20260416-create-listing-step5-mode-state-sync.md)** — зафиксирован deterministic reconciliation для шага `Цена и контакты`: `resolveStep5ModeFromDraft(...)` синхронизирует локальный mode с `draft.options/priceAmount` и убирает drift после `preview -> back`.

### R&D (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- **2026-04-16** | `rnd-create-listing-step5-mode-state-sync-2026-04-16.md` | Сравнены 3 подхода (full derive mode, локальный reconciliation, явный `priceMode` в draft); выбран Option 2 — минимально-инвазивный deterministic resolver + regression tests.

### Reflection (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-step5-mode-state-sync-2026-04-16.md` — закрыт state-sync баг step5, добавлен regression suite `useCreateListingStepPropsVm.step5Mode.test.ts`. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-create-listing-step5-mode-state-sync-2026-04-16.md`.

### Archive (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- **Immutable snapshot:** `memory-bank/archive/2026-04-16T1230-create-listing-step5-mode-state-sync-2026-04-16/README.md` — fix state-sync drift `CreateListing` step5 с snapshots reflection/ADR/R&D/tasks/progress и verify run (3 suites, 17 tests passed).

### ADR (2026-04-16) — `create-listing-preview-vm-builder-2026-04-16`

- **[ADR-20260416-create-listing-preview-card-vm-builder](decisions/adr-20260416-create-listing-preview-card-vm-builder.md)** — зафиксирован dual-source подход для preview в `CreateListing`: full-details VM (`draftToPreviewDetailsVm`) + card-level VM (`PreviewCardViewModelBuilder`) с mode-aware price guard и независимым fallback matrix.

### R&D (2026-04-16) — `create-listing-preview-vm-builder-2026-04-16`

- **2026-04-16** | `rnd-create-listing-preview-card-vm-builder-2026-04-16.md` | Сравнены 3 подхода (расширять full-details mapper, card-level builder, full migration); выбран Option 2 — отдельный card builder + orchestration в connected.

### Reflection (2026-04-16) — `create-listing-preview-vm-builder-2026-04-16`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-preview-vm-builder-2026-04-16.md` — детерминированный preview-card pipeline (`title/price/image/seller`) + regression fix для `negotiable`, тестовое усиление unit+integration. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-create-listing-preview-vm-builder-2026-04-16.md`.

### ADR (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- **[ADR-20260415-create-listing-post-review-fixes](decisions/adr-20260415-create-listing-post-review-fixes.md)** — зафиксирован targeted post-review hardening для `CreateListing`: silent cancel media picker, mode-aware publish success branch, canonical provider wiring в hook tests, config-driven currency tabs.

### R&D (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- **2026-04-15** | `rnd-create-listing-post-review-fixes-2026-04-15.md` | Сравнены 3 подхода (rollback, targeted fixes, harness-first refactor); выбран Option 2 — targeted contract hardening + regression tests.

### Reflection (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-post-review-fixes-2026-04-15.md` — закрыты post-review regressions в `CreateListing` без rollback архитектуры; добавлен cursor proposal `memory-bank/reflection/cursor-update-proposal-create-listing-post-review-fixes-2026-04-15.md`.

### Archive (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- **Immutable snapshot:** `memory-bank/archive/2026-04-15T2345-create-listing-post-review-fixes-2026-04-15/README.md` — post-review stabilization wave для `CreateListing` с snapshots reflection/ADR/R&D/RFC-note/tasks/progress и verify run (4 suites, 42 tests passed).

### ADR (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- **[ADR-20260415-create-listing-domain-logic-runtime-guard-extensions](decisions/adr-20260415-create-listing-domain-logic-runtime-guard-extensions.md)** — закреплён follow-up runtime-hardening для `CreateListing` wizard: schema-safe option guards, empty-modal prevention, malformed media-picker payload decision contracts в domain-first модели.

### R&D (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- **2026-04-15** | `rnd-create-listing-domain-logic-runtime-guards-wave2-2026-04-15.md` | Сравнены 3 варианта guard-архитектуры (connected-only, domain-first, shared framework), выбран Option 2: domain-first guards + thin connected boundary.

### Reflection (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-domain-logic-hardening-wave2-2026-04-15.md` — post-review hardening Step2/Step3 (`CharacteristicWizard`/`MediaDocumentsWizard`), runtime-safe fallback UX и расширенные edge-case контракты. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-create-listing-domain-logic-hardening-wave2-2026-04-15.md`.

### Archive (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- **Immutable snapshot:** `memory-bank/archive/2026-04-15T2355-create-listing-domain-logic-hardening-wave2-2026-04-15/README.md` — follow-up runtime hardening Step2/Step3 (`CreateListing`) с snapshot-комплектом reflection/ADR/R&D/cursor/tasks/progress excerpts и verify run (5 suites, 35 tests passed).

### ADR (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- **[ADR-20260414-paid-services-business-logic-review](decisions/adr-20260414-paid-services-business-logic-review.md)** — закреплён flow-root observability baseline для `PaidServices`: lifecycle events `paid_services_flow.open/close` в `PaidServicesFlowStack` как обязательный минимум business-logic hardening.

### ADR (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- **[ADR-20260414-listing-display-factories-rollout-home-subcategories-favorites](decisions/adr-20260414-listing-display-factories-rollout-home-subcategories-favorites.md)** — закреплён инкрементальный rollout unified `listingDisplay` factories (`price/address/tone`) в `HomeSubcategories` и `Favorites` с backward-compatible VM shim (`images[]`, `addressText`, `promotionToneKey` + legacy fields).

### R&D (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- **2026-04-14** | `rnd-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md` | Сравнены локальные mapper helpers, массовый full-refactor и staged rollout; выбран Option 2 — централизованные domain factories + инкрементальная миграция с контрактной совместимостью.

### Reflection (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md` — зафиксирован Wave-2 rollout `listingDisplay` для `HomeSubcategories/Favorites`, test hardening и follow-up backlog (`fixture matrix`, `factories init policy`). **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`.

### Archive (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T1905-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14/README.md` — Wave-2 rollout unified `listingDisplay` factories для `HomeSubcategories/Favorites`, snapshots reflection/ADR/R&D/cursor/tasks/progress, verify tests green.

### R&D (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- **2026-04-14** | `rnd-home-performance-audit-2026-04-14.md` | Для `satib/screens/Home` выбран Option 2: balanced perf-pass (pinned lookup через `Set`, инкрементальная сборка feed VM, оптимизация single-section list path) с обязательными baseline/after метриками.
- **2026-04-14** | `rnd-listing-price-presentation-factory-2026-04-14.md` | Расширен R&D scope на `HomeSubcategories/Favorites`: выбран Option 2 — унификация через `listingDisplay` factories с backward-compatible VM (`images[]/addressText/promotionToneKey` + legacy shim).
- **2026-04-14** | `rnd-listing-price-presentation-factory-2026-04-14.md` | Зафиксирован Option 2: `price mode label` и `tone -> color token` только через фабрики `domain/listingDisplay`, без UI-дублей в карточках.
- **2026-04-14** | `rnd-paid-services-business-logic-review-2026-04-14.md` | Сравнены 3 уровня observability hardening (без root-логов / open-close baseline / full step telemetry), выбран инкрементный Option 2 (open/close baseline + follow-up на step transitions).

### Reflection (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-business-logic-review-2026-04-14.md` — полный цикл review-артефактов (checklist/fix-plan/report), flow lifecycle telemetry hardening и follow-up backlog на route-step observability. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-business-logic-review-2026-04-14.md`.

### Archive (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T2348-paid-services-business-logic-review-2026-04-14/README.md` — business-logic review для `PaidServices` с lifecycle telemetry hardening (`paid_services_flow.open/close`) и snapshot-комплектом reflection/ADR/R&D/cursor/review/tasks/progress.

### ADR (2026-04-14) — `paid-services-packages-business-logic-review-2026-04-14`

- **[ADR-20260414-paid-services-packages-business-logic-review](decisions/adr-20260414-paid-services-packages-business-logic-review.md)** — закреплены contracts `copy/customStyles/stateModel` для `PaidServicesPackages`, перенос style-layer в `useCustomStyle`, расширение fixture/view/connected test coverage.

### R&D (2026-04-14) — `paid-services-packages-business-logic-review-2026-04-14`

- **2026-04-14** | `rnd-paid-services-packages-business-logic-review-2026-04-14.md` | Сравнены 3 подхода (точечные фиксы, полный рефактор, контрактное выравнивание), выбран Option 3 — contract alignment + тестовое усиление.

### Reflection (2026-04-14) — `paid-services-packages-business-logic-review-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-packages-business-logic-review-2026-04-14.md` — checklist/fix-plan/review, внедрение contracts, fixture+screen tests, verification green. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-packages-business-logic-review-2026-04-14.md`.

### ADR (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- **[ADR-20260414-paid-services-promotion-full-component-cosmos-tests](decisions/adr-20260414-paid-services-promotion-full-component-cosmos-tests.md)** — закреплён подход full fixture/test hardening для `PaidServicesPromotion`: render-based fixture smoke, восстановление stepper subtitle contract, C-level screen coverage.

### R&D (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- **2026-04-14** | `rnd-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md` | Сравнены 3 варианта (existence-only fixtures, render-based smoke + C-level tests, visual snapshots), выбран балансный вариант с render-based smoke и поведением.
- **2026-04-14** | `rnd-triple-split-component-colocation-cosmos-tests-logging-2026-04-14.md` | Для экранной/компонентной архитектуры закреплён Option 2: Triple Split + строгая колокация + Cosmos fixtures + A/B/C тестовая матрица + структурированное безопасное логирование.

### Reflection (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md` — full testability pass, code-review fixes, feature suite verification. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md`.

### Archive (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T2359-paid-services-promotion-full-component-cosmos-tests-2026-04-14/README.md` — full fixture + C-level test hardening for `PaidServicesPromotion`, restored stepper subtitle render contract, snapshots reflection/ADR/R&D/cursor/tasks/progress.

### ADR (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- **[ADR-20260414-paid-services-promotion-config-hardening](decisions/adr-20260414-paid-services-promotion-config-hardening.md)** — hardening `PaidServicesPromotion` через factory/config/customText boundary, locale-aware plural runtime и strict typed label mappings.

### R&D (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- **2026-04-14** | `rnd-paid-services-promotion-config-hardening-2026-04-14.md` | Сравнены 3 подхода (hardcode, Lingui macro in config, externalized deps), выбран вариант с externalized i18n deps и presenter boundary.

### Reflection (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-promotion-config-hardening-2026-04-14.md` — presenter/config/customText hardening, plural edge-cases, hook-level test coverage. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-config-hardening-2026-04-14.md`.

### Archive (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T1233-paid-services-promotion-config-hardening-2026-04-14/README.md` — hardening `PaidServicesPromotion` config/presenter/customText, plural/runtime safety, hook-level test verification, snapshots reflection/ADR/R&D/cursor/tasks/progress.

### ADR (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- **[ADR-20260414-paid-services-promotion-preview-global-organism](decisions/adr-20260414-paid-services-promotion-preview-global-organism.md)** — перенос `PaidServicesPromotionPreview*` в global organism с triple split и нейтральной model-границей вместо зависимостей от `screens/...`.

### R&D (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- **2026-04-14** | `rnd-paid-services-promotion-preview-global-organism-2026-04-14.md` | Сравнены 3 варианта (оставить в screen / минимальный перенос / полный redesign), выбран минимальный перенос как лучший баланс риска и переиспользования.

### Reflection (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-promotion-preview-global-organism-2026-04-14.md` — global organism migration, typed API hardening, no-mock integration test. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-preview-global-organism-2026-04-14.md`.

### Archive (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T1201-paid-services-promotion-preview-global-organism-2026-04-14/README.md` — перенос preview в global organism, triple split, typed model boundary, screen integration guard, snapshots reflection/ADR/R&D/cursor/tasks/progress в архивной папке.

### Reflection (2026-04-14) — `paid-services-top-days-modal-wrapper-alignment-2026-04-14`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md` — `TopDaysModal` мигрирован на `ModalWrapper` + `ModalAppHeader`; backdrop-close тест централизован в `wrapper.modal.test.tsx`, добавлен `modal-wrapper-backdrop` testID на инфраструктурный backdrop. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md`.

### Archive (2026-04-14) — `paid-services-top-days-modal-wrapper-alignment-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T0330-paid-services-top-days-modal-wrapper-alignment-2026-04-14/README.md` — выравнивание `TopDaysModal` на `ModalWrapper`/`ModalAppHeader`, централизация backdrop-close теста, snapshots reflection/cursor/tasks/progress в архивной папке.

### Archive (2026-04-14) — `locales-untranslated-keys-translation-2026-04-14`

- **Immutable snapshot:** `memory-bank/archive/2026-04-14T0145-locales-untranslated-keys-translation-2026-04-14/README.md` — закрытие missing переводов в `satib/locales/*.json`, snapshots reflection/cursor/tasks/progress в архивной папке.

### Reflection (2026-04-14) — `locales-untranslated-keys-translation-2026-04-14`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-locales-untranslated-keys-translation-2026-04-14.md` — закрытие missing переводов в `satib/locales/*.json` (включая id-as-translation кейсы), синхронизация `*.js` через `lingui compile`, итоговый completeness-check по локалям = 0. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-locales-untranslated-keys-translation-2026-04-14.md`.

### Archive (2026-04-13) — `paid-services-promotion-step1-modals-locale-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/README.md` — TopDaysModal, домен пакетов, Lingui, Jest; snapshots reflection/ADR/R&D/cursor/tasks/progress в той же папке. Канон ADR/R&D/reflection остаётся в `memory-bank/`.

### Archive (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T2325-paid-services-flow-context-promotion-calculator-2026-04-13/README.md` — in-memory flow Context+reducer, калькулятор применённых услуг, organisms на Promotion; snapshots reflection/ADR/R&D/cursor/tasks/progress в той же папке.

### ADR (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- **[ADR-20260413-paid-services-flow-in-memory-context](decisions/adr-20260413-paid-services-flow-in-memory-context.md)** — черновик многошагового флоу Paid Services: `PaidServicesFlowProvider` + `useReducer` на корне группы стеков; калькулятор как чистая проекция state.

### R&D (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- **2026-04-13** | `rnd-paid-services-flow-state-and-ui-layering-2026-04-13.md` | Сравнены params vs store vs Context и варианты размещения organisms относительно `screens/`; рекомендован Context+reducer и последующий cleanup зависимостей UI.

### Reflection (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-flow-context-promotion-calculator-2026-04-13.md` — flow state, калькулятор, тесты, техдолг Organisms→screens. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-flow-context-promotion-calculator-2026-04-13.md`.

### ADR (2026-04-13) — `paid-services-promotion-step1-modals-locale-2026-04-13`

- **[ADR-20260413-paid-services-promotion-top-days-modal-and-options](decisions/adr-20260413-paid-services-promotion-top-days-modal-and-options.md)** — выбор длительности «в топ» через `Modal` + карточки, каталог пакетов в `promotionDraft`, открытие только по строке дней, сброс `pendingTopDays` при dismiss.

### R&D (2026-04-13) — `paid-services-promotion-step1-modals-locale-2026-04-13`

- **2026-04-13** | `rnd-paid-services-promotion-top-days-modal-stacking-2026-04-13.md` | Сравнены overlay vs RN `Modal` vs bottom-sheet lib; выбран `Modal` для надёжного stacking над tab bar.

### Reflection (2026-04-13) — `paid-services-promotion-step1-modals-locale-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-promotion-step1-modals-locale-2026-04-13.md` — TopDays flow, Lingui, тесты, риски мок-цен и interim локалей. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-step1-modals-locale-2026-04-13.md`.

### Reflection (2026-04-13) — `paid-services-promotion-icons-toggle-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-paid-services-promotion-icons-toggle-2026-04-13.md` — единые Figma-глифы продвижения + `SmoothToggleSwitch`; отдельный ADR не заводился (Level 1). **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-icons-toggle-2026-04-13.md`.

### ADR (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- **[ADR-20260413-create-listing-map-shell-osm-parity](decisions/adr-20260413-create-listing-map-shell-osm-parity.md)** — Step1 CreateListing переведён на `MapShell` (slot composition, `engine=auto`: Android OSM / iOS RNM), `MapsSelectWizard` оставлен как composition layer.

### ADR (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- **[ADR-20260413-create-listing-step1-osm-reverse-geocode-priority](decisions/adr-20260413-create-listing-step1-osm-reverse-geocode-priority.md)** — Step1 reverse geocode policy зафиксирован как `OSM -> expo-location -> coordinates fallback` с in-memory cache (TTL 5 минут), чтобы убрать `Mock ...` label и стабилизировать Android UX.

### R&D (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- **2026-04-13** | `rnd-create-listing-step1-osm-reverse-geocode-2026-04-13.md` | Сравнены 3 подхода; выбран OSM-first ladder как fastest-safe улучшение UX с контролируемыми рисками.

### Reflection (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-step1-osm-reverse-geocode-2026-04-13.md` — устранён runtime mock fallback, добавлен multi-provider reverse geocode и cache; follow-up вынесены в backlog (`telemetry ladder`, shared map geocode service).

### Archive (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T2140-create-listing-step1-osm-reverse-geocode-2026-04-13/README.md` — OSM-first reverse geocode policy в Step1, cache TTL, snapshots reflection/ADR/R&D/cursor/tasks/progress.

### R&D (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- **2026-04-13** | `rnd-create-listing-map-shell-osm-parity-2026-04-13.md` | Сравнены 3 подхода; выбран `MapShell + auto-engine` как баланс delivery speed и архитектурной устойчивости.

### Reflection (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-map-shell-osm-parity-2026-04-13.md` — внедрён MapShell, закрыты Step3 contrast fixes и missing translations; follow-up вынесены в backlog (Android no-key e2e, Cosmos matrix, locales cleanup, tile resilience).

### Archive (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1945-create-listing-map-shell-osm-parity-2026-04-13/README.md` — MapShell OSM parity, snapshots reflection/ADR/R&D/cursor/tasks/progress/spec/plan.

### Reflection (2026-04-13) — `ui-polish-profile-menu-create-listing-modals-2026-04-13`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-ui-polish-profile-menu-create-listing-modals-2026-04-13.md` — точечный UI-polish по `Profile/Menu/CreateListing` (separators, modal spacing/width, media tile badges/remove contrast + cover badge). **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-ui-polish-profile-menu-create-listing-modals-2026-04-13.md`.

### Archive (2026-04-13) — `ui-polish-profile-menu-create-listing-modals-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1855-ui-polish-profile-menu-create-listing-modals-2026-04-13/README.md` — Level 1 UI-polish пакет (Profile/Menu/CreateListing modals/media tiles), snapshot-excerpts tasks/progress + reflection reference.

### ADR (2026-04-13) — `home-critical-first-loading-2026-04-13`

- **[ADR-20260413-home-critical-first-loading-and-swr](decisions/adr-20260413-home-critical-first-loading-and-swr.md)** — `Home`: переход на critical-first загрузку и SWR cache-first policy (убран waterfall `categories -> ads`, фоновый refetch без блокирующего loading при наличии данных).

### R&D (2026-04-13) — `home-critical-first-loading-2026-04-13`

- **2026-04-13** | `rnd-home-critical-first-loading-2026-04-13.md` | Сравнены 3 подхода; выбран Option 3 (critical-first + SWR) как лучший баланс UX/perf/рисков.

### Reflection (2026-04-13) — `home-critical-first-loading-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-home-critical-first-loading-2026-04-13.md` — ускорено появление контента на `Home`, повторный вход стал cache-first; follow-up: observability + SWR policy hardening.

### Archive (2026-04-13) — `home-critical-first-loading-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T2230-home-critical-first-loading-2026-04-13/README.md` — critical-first + SWR на `Home`, тестовый verify `screens/Home --no-cache` (19 suites, 115 tests), snapshots reflection/ADR/R&D/cursor/tasks/progress/spec/plan.

### Reflection (2026-04-13) — `my-wallet-hide-bottom-tabs-2026-04-13`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-my-wallet-hide-bottom-tabs-2026-04-13.md` — экран `MyWallet` скрывает нижний tab bar на фокусе через каноничный `useBottomTabsVisibility` + `useFocusEffect`; возврат таб-бара выполняется в cleanup. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-my-wallet-hide-bottom-tabs-2026-04-13.md`.

### Archive (2026-04-13) — `my-wallet-hide-bottom-tabs-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1827-my-wallet-hide-bottom-tabs-2026-04-13/README.md` — скрытие таб-бара на `MyWallet` через focus lifecycle (`useFocusEffect`) и `bottomTabsVisibilityLock`; снапшоты reflection/cursor/tasks/progress.

### ADR (2026-04-13) — `firebase-disable-runtime-safe-navigation-2026-04-13`

- **[ADR-20260413-firebase-disable-runtime-safe-navigation](decisions/adr-20260413-firebase-disable-runtime-safe-navigation.md)** — полный decommission Firebase в `satib` (deps/plugins/gradle/runtime/tests) + стандарт per-screen `withRuntimeSafeScreen` в навигации.

### R&D (2026-04-13) — `firebase-disable-runtime-safe-navigation-2026-04-13`

- **2026-04-13** | `rnd-firebase-disable-runtime-safe-navigation-2026-04-13.md` | Сравнены 3 подхода; выбран Approach 2: full vertical decommission + единый runtime-safe navigation pattern.

### Reflection (2026-04-13) — `firebase-disable-runtime-safe-navigation-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-firebase-disable-runtime-safe-navigation-2026-04-13.md` — Firebase отключён полностью; guard-обёртки навигации унифицированы; follow-up вынесены в backlog (CI guard + log export diagnostics).

### ADR (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- **[ADR-20260413-create-listing-android-map-crash-osm-fallback](decisions/adr-20260413-create-listing-android-map-crash-osm-fallback.md)** — CreateListing Step1 на Android: guard по Google key + fallback-ветка без provider mount + runtime-safe block + telemetry событий map engine/fallback.

### R&D (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- **2026-04-13** | `rnd-create-listing-android-map-crash-osm-2026-04-13.md` | Сравнены 3 подхода; выбран Option 2 (guard + runtime-safe fallback + logs) как минимально рискованный путь для быстрого снятия crash.

### Reflection (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- **Reflection:** `memory-bank/reflection/reflection-create-listing-android-map-crash-osm-2026-04-13.md` — Android crash в Step1 устранён без блокировки flow; зафиксированы follow-up: полноценный OSM parity и Android no-key e2e smoke.

### Archive (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1915-create-listing-android-map-crash-osm-2026-04-13/README.md` — guard выбора map engine на Android без Google key + runtime-safe fallback + telemetry; snapshots reflection/ADR/R&D/cursor/tasks/progress/design/plan.

### Reflection (2026-04-13) — `favorites-theme-background-consistency-2026-04-13`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-favorites-theme-background-consistency-2026-04-13.md` — `Favorites` выровнен с `Home` по canvas-токену `backgroundSurface` для root/list/empty/footer-spacer, устранён нижний safe-area «серый хвост». **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-favorites-theme-background-consistency-2026-04-13.md`.

### Archive (2026-04-13) — `favorites-theme-background-consistency-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1810-favorites-theme-background-consistency-2026-04-13/README.md` — unified `backgroundSurface` для `Favorites` (root/list/empty/footer-spacer), проверка Jest `screens/Favorites/*`.

### ADR (2026-04-13) — `android-prebuild-package-hardening-2026-04-13`

- **[ADR-20260413-android-prebuild-package-hardening](decisions/adr-20260413-android-prebuild-package-hardening.md)** — фикс package drift (`com.helloworld`) в Android release pipeline через Expo plugin hardening + targeted Gradle hook + verify gate + CI workflow.

### R&D (2026-04-13) — `android-prebuild-package-hardening-2026-04-13`

- **2026-04-13** | `rnd-android-prebuild-package-hardening-2026-04-13.md` | Сравнены 3 подхода; выбран Option 2 (plugin + verify + CI) как единственный repeatable путь без ручного patch generated Java.

### Archive (2026-04-13) — `android-prebuild-package-hardening-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1817-android-prebuild-package-hardening-2026-04-13/README.md` — plugin hardening + verify gate + CI workflow, снапшоты reflection/ADR/R&D/cursor/tasks/progress.

### Reflection (2026-04-13) — `create-listing-category-picker-keyboard-dismiss-2026-04-13`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-create-listing-category-picker-keyboard-dismiss-2026-04-13.md` — точечный keyboard UX fix в Create Listing Step0: `Keyboard.dismiss()` на `onPickComplete` в picker-модалке + `blurOnSubmit`/`returnKeyType='done'` в поле заголовка.

### Archive (2026-04-13) — `create-listing-category-picker-keyboard-dismiss-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1755-create-listing-category-picker-keyboard-dismiss-2026-04-13/README.md` — keyboard dismiss в picker + blur on submit для заголовка, snapshots reflection/cursor/tasks/progress.

### R&D (2026-04-13) — `home-listing-promo-pill-badge-molecule-2026-04-13`

- **2026-04-13** | `rnd-home-listing-promo-pill-badge-molecule-2026-04-13.md` | Промо-bейдж листинга: рекомендован **Option 2** — молекула по VM (`label` + `iconKind` + цвета из темы); исправить несоответствие «Топ vs молния» при имплементации; бизнес/обложка — отдельные пресеты или существующие компоненты без сливов с `ImageCornerBadge` без ADR.

### ADR (2026-04-13) — `favorites-server-list-local-so-2026-04-13`

- **[ADR-20260413-favorites-list-pinned-filter](decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md)** — экран «Избранное»: серверные строки из `listFavorites` показываются только при пересечении с **`pinnedPaymosIds`**; **`serverIds`** для хвоста paymos — из полного кэша списка.

### ADR (2026-04-13) — `runtime-safe-logger-session-2026-04-13`

- **[ADR-20260413-runtime-safe-logger-session-pipeline](decisions/adr-20260413-runtime-safe-logger-session-pipeline.md)** — runtime-safe wrappers (screen/block), единый `AppLogger` pipeline, startup cleanup логов, `sessionId` + `app.session.start` как граница сессии.

### R&D (2026-04-13) — `runtime-safe-logger-session-2026-04-13`

- **2026-04-13** | `rnd-runtime-safe-logger-session-pipeline-2026-04-13.md` | Сравнены 3 подхода; рекомендован Approach 2: error boundaries + global AppLogger bridge + session-aware records.

### Archive (2026-04-13) — `runtime-safe-logger-session-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1603-runtime-safe-logger-session-2026-04-13/README.md` — runtime-safe wrappers, unified logger pipeline, startup cleanup, session-boundary logging.

### Archive (2026-04-13) — `favorites-server-list-local-so-2026-04-13`

- **Immutable snapshot:** `memory-bank/archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/README.md` — Swagger list/bulk, logout cleanup, **`test:favorites`**, UX фильтр списка по pin; снапшоты reflection/ADR/R&D/cursor + excerpts в папке архива.

### Archive (2026-04-12) — `app-bottom-tabs-typography-code-review`

- **Immutable snapshot:** `memory-bank/archive/2026-04-12T1845-app-bottom-tabs-typography-code-review-2026-04-12/README.md` — AppBottomTabs (visible, Lingui CTA, `metrics`, layout test) + Typography; снапшоты reflection/cursor + excerpts tasks/progress.

### Reflection (2026-04-12) — `app-bottom-tabs-typography-code-review`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-app-bottom-tabs-typography-code-review-2026-04-12.md` — **`metrics.ts`** как thin entry для **`TAB_BAR_HEIGHT`** / clearance / **`computeFloatingCtaLeft`**; синхронизация **`visible`**; Lingui CTA в **`AppBottomTabs.connected`**; **`useWindowDimensions`**; динамика стилей через **`useMemo` + `StyleSheet.create`**; **Typography** — без cast, probe spacing через **`s()`**. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-app-bottom-tabs-typography-code-review-2026-04-12.md`.

### Archive (2026-04-12) — `advertisement-screen-layering-review`

- **Immutable snapshot:** `memory-bank/archive/2026-04-12T1805-advertisement-screen-layering-review-2026-04-12/README.md` — VM-колбэк **`onPressListingProduct`** + **StyleSheet** в status section; снапшоты reflection/cursor + excerpts tasks/progress.

### Reflection (2026-04-12) — `advertisement-screen-layering-review`

- **Reflection (Level 1, без отдельного ADR):** `memory-bank/reflection/reflection-advertisement-screen-layering-review-2026-04-12.md` — колбэк **`onPressListingProduct`** в VM вместо **`useNavigation`** в list item; **`StyleSheet.hintRow`** в **`AdvertisementCardStatusSection`**. **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-advertisement-screen-layering-review-2026-04-12.md`.

### Archive (2026-04-12) — `satib-modal-onshow-appheader-search-style`

- **Immutable snapshot:** `memory-bank/archive/2026-04-12T2359-satib-modal-onshow-appheader-search-style-2026-04-12/README.md` — **`ModalWrapper.onShow`** lifecycle + **`AppHeaderSearchCenter`** стили; снапшоты reflection/ADR/cursor + excerpts tasks/progress.

### Archive (2026-04-12) — `satib-modal-ui-review-hardening`

- **Immutable snapshot:** `memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/README.md` — post–FS-9 / code-reviewer полировка модалки списка и AppHeader; снапшоты reflection/ADR/R&D/cursor + excerpts tasks/progress.

### ADR (2026-04-12) — `satib-modal-onshow-appheader-search-style`

- **[ADR-20260412-modal-onshow](decisions/adr-20260412-satib-modal-wrapper-onshow-open-lifecycle.md)** — `ModalWrapper.onShow`: **один вызов на открытие** (`visible` false→true); **`onShowRef`** + **`wasVisibleRef`**; без повторного вызова при смене identity колбэка при открытой модалке.

### ADR (2026-04-12) — `satib-modal-ui-review-hardening` (post–FS-9)

- **[ADR-20260412-modal-close](decisions/adr-20260412-satib-modal-close-testid-lingui-dimensions.md)** — `ModalAppHeader`: опциональный **`closeButtonTestID`** (приоритет над **`testIDPrefix`**); **`SearchableListModal`**: Lingui секций в Connected; подписка на **`Dimensions`** для **`listMaxHeight`**.

### ADR (2026-04-12) — `satib-feature-sort-unification`

- **[ADR-20260412](decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md)** — единый UI выбора сортировки: Feature `sort`, канон `SortingModalConnected` → `SearchableListModalConnected`, thin `AdvertisementSortModal`, deprecated `SortSelectWithSearch`; не отменяет ADR-20260323/20260410/20260324.

### Build (2026-04-12) — `satib-feature-sort-unification` FS-2

- **Code:** `satib/components/Feature/sort/` — types + factory/registry stub + Jest **3** tests.

### Build / docs (2026-04-12) — `satib-feature-sort-unification` (FS-0, FS-1)

- **Hub + map:** `memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`, **`modal-data-map.md`** — три sort surface; runtime **`SortingModalConnected` → `SearchableListModalConnected`**.
- **Reflection:** `memory-bank/reflection/reflection-sort-modals-as-is-2026-04-12.md` — as-is + риски для FS-2+.

### R&D (2026-04-12) — `centralized-sort-choice-modal-architecture`

- **R&D:** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md` — **conclusion:** **Option 2** (общий тип опций + канон `SortingModal` с leading/иконками; `AdvertisementSortModal` сжать до пресета; Payments: `SortSelectWithSearch` → bottom sheet; маппинг sort в Connected, без глобального Context).

### Archive (2026-04-12) — `cta-button-molecule-factories`

- **Archive:** `memory-bank/archive/2026-04-12T2220-cta-button-molecule-factories-2026-04-12/README.md` — Level 1; снапшоты reflection/cursor/tasks/progress; ADR не добавлялся (**ADR-20260325** / **ADR-20260326** — канон CTA).

### Reflection (2026-04-12) — `cta-button-molecule-factories`

- **Reflection:** `memory-bank/reflection/reflection-cta-button-molecule-factories-2026-04-12.md` — Level 1; фабрики + консолидация типов + DRY a11y/disabled; отдельный ADR не создан (решения зафиксированы в reflection; канон UI — **ADR-20260325** CTA UI kit).

### R&D (2026-04-12) — `home-subcategories-sort-modal-product-backend`

- **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md` — **conclusion:** **Option A** (серверный `sort` + расширение enum для цены; «Популярные» — уточнить с API); быстрый фикс несоответствия подписей «алфавит» vs `date_*` в `useHomeCustomText`.

### R&D (2026-04-12) — `menu-location-picker-local-filter-ads`

- **R&D:** `memory-bank/creative/rnd-menu-location-picker-local-filter-ads-2026-04-12.md` — **conclusion:** **Option 1** (API-иерархия + AsyncStorage + typed query/queryKey); **Option 2** как временный мост через `location` string до согласования OpenAPI.

### Reflection (2026-04-12) — `menu-subcategory-navigate-home-subcategories`

- **Reflection:** `memory-bank/reflection/reflection-menu-subcategory-navigate-home-subcategories-2026-04-12.md` — Level 1; helper **`navigateToHomeSubcategoriesFromMenu`** + unit-тесты; UX **Back** после смены таба — в **Backlog** `[discovered-by: reflect]`.

### R&D (2026-04-12) — `menu-subcategory-show-ads-to-home-subcategories`

- **R&D:** `memory-bank/creative/rnd-menu-subcategory-show-ads-to-home-subcategories-2026-04-12.md` — **conclusion:** **Option 1** — отдельный helper `navigateToHomeSubcategoriesFromMenu` (зеркало `navigateToHomeCategoryFiltersFromMenu`); **`subcategoryId` → `categoryId`**, **`subcategoryTitle` → `title`**.

### RFC sync (2026-04-12) — `marketing-requisites-map-yamaps-2026-04-12`

- **RFC:** `memory-bank/rfc/rfc-marketing-requisites-map-yamaps-2026-04-12.md` — канон для **MRM-1…MRM-8**; **Document links** + **Sync patch**; **hub:** `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/README.md`.

### R&D (2026-04-12) — `requisites-marketing-map-yamaps-address-marker`

- **R&D:** `memory-bank/creative/rnd-requisites-marketing-map-yamaps-address-marker-2026-04-12.md` — **conclusion:** **Option 1** — read-only **`react-native-yamap`** + маркер по **`lat`/`lng`**; координаты предпочтительно с **бэкенда/CMS**; при отсутствии данных — текущая заглушка **`MarketingMapBlock`**; **Option 3** (static map) — запасной путь при проблемах со вложенным скроллом.

### Reflection (2026-04-12) — `menu-language-row-trailing-locale`

- **Reflection:** `memory-bank/reflection/reflection-menu-language-row-trailing-locale-2026-04-12.md` — Level 1; trailing locale через **`SettingsActionRow.value`** + **`locale`** в deps; новый ADR не требуется.

### R&D (2026-04-12) — `menu-language-row-trailing-locale`

- **R&D:** `memory-bank/creative/rnd-menu-language-row-trailing-locale-2026-04-12.md` — **conclusion:** Option 1 — использовать **`value`** в **`SettingsActionRow`** (код локали `RU`/`UZ`/…), держать **`locale`** в deps **`blocks`**; Option 3 (muted value) — опциональный polish.

### Process (2026-04-11) — `color-theme-accessibility-skill-device-phase`

- **Reflection:** `memory-bank/reflection/reflection-color-theme-accessibility-skill-device-phase-2026-04-11.md` — в скилле **`.cursor/skills/color-theme-accessibility-review/SKILL.md`** закреплена **фаза 4 — Devices** (мультидевайс / паритет iOS/Android после палитры и молекул). Отдельный ADR не создавался (Level 1).
- **Archive:** `memory-bank/archive/2026-04-11T2125-color-theme-accessibility-skill-device-phase-2026-04-11/README.md` — иммутабельный снапшот задачи (Level 1).

### R&D (2026-04-11) — `lingui-locale-realtime-reactivity`

- **R&D:** `memory-bank/creative/rnd-lingui-locale-realtime-reactivity-2026-04-11.md` — **conclusion:** Option 1 — во всех мемоизированных блоках с вызовами `i18n._` добавить **`i18n.locale`** (или `locale` из `LanguageContext`) в deps вместо одного только стабильного `[i18n]`; Option 2 — опциональный DX-хук/обёртка для новых фич; Option 3 (`key={locale}` на всём `I18nProvider`) — не целевой путь из‑за UX/perf.

### ADR (2026-04-11) — Lingui memo deps + locale signal

- **[ADR-20260411-lingui-memo-locale](decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md)** — В мемо с Lingui обязателен сигнал **`i18n.locale`**; хелпер **`linguiMemoDeps(i18n)`** для DX; документация в **`systemPatterns.md`**.

### Archive (2026-04-11) — `lingui-locale-realtime-reactivity`

- **Immutable snapshot:** `memory-bank/archive/2026-04-11T2100-lingui-locale-realtime-reactivity-2026-04-11/README.md`

### R&D (2026-04-11) — `android-details-ui-parity`

- **R&D:** `memory-bank/creative/rnd-android-details-ui-parity-2026-04-11.md` — **conclusion:** единый **SVG + токены Restyle** вместо SF Symbols без Android-пары; отдельные токены для интерактивной строки отзывов и CTA (см. ADR).

### ADR (2026-04-11) — Listing Details UI tokens

- **[ADR-20260411-listing-details-ui-tokens](decisions/adr-20260411-listing-details-ui-tokens.md)** — Звёзды через SVG-молекулу; **`listingDetailsStarOff`** → secondary; **`listingDetailsReviewsInteractiveLabel`** без обязательного link-blue; CTA отзыва на читаемой подложке.

### Archive (2026-04-11) — `android-details-ui-parity`

- **Immutable snapshot:** `memory-bank/archive/2026-04-11T2115-android-details-ui-parity-2026-04-11/README.md`

### R&D (2026-04-11) — `android-16kb-page-size-elf-alignment-expo-rn`

- **R&D:** `memory-bank/creative/rnd-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md` — **conclusion:** Option 1 (AGP/NDK/Expo SDK + обновления нативных пакетов) как база; Option 2 (инвентаризация `.so` + патчи/форки) для хвостов; Option 3 (только compatible mode) — не целевой путь из‑за Play/качества.

### Archive (2026-04-10) — `crystal-theme-nav-canvas-contacts-a11y-2026-04-10`

- **Immutable snapshot:** `memory-bank/archive/2026-04-10T1840-crystal-theme-nav-canvas-contacts-a11y-2026-04-10/README.md` (копии reflection/ADR/R&D/cursor + excerpts). Канонический ADR: `memory-bank/decisions/adr-20260410-crystal-theme-navigation-canvas-alignment.md`.

### ADR (2026-04-10) — Crystal navigation canvas alignment

- **[ADR-20260410-crystal-nav-canvas](decisions/adr-20260410-crystal-theme-navigation-canvas-alignment.md)** — Канвас native-stack и корня приложения: **`backgroundRegular`** из Restyle вместо **`HOME_HEADER_CHROME_BG`**; **`ThemedAppShell`** в `AppWrapper`; усиление **`PhoneField`** через **`lightColor`/`darkColor`**; маркетинг контактов на **`marketingContacts*`** токенах.

### R&D (2026-04-11) — `react-native-bootsplash-splash-launch-screen`

- **R&D:** `memory-bank/creative/rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md` — **conclusion:** Option 1 (остаться на `expo-splash-screen`) по умолчанию; Option 2 (`react-native-bootsplash`) — только при явной потребности в fade/CLI-нативе и только через spike **SS-B1** + ADR при принятии.

### R&D (2026-04-10) — `easyappicon-notification-splash-prelaunch-android-ios`

- **R&D:** `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md` — **conclusion:** Option 1 (Expo-first): обновить `icon`/`splash`/`adaptiveIcon` из мастер-ассетов; для Android push задать `expo-notifications` plugin props с **отдельным** монохромным `notification-icon.png`; копирование полного easyappicon `mipmap` (Option 2) — только если нужен пиксель-паритет с webp-экспортом.
- **Update (2026-04-11):** addendum в том же файле — маппинг `easyappicon-icons-1775839689644` → `satib/assets/images` + `app.config.ts`; подтверждено отсутствие `satib/ios|android` в git (CNG); iOS notification = app icon; prelaunch = `expo-splash-screen` + `useFontLoader`.

### R&D (2026-04-10) — `category-filters-map-picker-geocode-reverse-pin-flow`

- **R&D:** `memory-bank/creative/rnd-category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10.md` — **conclusion:** Option 2 — вынести geocode/reverse flow в `core/maps/fabric` через `MapGeocodePort` + `MapPinFlow` orchestration, сохранить `PinController` как SoT для фокуса/nearest, использовать fallback origin = viewport center при недоступной геолокации.
- **Update:** дополнен блок map controls (`Zoom in` / `Zoom out` / `Моя точка`) — рекомендован Option B: единый `MapCameraControlsPort` в fabric; кнопка "Моя точка" центрирует на текущем pin (`centerOnPin`), а не на device GPS.
- **Update:** дополнен блок reverse geocoding "текущие координаты -> адрес" — рекомендован Option B: provider-backed `reverseByCoordinate` + fallback `city-by-bounds` и финальный fallback `Точка: lat,lng`.
- **Update:** дополнен блок top search bar (`back + input + filter`) — рекомендован Option B: `MapPinFlowMode` (`search-by-address|pick-by-pin|my-location`) + `MapTopBarVm` из connected; input всегда синхронизирован с `resolvedAddress` текущего пина, с fallback `Точка: lat,lng`.
- **Update:** дополнен блок staged-поиска адреса (`city -> address`) + нижняя CTA: рекомендован Option B — staged search session (`idle|city-resolved|address-resolved`), где CTA отображает reverse-geocode label текущего пина и по tap открывает modal режимов/категорий.

### R&D (2026-04-10) — `category-filters-map-picker-pin-fabric-preliminary-models`

- **R&D:** `memory-bank/creative/rnd-category-filters-map-picker-pin-fabric-preliminary-models-2026-04-10.md` — **conclusion:** Option 2 — stateful `PinController` в `core/maps/fabric` (events/selectors + pure pin-domain functions) для кластеризации, focus-переходов, coordinate lookup (tolerance), nearest N (3/5/7/8) без зависимости от новых backend endpoints.

### R&D (2026-04-10) — `payments-search-sort-modal-local-backend-validation`

- **R&D:** `memory-bank/creative/rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md` — **conclusion:** Option 2 (гибрид) — backend-validated сортировка `new/old` через `order=asc|desc` + расширенный локальный поиск в `PaymentsSearchModal` (сумма, дата, платежка, товар) + явная индикация активных критериев на экране.

### Reflect (2026-04-10) — `payments-search-sort-modal-local-backend-validation`

- **Reflection:** `memory-bank/reflection/reflection-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-payments-search-sort-modal-local-backend-validation-2026-04-10.md`

### Reflect (2026-04-10) — `category-filters-map-picker-validation`

- **Reflection:** `memory-bank/reflection/reflection-category-filters-map-picker-validation-2026-04-10.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-category-filters-map-picker-validation-2026-04-10.md`
- **ADR:** отдельный ADR не создавался (Level 1 bugfix; решение зафиксировано в reflection/progress).

### Archive (2026-04-10) — `payments-search-sort-modal-local-backend-validation`

- **Archive:** `memory-bank/archive/2026-04-10T1700-payments-search-sort-modal-local-backend-validation-2026-04-10/README.md` — immutable snapshot (reflection, R&D, cursor proposal, tasks/progress excerpts).

### R&D (2026-04-10) — `chat-unblock-composer-archive`

- **R&D:** `memory-bank/creative/rnd-chat-unblock-composer-archive-2026-04-10.md` — **conclusion:** целевой SoT — поле **`blockedByMe`** (или эквивалент) в **`ChatListItemDto`** + маппинг в UI; до бэкенда — переходный **React Query cache** после block/unblock; меню Block↔Unblock; композер только если не `blockedByMe`; архив после блока — **отдельная CTA** (не автоматически), пока продукт не решит иначе; при send 403/409 “user blocked” — модалка с CTA **«Разблокировать»**; для entry-point `Details / Спросить у продавца` рекомендована управляемая модалка (вместо `Alert`) с action **«Разблокировать и отправить»**; canonical unblock request по swagger: **`DELETE /serverApi/chats/{id}/block`** (200: `blocked=false`); отдельный GET статуса блокировки не нужен при наличии поля в DTO.

### R&D (2026-04-10) — `chat-dialog-messages-incremental-search`

- **R&D:** `memory-bank/creative/rnd-chat-dialog-messages-incremental-search-2026-04-10.md` — **conclusion:** v1 — основной infinite query без `search` в `queryKey`; совпадения локально по `flatMessages`; UI списка в модалке; jump через `scrollToIndex` + `onScrollToIndexFailed`; v2 — отдельный debounced server search только для выдачи модалки.

### R&D (2026-04-10) — `chats-my-messages-screen-states`

- **R&D:** `memory-bank/creative/rnd-chats-my-messages-screen-states-2026-04-10.md` — **conclusion:** матрица состояний хаба «Мои сообщения» = код (`Chats` + модалки + `ChatListItem`) + gap-лист: нет empty/loading на списке, ошибка списка в основном в модалке поиска, unread badge бинарный.

### ADR (2026-04-10) — listing publish partial merge + ad-blocked UX

- [ADR-20260410-listing-publish-partial-merge-and-ad-blocked-ux](decisions/adr-20260410-listing-publish-partial-merge-and-ad-blocked-ux.md) — `blocked_upload_partial` возвращает **`mergedUploadedById`**; publish state хранит **`persistHttpStatus`**; UX 403 «заблокировано» через **`StatusModal`** + **`isAdBlockedApiError`** (2026-04-10)

### Build (2026-04-10) — FU-PERSIST-1 (partial upload + PATCH)

- **Shipped:** `usePublishListing` — update/republish при **`blocked_upload_partial`** → **`runPersistTail`**; **`retryFailed`** — то же; **`buildUpdateAdDtoFromDraft`** — best-effort **`photoOrder`**; Lingui toast; тесты + extract/compile. **RFC:** `rfc-files-upload-images-2026-04-08.md` **FU-PERSIST-1** **[x]**.

### Sync RFC (2026-04-10) — `files-upload-images-2026-04-08` (link graph + OpenAPI ads)

- **RFC:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` — **Document links** / **Scope** / § **Response shape** (`ad-image`); § **OpenAPI ads**; § **Product priority**; микротаска **FU-PERSIST-1** / **AC7** (закрыто **`/build` 2026-04-10**); перекрёстная ссылка **ADR-20260410**; индекс **`rfc.md`**.
- **Handoff:** `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md` — блок **OpenAPI (ads)** + продуктовое правило omit при падении upload.

### R&D (2026-04-10) — `files-upload-ad-image-response-id-vs-url`

- **R&D:** `memory-bank/creative/rnd-files-upload-ad-image-response-id-vs-url-2026-04-10.md` — **conclusion:** целевое состояние — backend в ответе upload для `ad-image`/`review-image` отдаёт `id` (RFC `rfc-files-upload-images-2026-04-08`); до фикса API — короткий spike: извлечение id из `url` только если бэкенд подтвердит эквивалентность с `photoOrder`; surrogate `id := url` для объявлений без контракта — не рекомендовано.

### R&D (2026-04-10) — `create-listing-edit-update-backend-sync`

- **R&D:** `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md` — **conclusion:** приоритет Option 1 (баг `retryFailed` без `runListingAdPersistPhase`; гард `cityName`/UZ|TJ; семантика пустого `photoOrder`); Option 2 `getAdDetails` из backlog MA-RP; Option 3 — контракт ответа PATCH при тихих 200.

### Build (2026-04-10) — `home-subcategories-sort-toolbar-active-indicator`

- **Shipped:** toolbar sort CTA — `rightSlot` + `SortToolbarActiveDot` (`testID` `home-subcategories-sort-active-indicator`); `reset` → `null`; pure `isHomeSubcategoriesSortAppliedToQuery` + Jest; Cosmos `WithProviders` обёрнут в `AppRestyleProvider`.

### R&D (2026-04-10) — `home-subcategories-sort-toolbar-active-indicator`

- **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md` — **conclusion:** индикатор «сортировка применена» = `sortId` даёт ненулевой backend sort (`new`/`old`); v1 — флаг из Connected + композиция (`CtaButton` `rightSlot` или смена variant); при массовом reuse toolbar — опционально расширить `CtaButton`; при сбросе в UI-state — `null`, не строка `reset`.

### R&D (2026-04-10) — `home-listings-sort-filter-backend-validation`

- **R&D:** `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md` — **conclusion:** Option 1 — канонические query-параметры + OpenAPI enum + HTTP 400 с structured error; sort/filter в React Query keys для курсорных лент; Option 3 (capabilities endpoint) — если опции зависят от категории; ADR-20260323 остаётся про исторический client-sort для локального каталога, не противоречит серверному канону для `searchAds`.

### ADR (2026-04-10) — `search-ads-list-query-validation`

- **ADR:** [ADR-20260410-search-ads-list-query-validation](decisions/adr-20260410-search-ads-list-query-validation.md) — публичные курсорные ленты (`GET /search/ads`, при согласовании `GET /ads`): канон sort/filter в query + OpenAPI + серверная валидация и 400; на клиенте полный набор параметров в React Query `queryKey`; опционально capabilities-endpoint позже; ADR-20260323 сохраняет зону `Advertisement`/локальный каталог.

### Archive (2026-04-10) — batch: LIST-IND + LIST + CL-US

- **Archives:** `memory-bank/archive/2026-04-10T1600-home-subcategories-sort-toolbar-active-indicator-2026-04-10/README.md` · `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md` · `memory-bank/archive/2026-04-10T1630-create-listing-edit-update-backend-sync-2026-04-10/README.md` — снапшоты reflection / ADR / R&D / handoff / RFC / tasks excerpt / progress excerpt.

### Reflect (2026-04-10) — batch: LIST-IND + LIST + CL-US

- **Reflection:** `memory-bank/reflection/reflection-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md` — индикатор сортировки на toolbar (`HomeSubcategories`).
- **Reflection:** `memory-bank/reflection/reflection-home-listings-sort-filter-backend-validation-2026-04-10.md` — серверный канон sort/filter + клиентский wiring.
- **Reflection:** `memory-bank/reflection/reflection-create-listing-edit-update-backend-sync-2026-04-10.md` — `retryFailed` → persist, handoff `photoOrder`.
- **ADR:** [ADR-20260410-create-listing-publish-retry-persist-tail](decisions/adr-20260410-create-listing-publish-retry-persist-tail.md) — единый persist-хвост после медиа, включая `retryFailed` (2026-04-10)
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-listings-sort-filter-backend-validation-2026-04-10.md`

### Sync RFC (2026-04-10) — `home-subcategories-ads-display-2026-04-09`

- **RFC:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` — обновлены **Document links**, **Architecture Decisions**, блок контракта запроса (`sort` + follow-up ADR-20260410/R&D); в **ADR-20260410** добавлена обратная ссылка на RFC.

### Reflect (2026-04-09) — `menu-stack-navigation-2026-04-09`

- **Reflection:** `memory-bank/reflection/reflection-menu-stack-navigation-2026-04-09.md`
- **ADR:** [ADR-20260409-menu-stack-navigation](decisions/adr-20260409-menu-stack-navigation.md) — меню как nested `MenuStack` (страницы) + drill-down категорий + единый `Placeholder` (2026-04-09)
- **R&D:** `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-menu-stack-navigation-2026-04-09.md`

### R&D (2026-04-09) — `my-ads-price-formatting`

- **R&D:** `memory-bank/creative/rnd-my-ads-price-formatting-2026-04-09.md` — **conclusion:** единый deterministic compact-формат цены для карточек (`1,2 млн сум`) + валюта из DTO; `Intl` не использовать как источник правды для compact-notation.

### R&D (2026-04-09) — `components-modal-testing-cosmos`

- **R&D:** `memory-bank/creative/rnd-satib-components-modal-testing-cosmos-2026-04-09.md` — **conclusion:** baseline = fixtures (Cosmos) + aggregated smoke-runner + минимальный набор поведенческих RNTL тестов (5–6) на контракты visible/CTA/testIDPrefix/guard/selection/retry.

### R&D (2026-04-09) — `home-subcategories-ads-display-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md` — **conclusion:** добавить отдельный `adsApi.searchAds()` (`GET /search/ads`) и точечно переключить infinite feed в `HomeSubcategories` на новый источник, оставив `/ads` для обратной совместимости.
- **Reflection:** `memory-bank/reflection/reflection-home-subcategories-ads-display-2026-04-09.md`

### R&D (2026-04-09) — `home-subcategories-recommendations-not-showing-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-home-subcategories-recommendations-not-showing-2026-04-09.md` — **conclusion:** “рекомендации” скрываются из-за `ResilientBlockShell` (default `emptyPolicy='hide'` при `status.isEmpty=true`); recommended: на `HomeSubcategories` рендерить empty-state для блока рекомендаций (не оставлять “немую” пустоту).

### R&D (2026-04-09) — `moto-4334-missing-price-and-description-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-moto-4334-missing-price-and-description-2026-04-09.md` — **conclusion:** цена может скрываться при `price` отсутствует (expected), а “описание” отсутствует потому что `AdListItemDto.description` не используется в subtitle (мы показываем только location); recommended v1: fallback subtitle → `description` после location; v2: backend quality contract для карточек (meaningful title/subtitle).

### R&D (2026-04-09) — `add-to-favorites-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-add-to-favorites-2026-04-09.md` — **conclusion:** hybrid-подход: local-first toggle через `Famous` (DataStore + MMKV) + опциональная best-effort server sync при появлении/наличии API.

### R&D (2026-04-09) — `sectionlist-large-lists-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-sectionlist-large-lists-2026-04-09.md` — **conclusion:** `SectionList` оставляем там, где нужны секции (Notifications), но добавляем явные параметры виртуализации и выносим derived-метрики из рендера; `BlocksSectionList` рассмотреть для `FlatList`, если секции фактически не используются и список становится длинным/тяжёлым.

### R&D (2026-04-09) — `ads-missing-price-and-flags-2026-04-09`

- **R&D:** `memory-bank/creative/rnd-ads-missing-price-and-flags-2026-04-09.md` — **conclusion:** v1 политика: в гридах/лентах скрывать цену, если данных нет (`priceText=''`); в `My Ads` показывать явный label вместо `—` (напр. `Цена не указана`); **Details:** v1 bridge через `priceHint` (navigation params) + v2 расширение backend details DTO (`isFree/isExchange/isNegotiable` или `priceKind`).
- **ADR:** [ADR-20260409-details-pricehint-bridge](decisions/adr-20260409-details-pricehint-bridge.md) — Details показывает лейблы цены через bridge `priceHint` (route params) + единый `buildDetailsParamsFromCard` до появления флагов в details DTO (2026-04-09)

### R&D (2026-04-08) — `listing-ad-submit-unification`

- **R&D:** `memory-bank/creative/rnd-listing-ad-submit-pipeline-unification-2026-04-08.md` — **conclusion:** централизовать не-UI submit через **фазовый pipeline** (медиа → resolve → DTO → terminal create/update); `usePublishListing` оставить тонким React-адаптером; три отдельных хука без явных фаз — не целевая модель.

### R&D (2026-04-08) — `satib-navigation-systematization`

- **R&D:** `memory-bank/creative/rnd-satib-navigation-systematization-2026-04-08.md` — **conclusion:** масштабировать навигацию через **facade-подход** (feature navigation handlers + `navigation/navigateTo*` для nested/сложных переходов) и закрепить “search recipes” как быстрый способ находить экраны/params/props delivery.

### Reflect (2026-04-08) — Home navigation boundaries (hooks)

- **Reflection:** `memory-bank/reflection/reflection-home-push-prompt-hook-boundary-2026-04-08.md`
- **Reflection:** `memory-bank/reflection/reflection-home-subcategories-navigation-helper-2026-04-08.md`
- **ADR:** [ADR-20260408-satib-navigation-as-api-hooks](decisions/adr-20260408-satib-navigation-as-api-hooks.md) — navigation внутри hooks через callbacks + `navigateTo*` helpers; без `as never` (2026-04-08)
- **R&D:** `memory-bank/creative/rnd-home-navigation-boundary-hooks-2026-04-08.md`

### Reflect (2026-04-08) — CreateListing Step7 preview “Details-like”

- **Reflection:** `memory-bank/reflection/reflection-create-listing-preview-details-2026-04-07.md`
- **ADR:** [ADR-20260408-create-listing-preview-details-step7](decisions/adr-20260408-create-listing-preview-details-step7.md) — Step7 preview через `ListingDetailsContent` + `draftToPreviewDetailsVm` (2026-04-08)
- **R&D:** `memory-bank/creative/rnd-create-listing-preview-details-step7-2026-04-08.md`

### Reflect (2026-04-08) — Satib Details hook boundaries

- **Reflection:** `memory-bank/reflection/reflection-satib-details-hook-boundaries-2026-04-08.md`
- **ADR:** [ADR-20260408-satib-details-hook-boundaries](decisions/adr-20260408-satib-details-hook-boundaries.md) — split orchestrator hook + safe params + theme-first; `.catch` на address resolve (2026-04-08)
- **R&D:** `memory-bank/creative/rnd-satib-details-hook-boundaries-2026-04-08.md`

### Sync RFC (2026-04-08) — `my-ads-republish-prefill-2026-04-08`

- **RFC:** `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md` — **Last synced** 2026-04-08; блок **Document links** (feature-lifecycle); § **Sync patch**; Execution plan = оглавление, SoT микротасок — **`memory-bank/tasks.md`** (**MA-RP-M1…M8**, **MA-RP-M2b**).
- **Hub:** `memory-bank/features/my-ads-republish-prefill-2026-04-08/README.md` · **contracts:** `memory-bank/features/my-ads-republish-prefill-2026-04-08/contracts.md`
- **ADR:** — *(после `/build` при необходимости: PATCH republish vs POST create)*
- **Дальше:** **`/build`** по чеклисту MA-RP.

### Sync RFC (2026-04-05) — `listing-wizard-2026-04-05` (повторное выравнивание)

- **RFC:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` — **Last synced** 2026-04-05; **Document links:** канон экрана **`satib/screens/CreateListing/`**, legacy `CreateListingScreen.tsx`; **Backend / contracts** → **—** до создания `contracts.md`; **Microtasks** в links уточнены: **LW-M1–M8** закрыты, **LW-S0** = Backlog + § Implementation Plan.
- **Hub:** `memory-bank/features/listing-wizard-2026-04-05/README.md` — обновлён блок Links.
- **Дальше:** аппрув **Approval gate (LW-S0)** → **`/build` (O1–O12)**.

### Sync RFC (2026-04-06) — `listing-wizard-2026-04-05`

- **RFC:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` — **Last synced** (исторически) 2026-04-06; **Coverage checklist**; **Document links** → микротаски **`LW-M1–M8`** в `memory-bank/tasks.md` § **Active Tasks**.
- **`/microtasks` 2026-04-06:** Phase 0–3, **depends/DoD** на каждом LW-M\*; RFC § **Execution Plan (Microtasks)** — таблица P↔LW-M; Backlog +2 (`[discovered-by: microtasks]`).
- **ADR:** `memory-bank/decisions/adr-20260405-satib-listing-wizard-seven-step-architecture.md`
- **Hub:** `memory-bank/features/listing-wizard-2026-04-05/README.md`
- **Индекс:** `memory-bank/rfc.md` — строка `listing-wizard-2026-04-05`
- **Model (код):** `satib/features/listing-wizard/`
- **Дальше:** **`/build`** — **LW-M1** (навигация) → … → **LW-M8** (RNTL); **P9** после контрактов бэкенда.

### Sync RFC (2026-04-06) — `my-ads-screen-followup-2026-04-05`

- **RFC:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` — **Last synced** 2026-04-06; **Document links** → hub `memory-bank/features/my-ads-screen-followup-2026-04-05/README.md`, **contracts** (заготовка) `…/contracts.md`.
- **tasks.md:** добавлен активный пункт § **Active Tasks** с микротасками **MA-FU-M1–M7**.
- **Индекс:** `memory-bank/rfc.md` — строки `my-ads-screen-followup-2026-04-05`, `my-ads-ads-service-full-actions-2026-03-27`.
- **Дальше:** ответы на Q1–Q11 → заполнить `contracts.md` → **`/build`** по MA-FU-M1…

#### Повторный `/sync_rfc` (2026-04-06) — блок Open questions

- **RFC § Open questions:** таблица трассировки **Q → MA-FU-M\* → раздел `contracts.md`**; у каждого Q1–Q11 строка **Связь**; **Decision log D1–D11** вместо заглушки.
- **contracts.md:** секции **Edit, Republish, Autorenew, paidStatus, Локализация, Analytics** с TBD-полями под D6–D11.

### Sync RFC (2026-04-06) — `listing-wizard-media-step-2026-04-06`

- **RFC:** `memory-bank/rfc/rfc-listing-wizard-media-step-2026-04-06.md` — **Status: done**, **Last synced** 2026-04-06; зафиксированы решения: `uri+meta` до submit, **несколько видео**, лимит **67 сек**, **best-effort compress**.
- **Код:** `satib/screens/CreateListing/components/ListingWizardStep3/*`, `satib/hooks/useMediaPicker.ts`, `satib/features/listing-wizard/model/*`, `useCreateListingWizardConnector.tsx`.
- **Deps:** добавлены `react-native-compressor`, `react-native-draggable-flatlist`.
- **Verification:** `pnpm run type-check` + целевые Jest по CreateListing/Step3 — зелёные.

### Sync RFC (2026-04-06) — `listing-wizard-description-step-2026-04-06`

- **RFC:** `memory-bank/rfc/rfc-listing-wizard-description-step-2026-04-06.md` — **Status: done**, **Last synced** 2026-04-06; шаг 4 «Описание»: min 40 (trim), max 9000, счётчик `x/9000`, CTA disabled + guards.
- **Код:** `satib/screens/CreateListing/components/ListingWizardStep4/*`, `satib/screens/CreateListing/hooks/useCreateListingWizardConnector.tsx`, `satib/screens/CreateListing/hooks/useListingWizardStepCtaVm.ts`, `satib/features/listing-wizard/domain/listingWizardStep4Validation.ts`, `satib/features/listing-wizard/constants.ts`, `satib/features/listing-wizard/index.ts`.
- **Verification:** Jest — `listingWizardStep4Validation.test.ts`, `ListingWizardStep4.test.tsx` — зелёные.

### Reflect (2026-04-06) — `listing-wizard-description-step-2026-04-06`

- **Reflection:** `memory-bank/reflection/reflection-listing-wizard-description-step-2026-04-06.md`

### Reflect (2026-04-06) — `listing-wizard-media-step-2026-04-06`

- **Reflection:** `memory-bank/reflection/reflection-listing-wizard-media-step-2026-04-06.md`
- [ADR-20260406-listing-wizard-media-step3-local-media](decisions/adr-20260406-listing-wizard-media-step3-local-media.md) — draft хранит `uri+meta`, multi-video, best-effort compress, reorder фото drag&drop, guard min 3 фото (2026-04-06)
- **R&D:** `memory-bank/creative/rnd-listing-wizard-media-picker-video-compress-2026-04-06.md`

### Reflect (2026-04-07) — `listing-wizard-price-contacts-step-2026-04-07`

- **Reflection:** `memory-bank/reflection/reflection-listing-wizard-price-contacts-step-2026-04-07.md`
- [ADR-20260407-listing-wizard-step5-price-contacts](decisions/adr-20260407-listing-wizard-step5-price-contacts.md) — derived `mode` (price/free/exchange) + единый валидатор step5 для guards/CTA (2026-04-07)
- **R&D:** `memory-bank/creative/rnd-listing-wizard-step5-price-mode-validation-2026-04-07.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-wizard-step5-price-contacts-2026-04-07.md`

### Archive (2026-04-07) — `listing-wizard-price-contacts-step-2026-04-07`

- **Archive:** `memory-bank/archive/2026-04-07T1200-listing-wizard-price-contacts-step-2026-04-07/README.md`

### R&D (2026-04-06) — CreateListing Flow Stack “thin step screens”

- **R&D:** `memory-bank/creative/rnd-create-listing-flow-stack-thin-screens-2026-04-06.md` — рекомендация: flow-level VM provider (wiring один раз) + тонкие step screens; избежать “толстого” универсального StepScreen.

### Archive (2026-04-06) — `listing-wizard-media-step-2026-04-06`

- **Archive:** `memory-bank/archive/2026-04-06T2359-listing-wizard-media-step-2026-04-06/README.md`

### Reflect (2026-04-06) — `satib-integrated-ship-2026-04-06`

- **Reflection:** `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md`
- [ADR-20260406-satib-layered-conventional-commits](decisions/adr-20260406-satib-layered-conventional-commits.md) — порядок слойных Conventional Commits и превью объявления в чат-листе (2026-04-06)
- **R&D:** `memory-bank/creative/rnd-satib-multi-feature-branch-integration-2026-04-06.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-integrated-ship-2026-04-06.md`
- **Commits:** `feature/bearer-auth` — `a80fcc0`…`b395af8` (`satib/` only, **16** commits)
- **Archive (`/archive` 2026-04-06):** `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/README.md`

### Reflect / close-out (2026-04-05) — `react-cosmos-coverage-max-2026-04-06` **v1**

- **Reflection:** `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md` (**CC-Z.2**)
- [ADR-20260405-react-cosmos-queue-waves-jest-defer](decisions/adr-20260405-react-cosmos-queue-waves-jest-defer.md) — очередь в hub, волны 8–15, Jest-агрегаторы, `defer` остатка, точечные моки для smoke (2026-04-05)
- **R&D:** `memory-bank/creative/rnd-react-cosmos-fixture-jest-mounting-2026-04-05.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`
- **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` — **done (v1)**; **Document links** → ADR / R&D / reflection / cursor proposal; **CC-Z.1** (defer) + **CC-Z.2** завершены
- **tasks.md / activeContext / progress.md / hub README:** обновлены; отдельный **archive/** каталог для эпика не заводился

### Sync RFC (2026-04-06) — `react-cosmos-coverage-max-2026-04-06`

- **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` — **Status: approved**, **Last synced** 2026-04-06; **Document links** → микротаски в `tasks.md` § **Active Tasks** (**CC-M0.1–M0.4**, **CC-W\***).
- **tasks.md:** родительский пункт Phase 0 + волны; Backlog «React Cosmos макс. покрытие» → **[x]** (продвинут в Active Tasks).
- **Hub:** `memory-bank/features/react-cosmos-coverage-max/README.md` (канон таблицы очереди).
- **activeContext.md** / **progress.md:** текущий фокус на эпике; блок **`/sync_rfc`** в `progress.md`.
- **Индекс:** `memory-bank/rfc.md` — строка `react-cosmos-coverage-max-2026-04-06`.
- **Дальше:** **`/build` CC-M0.1** … **CC-M0.4** (см. ниже **Microtasks**).

### Microtasks (2026-04-06) — `react-cosmos-coverage-max-2026-04-06`

- **`memory-bank/tasks.md`:** § **Active Tasks** — блок **`### Microtasks`**: **CC-M0.1–M0.4** (RFC P0.1–P0.4), **CC-W1.1–W1.4** (RFC Wn.1–Wn.4 для волны 1), **CC-Z.1–Z.2** (RFC Z.1–Z.2); примечание про волны **2+**.
- **`memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md`:** **Document links** → уточнение пути к `### Microtasks`; **Revision history**.
- **Backlog:** `[discovered-by: microtasks]` — волны **2+** (шаблон CC-Wn.*); опционально — толстые `*.screen.tsx` при **CC-M0.2**.
- **activeContext.md:** следующий шаг **`/build` CC-M0.1**.
- **Дальше:** **`/build` CC-M0.1**.

### Reflect (2026-04-05) — `chat-dialog-composer-keyboard-read-all-2026-04-05`

- [ADR-20260405-chat-dialog-keyboard-read-receipts](decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md) — ChatDialog: `KeyboardAvoidingView` только на композере; `markMessageRead` для всех загруженных входящих + нормализация user id (2026-04-05)

### Microtasks (2026-04-06) — `satib-chats-ux-sync-epic-2026-04-04`

- **`memory-bank/tasks.md`:** новый блок § **Active Tasks** — эпик с **CH-M1–CH-M15** (фазы P0–P5, depends/DoD); § **Backlog** — обновлён intake эпика + связка пунктов «бейдж таба» / «realtime» с CH-M*; **[discovered-by: microtasks]** — общий хук бейджа только при втором потребителе.
- **RFC / hub:** `rfc-satib-chats-ux-sync-epic-2026-04-04.md` (Document links, Execution Plan intro, Coverage), `features/satib-chats-ux-sync-epic-2026-04-04/README.md` (Tasks).
- **`activeContext.md`:** следующий шаг **`/build`** Sprint A **CH-M1→M3**.

### Sync RFC (2026-04-04, follow-up) — `satib-chats-ux-sync-epic-2026-04-04` + **satib-home-screen-playbook**

- **RFC:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` — **Document links** дополнен skill `.cursor/skills/satib-home-screen-playbook/SKILL.md`; новая § **Связь с Home screen playbook** (CH-M2 side-query, шина + invalidate guard, Triple Split, Metro boundary `adr-20260404-metro-import-boundary-home-chrome`); **R&D References** + **Architecture decisions** + **Coverage Checklist** обновлены.
- **Hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md` — строка playbook.

### Sync RFC (2026-04-04) — `satib-chats-ux-sync-epic-2026-04-04`

- **RFC:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` — **Last synced** 2026-04-04, **Status: approved for implementation**, расширенный блок **Document links**, § **R&D References**, § **Open Questions**, § **Coverage Checklist**; **CH-M5** указывает на `backend-handoff-chat-service-mobile-2026-04-04.md`.
- **ADR (новый):** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` — RQ/`isUnread` для бейджей, вариант A DataStore, «удалить» = archive, `isMine`, MMKV вне v1.
- **R&D:** `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md` — матрица realtime (push / WS / Socket.IO).
- **Handoff:** `memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md` — TBD unread schema + WS.
- **Hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md`.
- **Дальше:** **`/microtasks`** → перенос **CH-M1–CH-M15** в Active Tasks → **`/build`**.

### Reflect (2026-04-06) — `details-existing-chat-preview-2026-04-06`

- [ADR-20260406-details-chat-preview](decisions/adr-20260406-details-chat-preview-react-query-sync.md) — React Query sync для превью чата на Details: глобальный мост `chat:message_received`, focus invalidate, общий helper с WS; pure model для строк превью (2026-04-06)

### Reflect (2026-04-06) — `listing-wizard-characteristics-2026-04-06`

- **Reflection:** `memory-bank/reflection/reflection-listing-wizard-characteristics-2026-04-06.md`
- **R&D:** `memory-bank/creative/rnd-listing-wizard-characteristics-dynamic-schema-2026-04-06.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-wizard-characteristics-2026-04-06.md`
- [ADR-20260406-satib-listing-wizard-characteristics-dynamic-schema](decisions/adr-20260406-satib-listing-wizard-characteristics-dynamic-schema.md) — Step2 “Характеристики”: schema endpoint + union draft values + pure validation (2026-04-06)

### Build (2026-04-06) — `details-reviews-product-polish-2026-04-06` — **DR-M12** (close-out)

- **Статус:** эпик **закрыт по запланированному scope** в `memory-bank/tasks.md` (**[x]** на пакете); выполнены **DR-M1–M10**, **DR-M12**. **DR-M11** (клиентский fallback «похожие») — **не входит** в закрытие; остаётся follow-up после QA по **`backend-handoff-ads-details-similar-items-2026-04-06.md`**.
- **Документы:** `progress.md`, `activeContext.md`, RFC (D2–D4, D7, DoD), hub README § Archive.
- **Дальше:** **`/reflect`** → **`/archive`** для иммутабельного снапшота.

### Build (2026-04-06) — `details-reviews-product-polish-2026-04-06` — **DR-M3**

- **Код:** четыре хука в `satib/screens/Details/hooks/*` — Lingui для всех user-facing `Alert` и дефолта `onError` жалобы; `i18n` в deps колбэков.
- **Локали:** `en.po` + compile; **Ошибка** → **Error** (shared с Reviews).
- **tasks:** DR-M3 [x].

### Build (2026-04-06) — `details-reviews-product-polish-2026-04-06` — **DR-M2**

- **Код:** `satib/screens/Details/Details.connected.tsx` — Lingui для overlay + ActionModal / ReviewReportModal / StatusModal; `detailsOverlayCopy` зависит от `i18n`.
- **Локали:** `satib/locales/en.po` (+ общие msgid), `lingui compile` → `en.js`/`ru.js`.
- **Тесты:** `pnpm test -- Details.screen` green; **tasks** — DR-M2 [x].

### Build (2026-04-06) — `details-reviews-product-polish-2026-04-06` — **DR-M1**

- **Решение:** вариант **A** — `ListingDetailsUiCopy` (или сегменты) из `Details.connected`; ADR `adr-20260406-listing-details-i18n-boundary-options.md` → **Accepted**; RFC Open Q2 закрыт, таблица D1 [x], Data Contracts § Lingui уточнён.
- **Код:** не менялся (только документация и Memory Bank).
- **Дальше:** DR-M2 → DR-M7 (Lingui в connected/hooks/screen + пропсы организмов).

### Microtasks (2026-04-06) — `details-reviews-product-polish-2026-04-06`

- **tasks.md:** эпик в Active Tasks — **12** атомарных шагов **DR-M1…DR-M12** (фазы 1–5, scope/depends/DoD); RFC **D1–D7** сохранены как сводная таблица.
- **RFC / hub / activeContext:** ссылка на DR-M#; маппинг D↔DR в тексте RFC.
- **Backlog [discovered-by: microtasks]:** Cosmos + `I18nProvider` при варианте B (DR-M1); пункт «Reviews hub» → track **DR-M8**.

### Sync RFC (2026-04-06) — `details-reviews-product-polish-2026-04-06`

- **RFC:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` — **Last synced**, **Status: approved**, шапка **Document links**, § **User Flows**, § **Coverage Checklist**, таблица Execution Plan + колонка **Status**.
- **ADR (новый):** `memory-bank/decisions/adr-20260406-listing-details-i18n-boundary-options.md` — варианты A/B Lingui для `ListingDetailsContent`; финальный выбор — microtask **D1**.
- **tasks.md:** микротаски **D1–D7** в § **Active Tasks**; Backlog — ссылка на Active; пункт Backlog «Reviews hub» помечен как track **D5**.
- **Hub:** `memory-bank/features/details-reviews-product-polish-2026-04-06/README.md` — строки ADR + Active Tasks.

### Reflect (2026-04-06) — `reviews-hub-2026-04-05` (Level 2)

- **Reflection:** [reflection-reviews-hub-2026-04-05](reflection/reflection-reviews-hub-2026-04-05.md)
- **R&D:** [rnd-reviews-hub-2026-04-05](creative/rnd-reviews-hub-2026-04-05.md)
- **Cursor proposal:** [cursor-update-proposal-reviews-hub-2026-04-05](reflection/cursor-update-proposal-reviews-hub-2026-04-05.md)
- **ADR:** [ADR-20260406-reviews-hub-dual-list-infinite-overlay](decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md) — две ленты infinite query, overlay как Home, `by-buyer`, жалоба `reason` из UI

### Archive (2026-04-06) — `reviews-hub-2026-04-05`

- **Immutable snapshot:** `memory-bank/archive/2026-04-06T1200-reviews-hub-2026-04-05/` (README + снимки reflection, ADR, R&D, cursor proposal, tasks/progress fragments).
- **ADR / R&D / reflection:** канон в `memory-bank/decisions/`, `creative/`, `reflection/`; hub `memory-bank/features/reviews-hub-2026-04-05/README.md` — строка Archive → путь README архива.

### Archive (2026-04-04) — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`

- **Immutable snapshot:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/` (README + снимки RFC, ADR B3, R&D, reflection, cursor proposal, tasks-фрагмент, progress).
- **RFC** помечен **archived**; живой файл остаётся в `memory-bank/rfc/` как ссылочный канон с путём к архиву.

### Reflect (2026-04-04) — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (Level 2–3)

- **Reflection:** [reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04](reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md)
- **R&D:** [rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04](creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md) — resolver+apply vs linking-only vs remote registry
- **Cursor proposal:** [cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04](reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md)
- **ADR:** без нового файла; SoT B3 — [ADR-20260404-notifications-action-url-deeplink](decisions/adr-20260404-notifications-action-url-deeplink.md)

### Build (2026-04-04) — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (B3, M7–M11)

- **Deep-link `ui.actionUrl`:** единый pure-резолвер + `applyNotificationActionResolution`; whitelist v1 (см. код и [ADR-20260404-notifications-action-url-deeplink](decisions/adr-20260404-notifications-action-url-deeplink.md)); лента (модалка + tertiary) и push используют один путь; неизвестные URL → `none`.
- **RFC:** Open Questions Q1–Q2 закрыты interim v1 в тексте RFC.

### Build (2026-04-04) — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (B1 + B2, M1–M6)

- **Balance:** зафиксирован эталонный объект `LIVE_BALANCE_DTO_EXAMPLE` в `satib/api/users/mapBalanceDtoToWalletDisplay.test.ts` (строковые `balance`/`bonus`, floor major units); комментарий в `UserMeBalanceResponseDto` указывает на `memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md`. Добавлен явный тест алиаса `bonuses`.
- **Delete account flow:** `useDeleteAccountAction` переведён на **статический** импорт `authApi` (вместо динамического `import()`), чтобы Jest-моки `authApi` и предсказуемый logout в тестах работали; `useDeleteAccountAction.test.tsx` — `jest.requireActual('@/api/config')` для `getSatibServerBaseUrl` после появления зависимости от `authApi` при загрузке модуля.
- **RNTL:** `useEditContactsFlow.test.tsx`; повторный save в `useRequisitesSettingsFlow.test.tsx`; `Settings.connected.test.tsx` — guard без `id`, `useNavigation` через `requireActual`, моки `tokenManager` + `authApi` для happy-path.

### Sync RFC (2026-04-04) — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`

- **RFC:** `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` — приведён к шаблону `/sync_rfc` (Document links, API table, Execution Plan M1–M11, Open Questions, Coverage Checklist).
- **tasks.md:** микротаски M1–M11 в активной задаче; **hub:** `memory-bank/features/profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`.
- **ADR по deep-link:** принят отдельный `adr-20260404-notifications-action-url-deeplink.md` (M11).

### Archive (2026-04-04) — `home-require-cycle-hygiene-2026-04-04`

- **Immutable snapshot:** `memory-bank/archive/2026-04-04T1800-home-require-cycle-hygiene-2026-04-04/` (README + снимки reflection, ADR-20260404, R&D, cursor proposal, tasks, progress).
- **ADR:** `adr-20260404-metro-import-boundary-home-chrome.md` (канон в `constants/`, shim в Home).
- **RFC:** ссылка из архива добавлена в `rfc-home-resilient-loading-block-states-2026-03-27.md` § Related engineering archives.

### Reflect (2026-04-04) — `home-require-cycle-hygiene-2026-04-04` (Level 2)

- **Reflection:** `memory-bank/reflection/reflection-home-require-cycle-hygiene-2026-04-04.md`
- **ADR:** [ADR-20260404-metro-import-boundary-home-chrome](decisions/adr-20260404-metro-import-boundary-home-chrome.md) — канон `satib/constants/homeHeaderChrome.ts`, shim `screens/Home/constants/homeChrome.ts`, импорты shell только из `@/constants/homeHeaderChrome`.
- **Связь:** дополняет [ADR-20260403-home-chrome-homefeed-deferred-ads](decisions/adr-20260403-home-chrome-homefeed-deferred-ads.md) § Decision 1.
- **R&D:** `memory-bank/creative/rnd-home-require-cycle-hygiene-2026-04-04.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-require-cycle-hygiene-2026-04-04.md`

### Reflect (2026-04-03) — `profile-menu-badges-live-2026-04-03` (Level 1)

- **Reflection:** `memory-bank/reflection/reflection-profile-menu-badges-live-2026-04-03.md`
- **Решение (без отдельного ADR):** бейджи в меню Profile не из констант (`badgeCount: 5`), а из **React Query** — unread по чатам (тот же `queryKey`, что у Chats) + `useNotificationUnreadCountQuery({ enabled: isSignedIn })`; бейдж только при `count > 0`.
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-menu-badges-live-2026-04-03.md`
- **Skill:** `.cursor/skills/satib-notifications/SKILL.md`

### Archive (2026-04-03) — `profile-menu-badges-live-2026-04-03`

- **Immutable snapshot:** `memory-bank/archive/2026-04-03T2315-profile-menu-badges-live-2026-04-03/` (README + reflection/cursor proposal снимки + tasks/progress/activeContext snapshots).

### Reflect (2026-04-03) — `notifications-invalidate-debounce-2026-04-03` (A5)

- **Reflection:** `memory-bank/reflection/reflection-notifications-invalidate-debounce-2026-04-03.md`
- **ADR:** [ADR-20260403-notifications-query-invalidate-debounce](decisions/adr-20260403-notifications-query-invalidate-debounce.md) — централизованный debounce (400 ms) `notifications:invalidate` → `invalidateNotificationListQueries` в `AppWrapper`; без инвалидации `notification/settings`.
- **R&D:** `memory-bank/creative/rnd-notifications-invalidate-debounce-2026-04-03.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-notifications-invalidate-debounce-2026-04-03.md`
- **Feature hub:** `memory-bank/features/notifications-invalidate-debounce-2026-04-03/README.md`

### Archive (2026-04-03) — notifications-global-state-push-ux-2026-04-03

- **Immutable snapshot:** `memory-bank/archive/2026-04-03T2200-notifications-global-state-push-ux-2026-04-03/` (README + снимки RFC, reflection IDEA/RESULT, ADR моста, handoff push, status-and-gaps, матрица приёмки).
- **Backlog A5** (debounce/collapse `notifications:invalidate`): ✅ закрыт отдельным build + `/reflect` 2026-04-03 (см. блок **Reflect** выше).

### Archive (2026-04-04) — home-tech-debt-resilience-2026-04-03

- **Immutable snapshot:** `memory-bank/archive/2026-04-04T1500-home-tech-debt-resilience-2026-04-03/` (README + копии reflection/ADR/R&D/RFC/audit/tasks/progress)

### Sync (2026-04-03) — `notifications-global-state-push-ux-2026-04-03` (RFC)

- **RFC:** `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` — команда `/sync_rfc`: метаданные (**Last synced**, **Status:** `draft`, **Complexity:** Level 3), **Coverage Checklist**, таблица **Architecture Decisions**, блок **R&D / смежные RFC**; микротаски **A1–C4** продублированы в `memory-bank/tasks.md` (Active Tasks); backlog «bridge / step2_scan» помечен как свёрнутый в Phase A.

### Продукт (2026-04-03) — `notifications-global-state-push-ux` roadmap

- **Решение:** три поставки по порядку: **(1)** MVP = надёжная синхронизация (фасад + RQ + invalidate + auth gate), без модалки и карусели → **Phase A**; **(2)** модалка Home + «перейти к сообщению» + pending intent после логина → **B1–B3**; **(3)** карусель «next» → **B4** после этапов 1–2 и стабильного push-payload. Зафиксировано в RFC § **Roadmap продукта**; backlog `step1_business` в `tasks.md` — `[x]`.

### Продукт (2026-04-03) — превью при загрузке (уведомления)

- **Решение:** пока идёт загрузка полных данных — **обязательна превью-слой**. RFC: § **C1b**, § **Открытые вопросы** п.2, backend-handoff (`GET /notification/{id}` или skeleton + feed/кэш). Тест **TC-C1b**; микротаска **B3** и backlog **Backend-handoff** в `tasks.md` обновлены.

### Продукт (2026-04-03) — очередь пушей в MMKV + read при переходе

- **Решение:** пуши в background пишем в **синхронное** хранилище (**SyncStorage/MMKV**); превью модалки из локальной записи (+ RQ при наличии); при **переходе** с модалки — **`POST /notification/{id}/read`**, чтобы на целевом экране элемент уже был прочитан на сервере. `GET` по одному id — опционально. RFC: новый § **«Модель очередь пушей…»**; **B1** в `tasks.md` уточнён.

### Продукт (2026-04-03) — очистка MMKV при входе на ленту уведомлений

- **Решение:** при **заходе на экран `Notifications`** очищать хранилище, куда писались **входящие пуши** (очередь/лог), чтобы не копить устаревшие записи; дальше SoT — feed/RQ. RFC: § модель п.4, поток **5**, тест **TC-B3**, DoD **B1**.

### Reflect (2026-04-03) — `notifications-global-state-push-ux-2026-04-03` (IDEA/PLAN)

- **Reflection:** `memory-bank/reflection/reflection-notifications-global-state-push-ux-2026-04-03.md` — закрытие фазы планирования; **код Phase A+ не вмержен**.
- **Сводка:** `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03-status-and-gaps.md` — целевая модель, таблица дыр (G-*), порядок доработок; индекс в `memory-bank/rfc.md`.

### Reflect (2026-04-03) — home-tech-debt-resilience-2026-04-03

- **Reflection:** `memory-bank/reflection/reflection-home-tech-debt-resilience-2026-04-03.md`
- **ADR:** [ADR-20260403-home-chrome-homefeed-deferred-ads](decisions/adr-20260403-home-chrome-homefeed-deferred-ads.md) — `homeChrome`, маршрут `HomeFeed`, отложенные ads на cold start, приоритет overlay `initialLoading` над `empty`.
- **R&D:** `memory-bank/creative/rnd-home-cold-start-query-ordering-2026-04-03.md`

### Reflect (2026-04-03) — home-requests-integration-2026-04-03

- **Reflection:** `memory-bank/reflection/reflection-home-requests-integration-2026-04-03.md`
- **ADR:** [ADR-20260403-home-backend-viewmodel-layering](decisions/adr-20260403-home-backend-viewmodel-layering.md) — декомпозиция Home view-model, границы data/domain, runtime keys (`market`/`locale`/`version`), отдельный экран drill-down.
- **R&D:** `memory-bank/creative/rnd-home-react-query-decomposition-2026-04-03.md`

### Reflect (2026-03-30) — satib-auth-bearer-mode-2026-03-30

- **Reflection:** `memory-bank/reflection/reflection-satib-auth-bearer-mode-2026-03-30.md`
- **ADR:** нового файла нет (Level 1); архитектура bearer vs cookie описана в [ADR-20260325-auth-cookie-transport](decisions/adr-20260325-auth-cookie-transport.md)
- **Итог:** локально активирован bearer-транспорт через `EXPO_PUBLIC_AUTH_TRANSPORT=bearer` в `satib/.env`

### Reflect (2026-03-31) — blocks-registry-simplification-2026-03-31

- **Reflection:** `memory-bank/reflection/reflection-blocks-registry-simplification-2026-03-31.md`
- **ADR:** [ADR-20260331-blocks-registry-simplification](decisions/adr-20260331-blocks-registry-simplification.md) — конфигурация блоков как tuple `kinds` + `ids`, статус-ключи = `kind`, дедуп типов между screen/renderers.
- **R&D:** `memory-bank/creative/rnd-blocks-registry-vs-tuple-config-2026-03-31.md`

### Reflect (2026-03-31) — satib-auth-hybrid-transport-2026-03-31

- **Reflection:** `memory-bank/reflection/reflection-satib-auth-hybrid-transport-2026-03-31.md`
- **ADR:** [ADR-20260331-auth-transport-hybrid](decisions/adr-20260331-auth-transport-hybrid.md) — добавлен режим `hybrid` (bearer+cookie), `401→refresh→retry once` с fallback, hardening `TokenManager.setTokens` (best-effort persist).
- **R&D:** `memory-bank/creative/rnd-satib-auth-transport-hybrid-2026-03-31.md`

### Reflect (2026-03-31) — chats-prod-mock-server-2026-03-31

- **Reflection:** `memory-bank/reflection/reflection-chats-prod-mock-server-2026-03-31.md`
- **ADR:** [ADR-20260331-chats-prod-mock-server](decisions/adr-20260331-chats-prod-mock-server.md) — Swagger/OpenAPI-first + SQL-backed mock-server, extensions v1 для pagination/search/edit/delete/chat patch/idempotency.
- **R&D:** `memory-bank/creative/rnd-chats-prod-mock-server-2026-03-31.md`

### Archive (2026-04-03) — chats-prod-mock-server-2026-03-31

- **Immutable snapshot:** `memory-bank/archive/2026-03-31T2359-chats-prod-mock-server/` (README + snapshots RFC/ADR/R&D/reflection/tasks/activeContext/progress)

### Sync RFC (2026-04-03) — home-requests-integration-2026-04-03

- **RFC:** `memory-bank/rfc/rfc-home-requests-integration-2026-04-03.md` — Home: in-scope API inventory (ads/categories/notification), drill-down категорий, search CTA, runtime settings (`version=24`, `market/locale`), edge cases + integration test matrix.
- **Tasks:** microtasks M1–M9 перенесены в `memory-bank/tasks.md` под активную задачу `home-requests-integration-2026-04-03`.

### Plan-Creative (2026-03-27) — home-backend-feed-integration-2026-03-27

- **Creative:** `memory-bank/creative/creative-home-backend-feed-integration-2026-03-27.md`
- **ADR:** нового файла нет (используются существующие решения):
  - `memory-bank/decisions/adr-20260326-home-feed-composition-and-grid-constants.md`
  - `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
  - `memory-bank/decisions/adr-20260325-notifications-backend-integration.md`
- **R&D:** нового файла нет; reused:
  - `memory-bank/creative/rnd-home-feed-cross-layer-constants.md`
  - `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md`

### Reflect (2026-03-26) — users-service-profile-stack

- **Reflection:** `memory-bank/reflection/reflection-users-service-profile-stack-2026-03-26.md`
- **R&D:** `memory-bank/creative/rnd-users-service-profile-stack-2026-03-26.md` (RQ + WalletProvider vs альтернативы)
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-users-service-profile-stack-2026-03-26.md`
- **Cursor proposal (DeleteAccount / backend integration):** `memory-bank/reflection/cursor-update-proposal-delete-account-backend-integration-2026-03-26.md`
- **ADR:** без нового файла; решения эпика в [ADR-20260326-users-profile](decisions/adr-20260326-users-service-profile-stack.md)

### Reflect (2026-03-26) — delete-account-modal-only-2026-03-26

- **Reflection:** `memory-bank/reflection/reflection-delete-account-modal-only-2026-03-26.md`
- **R&D:** `memory-bank/creative/rnd-delete-account-modal-only.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-delete-account-modal-only-2026-03-26.md`
- **ADR:** [ADR-20260326-delete-account-modal-only](decisions/adr-20260326-delete-account-modal-only.md) — удаление route-экрана `DeleteAccount` и переход на modal-only flow в `Settings`.

### Reflect (2026-03-27) — delete-account hardening

- **Reflection:** `memory-bank/reflection/reflection-delete-account-hardening-2026-03-27.md`
- **R&D:** `memory-bank/creative/rnd-20260327-api-error-parsing-and-modal-cta-variants.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-delete-account-hardening-2026-03-27.md`
- **ADR:** [ADR-20260327-delete-account-hardening](decisions/adr-20260327-delete-account-hardening-ui-error-and-modal-tokens.md) — error parsing через `parseApiError` в connected-слое + modal CTA variants на `theme.colors.modalButton*`.

### Reflect (2026-03-27) — my-ads-ads-service-full-actions-2026-03-27

- **Reflection:** `memory-bank/reflection/reflection-my-ads-ads-service-full-actions-2026-03-27.md`
- **R&D:** `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-my-ads-ads-service-full-actions-2026-03-27.md`
- **ADR:** [ADR-20260327-my-ads-runtime](decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md) — cache-first list runtime (LRU + overlay policy), tolerant `/ads/my` parsing, dynamic active status from `paidStatus.activeUntil`, и icon-registry compatibility rule для promotions modal.

### Archive (2026-03-27) — my-ads-ads-service-full-actions-2026-03-27

- **Immutable snapshot:** `memory-bank/archive/2026-03-27T1300-my-ads-ads-service-full-actions/` (README + snapshots RFC/ADR/R&D/reflection/proposal/tasks/progress)

### Reflect (2026-03-26) — requisites-settings-2026-03-26

- **Reflection:** `memory-bank/reflection/reflection-requisites-settings-2026-03-26.md`
- **R&D:** `memory-bank/creative/rnd-requisites-settings-form-architecture.md`
- **ADR:** [ADR-20260326-requisites-settings-local-draft](decisions/adr-20260326-requisites-settings-local-draft-and-validation.md) — RequisitesSettings: Zod validation + local draft/lastSaved + picker inputs + StatusModal share/preview.
- **Archive:** `memory-bank/archive/2026-03-26T1809-requisites-settings-2026-03-26/`

### Reflect (2026-03-26) — app-text-field-adoption-2026-03-26

- **Reflection:** `memory-bank/reflection/reflection-app-text-field-adoption-2026-03-26.md`
- **R&D:** `memory-bank/creative/rnd-app-text-field-standardization.md`
- **ADR:** [ADR-20260326-app-text-field-standardization](decisions/adr-20260326-app-text-field-standardization.md) — стандартизируем формы на `AppTextField`, legacy `SettingsFormTextField*` удаляем после миграции первых экранов; для `EditContacts` phone остаётся специализированным editable `PhoneField` с country picker и `phone` в update payload; профильные connected-экраны декомпозируем через `use<Screen>Flow`.

### Archive (2026-03-27) — app-text-field-adoption-2026-03-26

- **Immutable snapshot:** `memory-bank/archive/2026-03-27T0100-app-text-field-adoption/` (README + snapshots reflection/ADR/R&D/RFC/tasks/progress)

### Archive (2026-03-26) — users-service-profile-stack

- **Immutable snapshot:** `memory-bank/archive/2026-03-26T2230-users-service-profile-stack/` (README + снапшоты tasks/progress, RFC, ADR, R&D, reflection, cursor proposal)
- **ADR (оригинал):** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md`

### Archive (2026-03-26) — delete-account-modal-only-2026-03-26

- **Immutable snapshot:** `memory-bank/archive/2026-03-26T2359-delete-account-modal-only/` (README + snapshots reflection/ADR/R&D/proposal/tasks/progress)
- **ADR (оригинал):** `memory-bank/decisions/adr-20260326-delete-account-modal-only.md`

### Sync RFC (2026-03-26)

- **`/sync_rfc` (users-service ↔ Profile stack):** canonical `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md` — § Sync patch; **микротаски M0.1–M6.2** перенесены в **`memory-bank/tasks.md`** под активную задачу `users-service-profile-stack-2026-03-26`.
- **ADR:** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md` — axios `/users/...`, React Query, баланс только из `GET /users/me/balance`, DELETE аккаунта, границы NotificationsSettings; **amend** к `adr-20260326-wallet-context-promotions-flow.md` по источнику отображаемых балансов.
- **Индекс:** `memory-bank/rfc.md` — запись `users-service-profile-stack-2026-03-26` (актуализирована ранее при generate_rfc).
- **`/sync_rfc` (NotificationsSettings local toggles):** `memory-bank/rfc/rfc-notifications-settings-local-toggle-storage-2026-03-26.md` — storage-only persist гранулярных toggles (без backend), **SyncStorage/MMKV**; микротаски M1–M4 добавлены в `memory-bank/tasks.md`, индекс `memory-bank/rfc.md` обновлён.
- **`/sync_rfc` (AppTextField global input):** `memory-bank/rfc/rfc-app-text-field-global-input-2026-03-26.md` — канонический `AppTextField` (states, ref focus/blur), focus-chain + auto-scroll modes (`sectionList|flatList|scrollView|none`), Zod form validation + Jest/Cosmos coverage; индекс `memory-bank/rfc.md` обновлён.

### Reflect (2026-03-26) — notifications-settings-local-toggle-storage

- **Reflection:** `memory-bank/reflection/reflection-notifications-settings-local-toggle-storage-2026-03-26.md`
- **R&D:** `memory-bank/creative/rnd-notifications-settings-local-toggle-storage.md`
- **ADR:** [ADR-20260326-notifications-settings-local-toggle-storage](decisions/adr-20260326-notifications-settings-local-toggle-storage.md) — persisted toggles + live invalidation через `uiEventBus`.

### Debrief (2026-03-24)

- **Quality / tests (opportunistic `/build`):** вынесен и покрыт тестами `remTokenToPx` (`satib/theme/remTokenToPx.ts`); матрица Jest для `probeImageUrl` (мок `fetch`, HEAD→GET); `getSavedSearchQueryKey` + модуль `savedSearchQueries.ts` закоммичены вместе с тестами; RNTL для `AppImage` / `AppImageBackground`.
- **Новых ADR** в этой волне нет; архитектурные решения по Crystal / map-picker / wallet остаются в ADR от 2026-03-25–26 (см. ниже).
- **Процесс git:** при `git commit` коммитится весь индекс — перед коммитом проверять `git status` / `git diff --cached`; инцидент с широким коммитом при добавлении `savedSearchQueries` снят через `git reset --mixed HEAD~1` и узкий повторный коммит.

### R&D (2026-03-25)

- `rnd-mobile-unified-design-tokens.md` — единая тема RN: рекомендован **ThemeProvider + useAppTheme + семантические токены** (альтернатива: полный prop-drilling или внешняя lib только после spike + ADR).

### ADR (2026-03-25)

- [ADR-20260325](decisions/adr-20260325-shopify-restyle-not-default.md) — ~~Shopify Restyle не принимается~~ → **Superseded** см. ADR-20260326.
- [ADR-20260325-auth-cookie](decisions/adr-20260325-auth-cookie-transport.md) — Auth transport: `bearer|cookie` (httpOnly session) + единый runtime `401->refresh->retry once` (2026-03-25)
- [ADR-20260325-cta-buttons](decisions/adr-20260325-cta-button-ui-kit.md) — CTA buttons UI-kit: `CtaButton` + catalog-driven variants + legacy adapter `PrimaryCtaButton` (2026-03-25)
- [ADR-20260325-notifications](decisions/adr-20260325-notifications-backend-integration.md) — Notifications: axios+React Query, ACK read/dismiss, invalidate via EventBus (2026-03-25)

### ADR (2026-03-26)

- [ADR-20260326-home-feed](decisions/adr-20260326-home-feed-composition-and-grid-constants.md) — Home feed: connected/view для карусели подкатегорий, выделение parallax-организма, mock builder + hooks; shared grid constants в `constants/homeSubcategoriesGrid.ts` (2026-03-26)
- [ADR-20260326-users-profile](decisions/adr-20260326-users-service-profile-stack.md) — users-service: профиль + баланс с `GET /users/me/balance`, RQ, amend wallet ADR по отображаемым суммам (`/sync_rfc` 2026-03-26)
- [ADR-20260326](decisions/adr-20260326-restyle-polaris-default.md) — **базовая тема: Restyle + Polaris tokens** (внутреннее имя стека: «React Native Crystal»); supersede ADR-20260325.
- [ADR-20260326-map-picker](decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md) — **CategoryFiltersMapPicker:** Яндекс.Карты при наличии ключа, **Google Maps (react-native-maps)** как fallback без ключа; iOS MapKit через Expo config plugin (`withYandexMaps.js`).
- [ADR-20260326-wallet](decisions/adr-20260326-wallet-context-promotions-flow.md) — **WalletContext:** согласованные балансы/модалки; `applyTopUpPayment` / `applyPromotionPayment`; flow продвижений и автопродления на экране объявлений.
- [ADR-20260326-cta-replacements](decisions/adr-20260326-cta-button-replacements-approach-b.md) — CTA replace-only migration (Approach B) + `CtaButton` size `xl` (2026-03-26)
- [ADR-20260326-cosmos](decisions/adr-20260326-cosmos-fixtures-and-test-hardening.md) — Cosmos fixtures baseline + Jest hardening (reanimated) + auth screen split hygiene (2026-03-26)

### Sync RFC (2026-03-24)

- **`/sync_rfc` (Crystal / Restyle + Polaris):** `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` — микротаски Phase B–D вынесены в **`tasks.md`** как активная задача **Crystal RFC B–D** (`RF-B1`…`RF-D2`); в **`memory-bank/rfc.md`** добавлен индекс `restyle-polaris-theme`; **Backlog** — удалены дубли «RFC restyle NFR» и «волновая миграция» (покрыто `RF-C3`); опциональный Maestro — отдельный пункт Backlog. ADR без изменений: `adr-20260326-restyle-polaris-default.md`.

### Sync RFC (2026-03-23)

- **`/sync_rfc`**: индекс `memory-bank/rfc.md` дополнен **всеми 15** файлами из `memory-bank/rfc/` (включая `modal-system-unification`, `universal-search-modal`, `payment-method-modal-and-smooth-toggle`, `github-issues-log-automation` и др.).
- **`rfc-category-filters-search-provider-2026-03-24.md`**: зафиксированы глобальные пути UI-kit для блоков фильтров (`satib/components/Molecules|Organisms`) и документация по React Cosmos / `cosmos.imports.ts`.

### Sync RFC (2026-03-31) — chats-prod-mock-server-2026-03-31

- **RFC:** `memory-bank/rfc/rfc-chats-prod-mock-server-2026-03-31.md` — Swagger/OpenAPI-first + SQL-backed mock-server + dynamic chats/messages; extensions v1 (pagination/search/delete/edit/chat patch/idempotency); optional Socket.io v2.
- **Tasks:** microtasks M1–M9 добавлены в `memory-bank/tasks.md` под активную задачу `chats-prod-mock-server-2026-03-31`.
- **Index:** `memory-bank/rfc.md` обновлён (добавлена ссылка на RFC).

### Reflect (2026-03-25)

- [ADR-20260325](decisions/adr-20260325-mywallet-topup-browser-return-flow.md) — MyWallet top-up browser-return orchestration через `Linking + AppState + timeout` и loading-lock UX (2026-03-25)

### Reflect (2026-03-26)

- [ADR-20260326](decisions/adr-20260326-wallet-context-promotions-flow.md) — `WalletContext` для согласованных балансов/модалок; разделение `applyTopUpPayment` / `applyPromotionPayment`; flow продвижений и автопродления на экране объявлений (2026-03-26)
- [ADR-20260326-map-ux](decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md) — **CategoryFiltersMapPicker:** валюта через `currencySymbol` + форматтер; JS-кластеры + `MapClusterBubbleMarker`; маркер точки «Я»; **YaMap** вместо **ClusteredYamap** для совместимости children (Polygon по необходимости); полигон bbox **снят** с релиза (2026-03-26)

### Archive (2026-03-26)

- **wallet-context-promotions-autorenew:** `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/` — README + snapshot-копии reflection/ADR/R&D/proposal и фрагментов tasks/progress.

## 2026-04-13 — Reflect Note (Level 1)

- Task: `auth-add-tajikistan-phone-country-2026-04-13`
- Decision: для небольшого country expansion оставляем точечное расширение текущих каталогов (`PhoneCountry` + `AuthFlagSelectModal`) без архитектурного рефактора.
- Rationale: минимальный риск и быстрый rollout при полном покрытии targeted tests.
- Follow-up: вынести auth countries к единому source-of-truth (добавлено в `tasks.md` backlog).
- Reflection: `memory-bank/reflection/reflection-auth-add-tajikistan-phone-country-2026-04-13.md`
- Archive: `memory-bank/archive/2026-04-13T1705-auth-add-tajikistan-phone-country-2026-04-13/README.md`

---

## Architectural Decisions (ADR)

*Major tech choices affecting the codebase*

| Decision | Date | Status | Related ADR | Rationale | Outcome |
|----------|------|--------|-------------|-----------|---------|
| State management approach | — | — | `adr.md` | Choose Redux vs Context | — |
| Router library | — | — | — | expo-router vs RN Navigation | — |
| Network layer | — | — | — | REST vs GraphQL | — |
| Testing framework | 2026-03-18 | ✅ Implemented | — | Нужна проверка навигационной логики таббара и CTA | Jest + RNTL (jest-expo preset) + сквозной `RootNavigator.bottomTabs` integration test |
| Core state/event runtime | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-core-infra-datastore-eventbus.md` | Custom `DataStore` (state-machine) + typed `EventBus` + MMKV persistence для Famous/search | Единая маршрутизация push/ws -> domain -> React providers без утечек подписок |
| Token refresh runtime | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-tokenmanager-refresh-strategy.md` | Hybrid refresh (exp timer + fallback 401), single-flight и идемпотентный force-logout | Единый транспортный interceptor 401->refresh->retry once |
| Famous data model | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-famous-payload-model.md` | Paymos/Search/Marked with MVP stub and MMKV persistence | Стабильные контракты хранения + UI обновления |
| PushRouter stub payload | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-pushrouter-mock-serialization.md` | JSON-safe meta with chatId; mapping into domain events | Можно мокать push и сериализовать входные события |
| Home marketing import boundary | 2026-03-19 | ✅ Accepted | `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md` | Зафиксировать migration-путь от `Home*Block` к `Marketing*` с единым public API | Снижено дублирование UI и подготовлен cleanup/follow-up план |
| Modal draft wrapper (forwardRef) | 2026-03-23 | ✅ Implemented | `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md` | Нужен единый submit/close контракт, guard и orchestration большого количества модалок | Внедрен generic `ModalDraftWrapper` + screen-level aggregation + guard-path tests |
| Bottom-sheet gesture thresholds | 2026-03-23 | ✅ Accepted | `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md` | CTA tap конфликтовал с pan gesture в modal bottom-sheet | Добавлены `activeOffsetY`/`failOffsetX`, стабилизирован tap по `Оплатить` без потери swipe-close UX |
| Universal search modal architecture | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md` | Нужна reusable модалка local+remote+multi без регрессии `SortingModal` | Принят `SearchableListModal` + compat adapter + внешний remote orchestration |
| Universal search modal runtime integration | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-universal-search-modal-runtime-integration.md` | Нужен race-safe remote сценарий и event contract без SDK lock-in | Latest-only guard в connected + no-op analytics adapter + regression tests |
| Modal windows batch architecture | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md` | Нужен reusable набор модалок с единым split-паттерном и test/cosmos совместимостью | Добавлены `ActionModal/StatusModal/ActivePromotionsModal`, интеграции в экраны и docs артефакты reflect |
| Modal follow-up chat/review Cosmos coverage | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-modal-followup-chat-review-cosmos.md` | Нужен системный baseline для modal fixtures/tests + typed leading в chat actions + корректная input counter semantics | Расширены fixtures/tests по modal family, введен `leadingType` contract, placeholder исключен из counter |
| Modal fixtures aggregated smoke runner | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md` | Нужен единый автоматический регрессионный запуск по всем modal fixtures | Добавлен `modal-fixtures.smoke.test.tsx` с unified mocks и single-run baseline |
| ModalWrapper centered content-fit | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md` | Нужен предсказуемый centered layout без избыточного растяжения compact dialog модалок | Введен content-fit default + explicit scroll opt-in для long centered контента |
| SearchableListModal keyboard viewport stabilization | 2026-03-24 | ✅ Accepted | `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md` | При открытой клавиатуре список обрезался снизу, а header мог становиться нестабильным из-за двойной компенсации | Принят screen-level keyboard-aware list viewport; контейнер фиксирован, list высота адаптируется к keyboard inset |

---

## Research Decisions (R&D)

*Investigations into unknowns and high-risk items*

| Investigation | Date | Risk Level | Status | Result | Impact |
|---|---|---|---|---|---|
| Performance: Large Redux store | — | Medium | — | Store optimized with reselect | +10% perf |
| Learning curve: Type safety patterns | — | Low | — | Strict TypeScript adopted | Better DX |
| Library compatibility | — | High | — | X library incompatible, use Y | Updated deps |

---

## Feature Decisions

*Decisions within active feature work*

### Feature: Typography system (satib)

**Decision**: Централизовать типографику через `Typography` вместо прямого `Text`
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `satib/components/Typography/*` как единая точка правды (variants `title/h1/t/span`, `family/weight/italic`)
- **Rationale**: облегчает массовые изменения типографики и автоматические рефакторы; единый API для экранов/компонентов
- **Validation**: `pnpm -C satib type-check` проходит; в Cosmos есть `TypographyProbe` + multi-fixture

**Decision**: Регистрировать Inter/InterDisplay шрифты через `useFontLoader` и подключать его в Cosmos
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `satib/hooks/useFontLoader.tsx` регистрирует `Inter*`, `InterDisplay*`, `SpaceMono`; `satib/App.cosmos.tsx` вызывает `useFontLoader()`
- **Rationale**: единообразная загрузка шрифтов в app и Cosmos; снижение runtime-ошибок на отсутствующих asset’ах; стабильный `fontFamily` контракт
- **Validation**: `pnpm -C satib type-check` проходит; Cosmos fixture рендерится через `App.cosmos.tsx` провайдеры

### Feature: HowToOrder component decomposition

**Decision**: Разделить `HowToOrderContent` на composition-слой + отдельные UI-блоки и data-module
- **Date**: 2026-03-19
- **Status**: ✅ Implemented
- **Chosen Option**:
  - `HowToOrderHeader`
  - `HowToOrderStepSection`
  - `HowToOrderSupportCard`
  - `InfoNote`
  - `HowToOrder.data.ts` (контент и типы)
- **Rationale**: снизить когнитивную сложность экрана и упростить точечные изменения без дублирования JSX/стилей
- **Validation**: `ReadLints` по измененным файлам — без ошибок
- **RFC**: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`

### Feature: Home marketing organisms

**Decision**: Использовать `components/Organisms/Marketing/*` как основной слой reusable маркетинговых блоков
- **Date**: 2026-03-19
- **Status**: ✅ Accepted
- **Chosen Option**: прямой импорт `Marketing*` в `HomeContent` вместо локальных `Home*Block`
- **Rationale**: уменьшение дублирования, единый контракт и переносимость блоков между экранами
- **Validation**: зафиксировано в ADR + reflection + integration test-plan
- **ADR**: `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
- **R&D**: `memory-bank/creative/rnd-home-marketing-organisms.md`

### Feature: GitHub issues log automation

**Decision**: Вести единый GitHub-ready лог выполненных задач в Memory Bank
- **Date**: 2026-03-23
- **Status**: ✅ Implemented
- **Chosen Option**: единый файл `memory-bank/github-issues-completed-work-2026-03-23.md` в формате Epic -> Issue -> Subtasks
- **Rationale**: быстро отвечать на вопросы “что сделано/для чего/какие тесты/есть ли Cosmos” без ручной сверки по чату
- **Validation**: документ сформирован и расширен по screens/components/core/cosmos/toast/clipboard

**Decision**: Добавить инкрементальную синхронизацию issues-лога от последней точки
- **Date**: 2026-03-23
- **Status**: ✅ Implemented
- **Chosen Option**: кастомная команда `/.issues-log` с режимами `state:save`, `since:last`, `full`, `gh:prepare`
- **Rationale**: не пересобирать весь лог, а добавлять только delta-изменения после последнего baseline
- **Validation**:
  - `.cursor/commands/issues-log.mdс`
  - `.cursor/commands/README.md` обновлен
  - state сохранен в `memory-bank/.issues-log-state.json`

### Feature: PaymentMethodModal + SmoothToggleSwitch

**Decision**: Visibility нижнего таббара управлять через EventBus + custom hook, а не прямым ref-доступом из модалок
- **Date**: 2026-03-23
- **Status**: 🟡 Planned (creative)
- **Chosen Option**: события `ui:bottom-tabs:hide/show` + `useBottomTabsVisibility` + подписка в `RootNavigator`
- **Rationale**: decoupled UI, масштабируемо на любые модалки, соответствует ранее принятому ADR по EventBus runtime
- **Reference**: `memory-bank/creative/creative-payment-method-modal-smooth-toggle.md`

**Decision**: Contract `PaymentMethodModal` перевести на props-driven amounts + callbacks + Lingui pluralization
- **Date**: 2026-03-23
- **Status**: 🟡 Planned (creative)
- **Chosen Option**: `walletAmount`/`bonusAmount` через props, callbacks `onMethodChange/onBonusChange/onPay`, тексты через `plural`
- **Rationale**: компонент становится reusable и локализуемым без hardcode строк/сумм
- **Reference**: `memory-bank/creative/creative-payment-method-modal-smooth-toggle.md`

**Decision**: Ввести `ModalDraftWrapper` (forwardRef) с guard-семантикой `close != submit`
- **Date**: 2026-03-23
- **Status**: ✅ Implemented
- **Chosen Option**: generic handle API (`open/close/reset/submit/getDraft`) + `guard(draft)` перед submit
- **Rationale**: масштабирование modal-flow без дублирования; screen агрегирует payload и решает дальнейший callback/API путь
- **ADR**: `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`

### Feature: Advertisement sorting modal

**Decision**: Сортировку на текущем этапе выполнять на клиенте через `AdvertisementSortKey` + pure helper
- **Date**: 2026-03-23
- **Status**: ✅ Accepted
- **Chosen Option**: client-side sorting в connected-слое с `sortAdvertisements(items, sortKey)` и fallback на неполных данных
- **Rationale**: быстрый UX rollout без блокировки на backend contract, при сохранении тестируемости и deterministic поведения
- **ADR**: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
- **R&D**: `memory-bank/creative/rnd-advertisement-sorting-modal.md`

### Feature: Modal windows batch

**Decision**: Реализовать modal batch через reusable компоненты в `components/Modal`, а не screen-local JSX
- **Date**: 2026-03-24
- **Status**: ✅ Accepted
- **Chosen Option**: `ActionModal`, `StatusModal`, `ActivePromotionsModal` + split-структура (`types/styles/screen/connected/index`)
- **Rationale**: уменьшить дублирование, ускорить повторное подключение в разных экранах и упростить поддержку через единый API
- **Validation**:
  - reflection: `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
  - ADR: `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
  - R&D: `memory-bank/creative/rnd-modal-windows-batch.md`

**Decision**: Для визуальной проверки модалок использовать расширенную React Cosmos fixture-матрицу
- **Date**: 2026-03-23
- **Status**: ✅ Implemented
- **Chosen Option**: `PaymentMethodModal.fixture.tsx` с 5+ сценариями (Default/WithoutBonus/GuardBlocked/PreselectedMethod/LargeAmounts)
- **Rationale**: быстрый regression-check UI и modal-state без запуска полного screen flow
- **Reference**: `memory-bank/creative/creative-payment-method-modal-smooth-toggle.md` (React Cosmos addendum)

**Decision**: В bottom-sheet модалках вводить baseline thresholds для pan gesture
- **Date**: 2026-03-23
- **Status**: ✅ Accepted
- **Chosen Option**: `activeOffsetY([-12, 12])` + `failOffsetX([-20, 20])` в `ModalGestureClose`
- **Rationale**: устранить конкуренцию tap CTA и swipe-close при микро-движении пальца
- **ADR**: `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`

### Feature: Modal follow-up (chat/review + Cosmos)

**Decision**: Для chat context actions использовать data-driven leading-контракт вместо ad-hoc JSX
- **Date**: 2026-03-24
- **Status**: ✅ Implemented
- **Chosen Option**: `leadingType: 'avatar' | 'listing' | 'icon'` + `leadingImageSource` + `leadingAvatarText`
- **Rationale**: единообразный рендер и predictable fallback для аватаров/товаров/иконок
- **ADR**: `memory-bank/decisions/adr-20260324-modal-followup-chat-review-cosmos.md`

**Decision**: Считать input counter только по `value` (placeholder excluded)
- **Date**: 2026-03-24
- **Status**: ✅ Implemented
- **Chosen Option**: `Array.from(value).length` с explicit fixture-test на `0/1000` при placeholder-only
- **Rationale**: корректная UX-семантика счетчика и отсутствие ложных значений

### Feature: Modal fixtures smoke runner

**Decision**: Использовать единый агрегированный smoke-test по всем modal fixtures
- **Date**: 2026-03-24
- **Status**: ✅ Implemented
- **Chosen Option**: `satib/components/Modal/modal-fixtures.smoke.test.tsx` + unified mocks (`ModalWrapper`, `ModalDraftWrapper`, `expo-symbols`, `SmoothToggleSwitch`)
- **Rationale**: один быстрый regression target для всего fixture слоя вместо разрозненных запусков
- **ADR**: `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`

### Feature: ModalWrapper centered content-fit

**Decision**: Для centered non-bottom-sheet модалок использовать content-fit default
- **Date**: 2026-03-24
- **Status**: ✅ Implemented
- **Chosen Option**: `withCenter=true` + `bottomSheet=false` => default non-scroll; для длинного контента explicit `useScrollView={true}`
- **Rationale**: устранить визуальное растяжение compact centered модалок при сохранении long-content сценариев
- **ADR**: `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md`

### Feature: [Name] (RFC reference)

**Decision 1**: Component state strategy
- **Date**: 2026-03-18
- **Status**: ✅ Implemented / ⏳ Pending / ❌ Reversed
- **Chosen Option**: Redux for complex state, React state for UI-only
- **Rationale**: Simplicity for UI toggle, Redux for cross-component data
- **Validation**: Tests passing; no performance regressions
- **Commit**: `abc123def` (if implemented)

**Decision 2**: API retry logic
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: Exponential backoff with jitter
- **Rationale**: Handles transient errors without overwhelming server
- **Validation**: Tested with mock failures
- **Commit**: `def456abc`

**Decision 3**: Test harness for bottom tabs
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: Jest + React Native Testing Library с `jest-expo` preset
- **Rationale**: Надежно проверять payload’ы `CommonActions.reset/navigate` по stable `testID` без зависимости от native stack rendering
- **Validation**: тест `pnpm test -- RootNavigator.bottomTabs.test.tsx` проходит

**Decision 4**: Analytics for bottom tabs (MVP)
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: no-op adapter `utils/bottomTabsAnalytics.ts`
- **Rationale**: зафиксировать точки вызова и контракт событий без привязки к SDK; замена на реальную аналитику не потребует рефакторинга UI/навигации
- **Validation**: `RootNavigator.bottomTabs` test проверяет вызовы adapter на press/cta/longPress

**Decision 5**: Badge-dot accessibility copy (MVP)
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `accessibilityLabel="Чаты, новые сообщения"` (Lingui `t`)
- **Rationale**: обеспечить базовую доступность уже в MVP и иметь точку для будущего согласования copy

---

## Reversals & Learnings

*Decisions that were changed or refined*

| Original Decision | Date | New Decision | Reason | Commit |
|---|---|---|---|---|
| Use X library | 2026-01-10 | Switched to Y | Better performance | `xyz123` |
| Approach A | 2026-02-01 | Approach B | Simpler DX | `abc789` |

---

## Good Practices Established

*Decisions that became reusable patterns*

- ✅ **Pattern 1**: Redux action naming convention → `ACTION_VERB_NOUN`
  - First used in: Feature X
  - Applies to: All Redux actions henceforth
  - Documented in: `.cursor/templates/redux-action.ts`

- ✅ **Pattern 2**: Component file structure → Triple-Split (index, connected, screen)
  - First used in: Feature Y
  - Applies to: All feature components
  - Documented in: `.cursor/rules/code-style.md`

- ✅ **Pattern 3**: Jest test organization → Table-Driven Tests for logic
  - First used in: Utilities
  - Applies to: Complex business logic tests
  - Example: `.cursor/templates/jest-table-driven.ts`

---

## Pending Decisions

*Decisions that need to be made before implementation can proceed*

- ❓ **Decision 1**: Navigation pattern (stack vs tab vs drawer hybrid)
  - Affects: PHASE 3 implementation
  - Blocks: `/build` command until resolved
  - Action: Create ADR to evaluate options
  - Due: Before PHASE 2 → PHASE 3 transition

- ❓ **Decision 2**: API versioning strategy
  - Affects: Backend integration
  - Blocks: Network layer implementation
  - Action: Create ADR + R&D
  - Due: Next sprint planning

---

## 2026-04-09

- `rnd-satib-screens-cosmos-ux-fixtures-2026-04-09.md` — рекомендована матрица screen/integration fixtures “thin + edge-heavy” (6–12 вариантов) для раннего выявления UX/версточных регрессий в Cosmos; минимальные self-contained провайдеры + stateful demo только там, где помогает.

---

## 2026-04-13

- `adr-20260413-create-listing-map-shell-osm-parity.md` — принято решение вынести Step1 карты в `MapShell` (slot composition + `engine=auto`: Android OSM, iOS RNM) как follow-up к map crash fix и для единообразного UI.
- `adr-20260413-firebase-disable-runtime-safe-navigation.md` — принято решение о полном vertical decommission Firebase в `satib` и унификации navigation runtime-safe guard pattern (per-screen `Safe*` wrappers).
- Archive snapshot: `memory-bank/archive/2026-04-13T2235-firebase-disable-runtime-safe-navigation-2026-04-13/README.md`.

---

## 2026-04-14

- `rnd-paid-services-packages-i18n-plurals-2026-04-14.md` | `PaidServicesPackages`: рекомендован Option 3 — Lingui ICU plural с хранением plural-шаблонов в JSON-каталогах вместо ручного switch-перечисления.
- `adr-20260414-home-subcategories-favorites-feature-flags-card-tap.md` — принято решение по гибридному UX-hardening: feature flags для visibility (`reels/promoSlot`), parity helper для двухрядных сеток и root-only card tap с изолированным favorite action.

---

## 2026-04-15

- `rnd-home-global-pattern-isolation-2026-04-15.md` | `Home`: рекомендован Option 2 — selective extraction в global layer только зрелых паттернов (visibility/renderer/perf/navigation contracts), без полного platform DSL.
- `adr-20260415-create-listing-domain-logic-extraction-and-safe-rename.md` — принято решение о domain-first extraction для CreateListing wizard шагов (`*Logic` contracts) и двухшаговой безопасной rename-модели (canonical symbol + temporary alias).
- `rnd-create-listing-domain-logic-extraction-2026-04-15.md` | `CreateListing`: рекомендован Option 2 — class/factory domain extraction с typed decision contracts вместо наращивания conditions в connected/hooks.

---

## 2026-04-21

- `adr-20260421-home-search-route-params-clearing-and-nonblocking-refresh.md` — принято решение для filter-reset в `HomeSearch` очищать route params через `undefined` (merge-safe для `setParams`) вместо `delete`, и перевести `Home` refresh overlay в non-blocking режим (`pointerEvents='none'`).
- `rnd-home-search-tag-removal-and-home-refresh-overlay-2026-04-21.md` | `HomeSearch`/`Home`: рекомендован Option 2 — локальный merge-safe hotfix + non-blocking overlay без большого архитектурного refactor.

---

## 2026-04-22

- `rnd-listing-location-persistence-and-cache-validation-2026-04-22.md` | `CreateListing` + `Home/HomeSearch` + `Details`: рекомендован Option 2 — persisted listing-level `locationSnapshot` как SoT для `lat/lng + address`, с обязательной валидацией соответствия перед submit.
- `adr-20260422-location-kit-unified-history-cache.md` — принято решение унифицировать history-кэш `location-kit` через единый singleton policy (`LocationCacheStore` + TTL/LRU/dedup) для reverse/forward путей вместо разрозненных map-level cache.

---

## 2026-04-24

- `rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` — `/sync_rfc` обновил RFC до self-contained: marker inventory, centralized map service location, touch points интеграции, test matrix, rollout runbook, feature hub links.
- `adr-20260424-map-service-yamap-plus-single-provider.md` — принято решение: provider only `react-native-yamap-plus`, centralized `MapService` как SoT, JS precluster bridge для RealtyMap в wave 1, screen-level feature flags для rollout/rollback.
- `rnd-20260424-map-markers-and-clustering-migration-strategy.md` — выбран Option 2 (JS precluster wave 1), с post-parity оценкой native clustering.
- `rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` (sync pass 2) — зафиксирован Atomic Design marker policy: screen-local marker UI переносится в `satib/components/Molecules`, добавлен `map.debug.*` logging contract и screen integration matrix для диагностики через консоль.
- `rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` (sync pass 3) — добавлены missing runtime contracts: unified `Initial Region`, canonical `GeoPoint`, `onMapReady` queue/flush pipeline (без focus-first дублей), `myPinInitialCoordinate` bootstrap через `satib/core/location-kit`.
- `rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` (sync pass 4) — добавлена унификация map UI kit: `MapControlsKit`, `MapAddressPickerField`, `MapAddressEditorModal`, `MapListingCardOverlay`; обновлены screen touch points и `map.debug.controls/address_modal` contracts.
- `rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` (sync pass 5) — добавлены anti-duplication/deletion gates, unified marker fallback (`marker -> initial backend flow`) и verification gate с обязательными тест-командами перед удалением legacy screen-local кода.

---

## Status Overview

- **Total Decisions Made**: X
- **Successful (still in place)**: X
- **Reversed/Changed**: X
- **Pending**: X
- **Blocked by Pending**: X (features waiting to proceed)

---

## Linking Decisions

*How decisions connect to artifacts:*

| Artifact | Related Decisions |
|----------|------------------|
| `rfc.md` | Describes what to build (rationale for features) |
| `adr.md` | Deciding HOW to build (technical choices) |
| `rnd.md` | Investigating WHY (research findings) |
| `.cursor/rules/` | Established patterns (good practices) |
| `.cursor/templates/` | Code templates (pattern examples) |
| `memory-bank/archive/` | Historical decisions for reference |

---

## Decision Categories

**By Type:**
- 🏗️ **Architectural**: Affects overall system design
- 🔧 **Technical**: Language / library / tool choices
- 🎨 **Design**: UI / UX / component patterns
- 📊 **Process**: Workflow / release / testing approach

**By Complexity:**
- 🟢 **Low**: Single component or utility
- 🟡 **Medium**: Feature-level impact
- 🔴 **High**: System-wide or long-term impact

**By Risk:**
- ✅ **Safe**: Well-understood, proven pattern
- ⚠️ **Moderate**: Some uncertainty, mitigated
- 🚨 **High-Risk**: Novel approach, needs strong validation

---

## Next Review

**Date**: 2026-04-18 (monthly design review)  
**To evaluate**:
- Are pending decisions blocking progress?
- Any reversals needed?
- New patterns to establish?

---

## Quick Links

- **ADR Template**: `memory-bank/adr.md`
- **R&D Template**: `memory-bank/rnd.md`
- **Active Feature RFC**: `memory-bank/rfc.md`
- **Established Patterns**: `.cursor/rules/`, `.cursor/templates/`
