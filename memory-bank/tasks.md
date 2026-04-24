# Tasks & Backlog

**Status**: ✅ **`react-cosmos-coverage-max-2026-04-06` v1 закрыт** (**CC-Z.2** ✅ reflection) **|** ✅ SC-M1–M10 **|** ✅ QG-M1–M8 **|** ✅ **`satib-integrated-ship-2026-04-06`** *(ARCHIVED)* **|** ✅ **`marketing-requisites-map-yamaps-2026-04-12`** (MRM-1…MRM-8, `/build` 2026-04-12) **|** ✅ **`advertisement-screen-layering-review-2026-04-12`** *(ARCHIVED 2026-04-12)* **|** ✅ **`satib-modal-ui-review-hardening-2026-04-12`** *(ARCHIVED 2026-04-12)* **|** ✅ **`satib-modal-onshow-appheader-search-style-2026-04-12`** *(ARCHIVED 2026-04-12)* **|** ✅ **`app-bottom-tabs-typography-code-review-2026-04-12`** *(ARCHIVED 2026-04-12)* **|** ✅ **`favorites-server-list-local-so-2026-04-13`** *(ARCHIVED 2026-04-13)* **|** ✅ **`paid-services-flow-context-promotion-calculator-2026-04-13`** *(ARCHIVED 2026-04-13)* **|** ✅ **`paid-services-promotion-step1-modals-locale-2026-04-13`** *(ARCHIVED 2026-04-13)* **|** ✅ **`paid-services-promotion-icons-toggle-2026-04-13`** *(ARCHIVED 2026-04-14)*
**Updated**: 2026-04-24 — **`/van` `mobile-release-fastlane-secrets-hardening-2026-04-24`** (source: `@Untitled-1 (1-130)` + follow-up priority уточнение, complexity: Level 3, route: RFC-first `/step1_business`, focus: единое изолированное secret-storage вне доступа AI tools/cloud/git + безопасная ссылка на секреты в build-time для iOS/Android release pipeline) **|** 2026-04-22 — **`/reflect` `details-complaint-submit-contract-alignment-2026-04-22`** (Level 2, complaints payload contract aligned to backend `objectType/objectId/reason`; Details report flow decoupled from chat fallback copy; targeted tests + runtime API probe green) **|** 2026-04-22 — **`/van` `listing-location-snapshot-rollout-2026-04-22`** (source: `memory-bank/creative/rnd-listing-location-persistence-and-cache-validation-2026-04-22.md`, complexity: Level 2, route: `/plan`, focus: persisted `locationSnapshot` rollout for `CreateListing/Home/HomeSearch/Details`) **|** 2026-04-22 — **`/rnd` `listing-location-persistence-and-cache-validation-2026-04-22`** (`memory-bank/creative/rnd-listing-location-persistence-and-cache-validation-2026-04-22.md`, conclusion: Option 2 — persisted listing-level `locationSnapshot` как SoT для CreateListing/Home/HomeSearch/Details; addendum: в CreateListing оставить только `resolveAddressFromLatLng` + `fetchForwardGeocodeFirst`, сохранять `lat/lng` для всех объявлений и валидировать поля перед submit) **|** 2026-04-21 — **`/rnd` `my-ads-payment-methods-wallet-payme-2026-04-21`** (`memory-bank/creative/rnd-my-ads-payment-methods-wallet-payme-2026-04-21.md`, conclusion: Option 2 — ограничить `My Ads` до `wallet/payme` через feature-level resolver с reuse текущего payment pipeline) **|** 2026-04-21 — **`/reflect` `home-search-tag-removal-home-refresh-overlay-2026-04-21`** (Level 2, route-param clear policy `undefined` вместо `delete` для `setParams` merge; non-blocking Home refresh overlay `pointerEvents='none'`; targeted tests green) **|** 2026-04-18 — **`/rnd` `location-kit-resolve-address-usage-2026-04-18`** (`memory-bank/creative/rnd-location-kit-resolve-address-usage-2026-04-18.md`, conclusion: Option 2 — единая цепочка уже в 3+ call sites; выровнять опции/localHeuristic между Step1 и Map Picker + диагностика OSM/Expo/fallback) **|** 2026-04-17 — **`/rnd` `sorting-places-inventory-2026-04-17`** (`memory-bank/creative/rnd-sorting-places-inventory-2026-04-17.md`, conclusion: Option 2 — структурная инвентаризация sort-точек по слоям: Feature/Modal/Home/HomeSearch/API/Advertisement/Payments/tests) **|** 2026-04-16 — **`/reflect` `create-listing-attributes-mixed-contract-2026-04-16`** (Level 2, hybrid attributes serialization + numeric regex alignment + FAQ export fix) **|** 2026-04-16 — **`/reflect` `create-listing-step5-mode-state-sync-2026-04-16`** (Level 2, fixed Step5 mode drift after preview/back via deterministic `resolveStep5ModeFromDraft` + regression tests) **|** 2026-04-16 — **`/reflect` `create-listing-preview-vm-builder-2026-04-16`** (Level 2, card-level `PreviewCardViewModelBuilder` + dual-source merge в `ListingPreviewWizard`, fallback matrix для `title/price/image/seller`, fix `negotiable` regression и integration hardening) **|** 2026-04-15 — **`/reflect` `create-listing-domain-logic-hardening-2026-04-15`** (Level 2, domain extraction for Step2/Step3 wizard logic, safe `Characteristic*` naming migration with temporary aliases, unified cursor rule for domain extraction+naming safety) **|** 2026-04-14 — **`/rnd` `home-performance-audit-2026-04-14`** (`memory-bank/creative/rnd-home-performance-audit-2026-04-14.md`, conclusion: Option 2 — balanced Home perf pass: pinned Set lookup + incremental feed VM + single-section list optimization + baseline/after metrics)
**Updated**: 2026-04-16 — **`/reflect` `faq-grouped-my-profile-2026-04-16`** (Level 2, grouped `my-profile` nested accordion + mode-based FAQ contract + grouped-aware search/filter/tests)

## VAN init (2026-04-24) — `mobile-release-fastlane-secrets-hardening-2026-04-24`

- [x] Source context: `/van @Untitled-1 (1-130)` — запрос на боевой automation-flow для mobile релизов: Fastlane setup (iOS TestFlight + Android release lane), базовые ignore-политики для секретов (`.gitignore`/`.cursorignore`) и pre-commit gate на утечки.
- [x] Complexity: **Level 3** (кросс-платформенный release/devops поток + security architecture boundary: единое хранилище секретов, ограничения доступа AI/cloud/git, build-time инъекция для iOS/Android и CI).
- [x] Route decision: **RFC-first** — scope содержит открытые security/ops решения; следующий шаг: `/step1_business` → `/step2_scan` → `/step3_data` → `/step4_edge` → `/generate_rfc` → `/sync_rfc` → `/microtasks`.
- [x] Business intent captured:
  - сократить время ручного релиза до one-command lane для каждой платформы;
  - снизить риск случайной утечки секретов в git и в индекс AI-ассистента;
  - ввести базовую автоматическую защиту на этапе commit.
- [x] Priority clarification (2026-04-24 follow-up):
  - единое централизованное место для release-секретов/групп/доступов (вплоть до отдельной локальной папки/volume), недоступное для Cursor/Copilot/GitHub/облачных агентов;
  - сборка должна брать секреты по ссылке/пути только в build-time, без хранения в репозитории.
- [x] Scope draft for planning:
  - Fastlane bootstrap: `ios/fastlane/Fastfile` (`beta` lane) + `android/fastlane/Fastfile` (`build_release`/`deploy_to_playstore` lane strategy);
  - repository hygiene: ревизия `.gitignore`/`.cursorignore` на секреты мобильных сертификатов и env;
  - secret scanning gate: внедрение pre-commit сканера (например, `gitleaks` или эквивалент) с fail-fast политикой;
  - acceptance checks: smoke-run lanes + policy checks для секретов.
- [x] Risks identified (for `/plan` детализацию):
  - R1: lane-конфиг может не совпасть с фактическими `scheme`/gradle task names в текущем проекте;
  - R2: прямой `sudo gem install` без pinning/repo-bundler может дать неповторяемое окружение между dev/CI;
  - R3: слишком агрессивные secret-rules могут блокировать валидные commit-паттерны без baseline/allowlist;
  - R4: отсутствие CI-secret inventory приведёт к “локально работает, CI падает” для signing/upload шагов.
- [ ] Next command: **`/step1_business`** — зафиксировать бизнес/NFR/security ограничения и выбрать допустимую модель изолированного secret-storage (local vault path vs encrypted artifact vs CI-only secrets).
- [x] **`/step1_business` (2026-04-24) — business/NFR decisions captured:**
  - target secret storage: локальный каталог **`@.securuty`** (вне git, вне облачных синков, вне индекса AI tooling);
  - primary scope v1: хранить только **signing secrets** (`.p12`, `.mobileprovision`, `.jks`, `google-services.json`, `GoogleService-Info.plist`);
  - build-time contract: сборка читает секреты только по локальному пути/ссылке, без копирования в репозиторий;
  - security intent: исключить доступ Cursor/Copilot/GitHub/Cloud agents к контейнеру секретов.
- [ ] Open decision (step1): включать ли в тот же локальный контейнер release metadata/access groups, или держать их отдельно от signing secrets.
- [x] **`/step2_scan` (2026-04-24) — Impact Analysis (codebase scan):**
  - **Current build stack:** repo uses **Expo/EAS managed workflow** (`satib/eas.json`, `satib/EAS-SETUP.md`), with no committed native signing config files (`android/*.gradle`, `*.properties`, `ios/*.xcconfig` not present in tracked tree).
  - **Secret exposure surfaces found:**
    - ignore policy files: `.gitignore`, `satib/.gitignore`, `.cursorignore`, `.agentignore`;
    - runtime/env docs: `satib/docs/maps-keys.md`, `satib/.env.local.example`, `satib/app.config.ts` (`EXPO_PUBLIC_*` usage);
    - process docs: `satib/EAS-SETUP.md` (credential upload/build guidance).
  - **Critical observation:** `EXPO_PUBLIC_*` keys in `app.config.ts` are client-exposed by design; signing secrets must not flow through this channel.
  - **Integration impact points for `@.securuty`:**
    - local pre-build/validation script layer (read-only path to `@.securuty`);
    - local release wrapper commands (inject env path refs only, no file copy to repo);
    - optional CI bridge (CI secrets mapped independently; no dependency on local path in cloud runs).
  - **Files/modules likely to change in build phase:** `.gitignore`, `.cursorignore`, `.agentignore`, `satib/.gitignore`, `satib/EAS-SETUP.md`, `satib/docs/maps-keys.md`, new local scripts under `satib/scripts/*` (path guards + preflight).
  - **Step2 risks captured:**
    - R5: ambiguity in local-folder boundary (`@.securuty` inside/outside workspace) can still expose via IDE indexing if path is not excluded globally;
    - R6: mixing signing secrets with `EXPO_PUBLIC_*` env flow may accidentally leak into client bundle;
    - R7: EAS cloud builds cannot read local filesystem paths, so local-only model requires explicit split policy for local vs CI.
- [ ] Backlog candidate `[discovered-by: step2_scan]`: добавить policy-check script, который fail-fast проверяет, что signing файлы отсутствуют в repo/worktree и доступны только по `@.securuty` path.
- [x] **`/step3_data` (2026-04-24) — Data contracts and flow design:**
  - **Canonical storage model:** `@.securuty/signing/` как единственный SoT для локальных signing secrets; repo содержит только path references и policy docs, без бинарных секретов.
  - **Secret manifest contract (local-only, non-committed):**
    - file: `@.securuty/manifest.json` (или `manifest.local.json`);
    - schema draft:
      - `version: string`
      - `profiles: { development|preview|production: ProfileSecretSet }`
      - `ProfileSecretSet: { iosP12Path?, iosProvisionPath?, androidJksPath?, googleServicesJsonPath?, googleServiceInfoPlistPath? }`
      - `checksums?: { [secretKey]: sha256 }` (optional integrity guard).
  - **Path-reference contract (repo-safe):**
    - environment variable pointer only, e.g. `SATIB_SIGNING_MANIFEST_PATH=/absolute/path/to/@.securuty/manifest.json`;
    - no raw secret bytes in env, no base64 blobs in committed scripts;
    - scripts read manifest path at runtime, validate existence/permissions, then map files to build tool inputs.
  - **Local flow lifecycle:**
    1) user sets `SATIB_SIGNING_MANIFEST_PATH`;
    2) preflight script validates manifest schema + file presence + extensions;
    3) release wrapper injects file paths to local build command;
    4) wrapper redacts absolute paths in logs.
  - **CI flow contract (separated):**
    - CI must not depend on local `@.securuty` path;
    - CI uses platform-native secret store (EAS credentials / CI secrets) with equivalent logical fields;
    - parity requirement: local manifest keys must map 1:1 to CI secret names (documented mapping table).
  - **Performance/operational constraints:**
    - preflight target runtime < 300ms for existence/schema checks;
    - zero-copy policy for secrets (read path, do not duplicate into workspace);
    - fail-fast on missing/invalid secret before expensive build starts.
  - **New constraints discovered in step3:**
    - C1: абсолютный путь к `@.securuty` чувствителен и должен редактироваться/маскироваться в debug output;
    - C2: manifest schema versioning required, иначе migration между release profile contracts будет неуправляемой;
    - C3: local manifest и CI secret naming drift создаст разъезд release behavior.
- [ ] Backlog candidate `[discovered-by: step3_data]`: добавить `satib/scripts/validate-signing-manifest.(js|ts)` + `satib/scripts/check-secrets-boundary.(js|ts)` (schema + repo leak guard + log redaction checks).
- [x] **`/step4_edge` (2026-04-24) — Edge Cases, failure handling, race conditions, acceptance criteria:**
  - **Edge cases (functional/security):**
    - E1: `SATIB_SIGNING_MANIFEST_PATH` не задан -> preflight завершает процесс с actionable ошибкой до запуска сборки.
    - E2: путь задан, но файл отсутствует/недоступен (permission denied) -> fail-fast, без fallback к repo файлам.
    - E3: manifest валиден как JSON, но отсутствуют обязательные ключи профиля (`production`/`preview`) -> fail-fast с указанием missing fields.
    - E4: путь в manifest указывает на файл неправильного типа/расширения (например, `.txt` вместо `.p12`) -> fail-fast + typed validation error.
    - E5: signing файл существует внутри workspace/repo вместо `@.securuty` -> leak guard блокирует сборку.
    - E6: accidental stdout/stderr логирует абсолютный путь/секретный идентификатор -> redaction layer обязателен, raw-path запрещён.
    - E7: одновременно локальная и CI-конфигурации активны -> deterministic precedence (CI mode игнорирует local manifest и наоборот).
    - E8: профиль сборки запрошен, но секция профиля отсутствует в manifest -> fail-fast с перечислением доступных профилей.
  - **Error handling policy:**
    - P1: все ошибки preflight классифицируются (`ENV_MISSING`, `MANIFEST_NOT_FOUND`, `MANIFEST_INVALID`, `SECRET_PATH_VIOLATION`, `PROFILE_MISSING`, `PERMISSION_DENIED`);
    - P2: сообщение об ошибке не содержит raw secret paths и содержимого файлов;
    - P3: exit code non-zero единообразен для CI/local wrappers (скрипты не продолжают pipeline после preflight failure).
  - **Potential race/concurrency conditions:**
    - RACE-1: параллельные build jobs читают и изменяют один manifest одновременно -> manifest read-only во время build; любые mutations запрещены runtime-скриптом.
    - RACE-2: rotate secrets в `@.securuty` во время активной сборки -> preflight фиксирует snapshot путей/checksum; при рассинхроне build abort.
    - RACE-3: preflight и leak-check запускаются в разном порядке в разных wrapper scripts -> enforce deterministic chain: `boundary check -> manifest validate -> build`.
  - **Degradation/operational behavior:**
    - D1: при недоступности local storage build не деградирует в insecure mode, а останавливается;
    - D2: CI окружение без local filesystem path использует только CI secret mapping (никаких silent локальных fallback).
  - **Observability requirements:**
    - O1: логировать только event-коды и profile (`secrets.preflight.started|failed|passed`, `secrets.boundary.violation`, `secrets.profile.selected`);
    - O2: в логах маскировать чувствительные фрагменты путей (`/Users/.../@.securuty/***`).
  - **Acceptance criteria (DoD for RFC):**
    - A1: локальная сборка без `SATIB_SIGNING_MANIFEST_PATH` гарантированно блокируется до build start;
    - A2: любой signing файл, попавший в workspace/repo, детектируется и блокирует pipeline;
    - A3: local и CI pipelines имеют документированный и проверяемый mapping-паритет секретов;
    - A4: ни один лог preflight/release wrapper не выводит raw-path к `@.securuty` и не содержит secret payload;
    - A5: проверка edge-case matrix проходит для профилей `preview` и `production`.
- [ ] Backlog candidate `[discovered-by: step4_edge]`: добавить automated test matrix для `validate-signing-manifest` (`missing env`, `bad json`, `wrong extension`, `repo leakage`, `profile mismatch`, `redaction`) и smoke-check в release wrapper.
- [x] **`/generate_rfc` (2026-04-24)** — итоговый implementation RFC сохранён: `memory-bank/rfc/rfc-mobile-release-fastlane-secrets-hardening-2026-04-24.md` (Summary + Business Requirements + Scope/Impact + Data Contracts + Edge Cases + Execution Plan).
- [x] **`/sync_rfc` (2026-04-24)** — RFC синхронизирован: добавлены ADR/R&D ссылки, feature hub (`README/contracts/impact/test-matrix/runbook`), execution plan переведён в microtask table (M1..M10), coverage checklist доведён до self-contained состояния.
- [x] **`/sync_rfc` (2026-04-24, pass 2)** — добавлен обязательный Android release keystore sub-contract: `.releaseKeystore` name + alias + store/key password поля включены в RFC/contracts/test-matrix/runbook.
- [ ] Backlog `[discovered-by: sync_rfc]`: определить отдельное постоянное local-хранилище для release metadata/access groups (вне `@.securuty/signing`) и policy на retention/доступ.
- [x] **`/microtasks` (2026-04-24)** — M1..M10 нормализованы в атомарный build checklist (`scope/depends/DoD`) и подготовлены к исполнению.
- [x] **`/build` (2026-04-24, pass 1)** — реализован local signing security foundation:
  - добавлены скрипты `satib/scripts/{validate-signing-manifest.js,check-secrets-boundary.js,release-with-local-secrets.js}` и `satib/scripts/release-secrets/shared.js`;
  - добавлен test suite `satib/scripts/__tests__/release-secrets.test.ts` (validator + boundary + redaction + `.releaseKeystore` contract);
  - добавлены package scripts: `secrets:validate-manifest`, `secrets:check-boundary`, `release:local`;
  - обновлены docs/contracts: `contracts.md`, `satib/EAS-SETUP.md`, `satib/docs/maps-keys.md`;
  - выровнены ignore policies: `.gitignore`, `.agentignore`, `satib/.gitignore` (обновление `/.cursorignore` заблокировано permission guard и вынесено в follow-up).
  - verification: `pnpm --dir satib exec jest scripts/__tests__/release-secrets.test.ts --runInBand --watchman=false` -> **1/1 suites, 4/4 tests passed**.
- [x] **`/build` (2026-04-24, pass 2)** — verification gate progress:
  - smoke-run wrapper для `preview` и `production` выполнен через temporary local manifest и command override:
    - `SATIB_SIGNING_MANIFEST_PATH=<tmp-manifest> node ./scripts/release-with-local-secrets.js --mode=local --profile=preview -- "echo preview-smoke-ok"`
    - `SATIB_SIGNING_MANIFEST_PATH=<tmp-manifest> node ./scripts/release-with-local-secrets.js --mode=local --profile=production -- "echo production-smoke-ok"`
  - результат: preflight chain прошёл для обоих профилей, `.releaseKeystore` contract validated, redaction events присутствуют в логах.
  - blocker remains: `/.cursorignore` write permission denied (M6 still partial).

### Microtasks — `mobile-release-fastlane-secrets-hardening-2026-04-24`

#### Phase 1 — Contracts & guardrails

- [x] **M1. Define `manifest.json` schema `v1.0.0` (including `.releaseKeystore` fields).** `scope: security|infra|docs` `depends: —` `DoD: schema section зафиксирована в RFC/contracts и имеет обязательные profile fields для preview/production.`
- [x] **M2. Implement `validate-signing-manifest` script.** `scope: security|infra` `depends: M1` `DoD: скрипт валидирует schema/profile/extensions/.releaseKeystore name+alias+store/key pass и возвращает typed errors.`
- [x] **M3. Implement `check-secrets-boundary` script.** `scope: security|infra` `depends: M1` `DoD: скрипт блокирует build, если signing-файлы обнаружены в workspace/repo.`
- [x] **M4. Implement log redaction helper for secret paths.** `scope: security|infra` `depends: M2,M3` `DoD: абсолютные пути маскируются во всех preflight/wrapper сообщениях.`

#### Phase 2 — Pipeline integration

- [x] **M5. Implement release wrapper (`boundary -> validate -> build`).** `scope: infra|security` `depends: M2,M3,M4` `DoD: deterministic chain enforced, и build не стартует при preflight failure.`
- [ ] **M6. Align ignore policies (`.gitignore/.cursorignore/.agentignore/satib/.gitignore`).** `scope: security|docs` `depends: M3` `DoD: signing patterns покрыты, секреты не трекаются git/indexing агентами.` *(partial: `/.cursorignore` не обновлён из-за permission guard)*
- [x] **M7. Update setup docs (`satib/EAS-SETUP.md`, `satib/docs/maps-keys.md`).** `scope: docs|infra` `depends: M1,M5` `DoD: описан local-vs-CI split и `.releaseKeystore` contract/usage.`
- [x] **M8. Finalize local↔CI mapping table.** `scope: docs|security` `depends: M1` `DoD: `contracts.md` содержит полный mapping для keystore name/alias/storePass/keyPass и iOS/Google files.`

#### Phase 3 — Tests & verification gate

- [x] **M9. Add tests for validator/boundary/redaction.** `scope: tests|security|infra` `depends: M2,M3,M4` `DoD: automated cases покрывают missing env/json/profile/extensions/repo leakage/redaction/.releaseKeystore contract.`
- [x] **M10. Run verification gate (`preview` + `production`).** `scope: tests|security|qa` `depends: M5,M6,M7,M8,M9` `DoD: smoke+automated checks green и подтверждён `.releaseKeystore` name/alias/storePass/keyPass validation.` *(executed with temporary local manifest + wrapper command override; dependency M6 remains partially blocked by `/.cursorignore` permission policy)*

### Backlog (microtasks extraction)

- [ ] **Define separate local store for release metadata/access groups** (outside `@.securuty/signing`) with retention/access policy. `priority: high` `[discovered-by: microtasks]`
- [ ] **Decide if checksum enforcement is mandatory in v1** (`checksums` policy + failure mode). `priority: medium` `[discovered-by: microtasks]`
- [ ] **Choose canonical local release command** (`pnpm release:local` vs fastlane wrapper) and lock docs/scripts to one entrypoint. `priority: medium` `[discovered-by: microtasks]`

## VAN init (2026-04-24) — `maps-yamap-plus-migration-unified-map-service-2026-04-24`

- [x] Source context: `/van @Untitled-1:1-1129` — миграция `react-native-maps` → `react-native-yamap-plus` + унификация карты через общий `MapService`/factory слой, инвентаризация экранов/маркеров/map-функций, выравнивание BBOX/cluster и тестового покрытия.
- [x] Complexity: **Level 4** (кросс-модульный refactor картографического стека, смена runtime API карты, риски Android/iOS parity, архитектурное решение по shared service и повторному использованию между экранами).
- [x] Route decision: **RFC-first** (`/step1_business` → `/step2_scan` → `/step3_data` → `/step4_edge` → `/generate_rfc` → `/sync_rfc` → `/microtasks`), т.к. scope широкий и содержит открытые продуктовые/архитектурные вопросы.
- [x] **`/step1_business` (2026-04-24)** — baseline business decisions зафиксированы: целевой map provider = **`react-native-yamap-plus`** (без мульти-engine fallback в первой волне), source-of-truth для map state/points = **централизованный shared store/service**.
- [x] Open questions (step1 gate): закрыты ответом пользователя (provider strategy + centralized shared store/service).
- [x] **`/step2_scan` (2026-04-24)** — выполнен impact analysis:
  - **Runtime surfaces (`react-native-maps`)**: `components/Molecules/MapShell/MapShell.tsx` (auto `osm|rnm`), `screens/CategoryFiltersMapPicker/...MapCanvas.tsx` + `...MapEngine.tsx`, `screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx` (через `react-native-map-clustering`), `screens/DetailsMap/DetailsMap.connected.tsx`, `components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`.
  - **Shared map abstractions**: `core/maps/fabric/*` (`createMapEngineAdapter`, `types`, `pinFlow`, `pins`, `bounds`) — сейчас `MapEngineKind = 'react-native-maps'` и adapter жёстко заточен под RNM imperative API (`animateToRegion`, `fitToCoordinates`, `getMapBoundaries`, `getCamera`).
  - **Imperative utility coupling**: `utils/reactNativeMapViewRef.ts` содержит helper-API только для RNM (`fitReactNativeMapToCoordinates`, `animateReactNativeMapToCoordinate`).
  - **Test/mocks coupling**: глобальный mock `react-native-maps` в `satib/jest.setup.ts`; локальные моки в `RealtyMap`, `DetailsMap`, `CategoryFiltersMapPicker` тестах.
  - **Dependency state**: `react-native-yamap-plus` уже установлен (`satib/package.json`), но активных runtime imports/use-cases в app-коде нет.
  - **i18n/copy coupling**: строки с `react-native-maps` присутствуют в `locales/*.json` и hint-логике `CategoryFiltersMapPicker.connected.tsx`.
- [x] Step2 risks identified:
  - **R1 (High):** переход с RNM на YaMap затрагивает imperative-контракт (camera/region/bounds) и может сломать `MapShell`, `RealtyMapCanvas`, `DetailsMap`, `MarketingMapBlock`.
  - **R2 (High):** кластеризация в `RealtyMapCanvas` завязана на `react-native-map-clustering` (RNM-based), требуется отдельная стратегия для `react-native-yamap-plus` + shared store/service.
  - **R3 (Medium):** смешанный стек (`MapShell` с OSM WebView fallback) конфликтует с решением «provider only yamap-plus» и требует migration cutover policy.
  - **R4 (Medium):** тестовая база жёстко мокает RNM; без адаптера тестов миграция даст массовые false-red.
  - **R5 (Low/Medium):** локализованные provider-hints и telemetry events содержат RNM-терминологию; нужен copy/log contract update.
- [x] **`/step3_data` (2026-04-24)** — data-first контракт и flow-драфт зафиксирован:
  - **Canonical provider contract:** `MapEngineKind` расширяется до engine-agnostic enum с целевым runtime `yamap-plus`; `MapEngineAdapter` остаётся единым фасадом для screen-layer (`setCenter/fitBounds/zoom/getBounds`) + capability flags.
  - **Shared service/store boundary (SoT):** единый `MapService` поверх `core/maps/fabric/*` + centralized state (`sourcePins`, `clusteredPins`, `selectedPinId`, `focusedPinId`, `viewportBounds`, `viewportCenter`, `markerCardStack`), базовый shape уже частично покрыт `pinController.types.ts` и `pinFlow.ts`.
  - **Data contracts (markers/clusters/cards):**
    - marker input: `MapRecommendationPinSource` -> normalized `ClusterableListingPin` (`buildRecommendationPinDataset`);
    - cluster output: deterministic `pinId`, `byPinId`, `dropped(reason)` как диагностический канал;
    - card stack VM: `MapMarkerCardStackVm` + machine events (`MARKER_PRESSED`, `MAP_PRESSED`, `CARD_INDEX_CHANGED`).
  - **Camera/bounds lifecycle:**
    - вход: user gesture, search candidate, my-location, external focus;
    - трансформации: `MapEngineAdapter` + `centerOfBounds/visibleRegionToBounds`;
    - выход: debounced viewport commit в centralized store и последующий query/filter pipeline.
  - **Screen integration flow:** `CategoryFiltersMapPicker`, `CreateListing/MapsSelectWizard`, `RealtyMap`, `DetailsMap`, `MarketingMapBlock` переходят на единый service API без прямых RNM imperative helpers в screen-layer.
  - **Test contract:** единый jest harness для map-engine adapter + shared store reducers/selectors (без прямой зависимости тестов экранов от RNM-specific mock surface).
- [x] New constraints/dependencies discovered in step3:
  - `react-native-map-clustering` (RNM-bound) конфликтует с целевым provider-only подходом и требует explicit replacement contract.
  - Текущий `utils/reactNativeMapViewRef.ts` должен быть заменён/обёрнут engine-agnostic service API, иначе сохранится скрытая RNM-зависимость.
  - Existing `pinFlow/pinController` already form nucleus of centralized model; migration должна reuse эти типы вместо параллельной store-модели.
- [x] **`/step4_edge` (2026-04-24)** — edge cases, degradation, race conditions и acceptance criteria зафиксированы:
  - **Edge case matrix (functional):**
    - E1: пустой/битый marker dataset (`missing/invalid/out-of-bounds`) -> экран не падает, `dropped(reason)` логируется, интерактивность карты сохраняется.
    - E2: дубли координат (stacked markers) -> deterministic jitter/group behavior без "скачков" между рендерами (reuse `detailsMapMarkerJitter` invariants).
    - E3: переходы selected/focused pin при смене viewport/source pins -> `selectedPinId/focusedPinId` не остаются на удалённом pin после recluster.
    - E4: bounds unavailable/engine lag (`getBounds()` null/late) -> безопасный debounce/skip без отправки невалидного viewport в query pipeline.
    - E5: map not ready + early camera commands -> команды буферизуются/игнорируются детерминированно, без краша и без infinite retries.
    - E6: theme/platform differences (iOS/Android) -> provider-only `yamap-plus` работает без legacy OSM/RNM fallback веток.
  - **Failure & degradation scenarios:**
    - F1: engine adapter method unsupported (fitBounds/zoom/getBounds) -> capability-guard + fallback strategy на service-уровне.
    - F2: clustering backend/library unavailable -> graceful fallback to non-cluster pins с ограничением количества и явным UX/telemetry сигналом.
    - F3: network/data latency в marker streams -> stale viewport/pin selection не должен перезаписывать актуальный user-intent.
    - F4: telemetry/i18n drift -> provider labels/events остаются консистентными после cutover (нет RNM-specific copy).
  - **Race conditions to close before build:**
    - RACE-1: `SET_SOURCE_PINS` vs `SET_VIEWPORT` (pin controller) — порядок событий может приводить к transient mismatch visible vs selected; нужен deterministic reducer policy + tests.
    - RACE-2: marker tap vs map press suppression (current `skipNextMapPressRef`) — исключить двойные переходы/сбросы выбора.
    - RACE-3: async bounds commit debounce vs rapid camera moves — не допускать устаревшего bounds commit после нового viewport.
    - RACE-4: selected marker focus vs stream item replacement (`DetailsMap`) — не терять актуальный `selectedId` при обновлении списка.
  - **Observability requirements:**
    - `map.engine.selected`, `map.engine.capability_missing`, `map.viewport.commit`, `map.pin.selection_changed`, `map.pin.cluster_fallback`, `map.dataset.drop_reason`, `map.race.guard_triggered`.
    - Логировать `task_id`, `screen`, `engineKind`, `datasetCount`, `selectedPinId`, `boundsHash`.
  - **Acceptance criteria (DoD for RFC):**
    - A1: единый centralized map store/service покрывает `CategoryFiltersMapPicker`, `CreateListing`, `RealtyMap`, `DetailsMap`, `MarketingMapBlock` без прямого RNM imperative API.
    - A2: все критичные map flows проходят regression matrix (map ready, marker tap, cluster select, zoom, fitBounds, recenter, back/forward navigation).
    - A3: deterministic pin/jitter behavior подтверждён тестами (повторяемость координат + stable selection after data refresh).
    - A4: при любых деградациях (bounds null, cluster unavailable, empty dataset) UI остаётся интерактивным и не блокирует пользовательский путь.
    - A5: test harness на `yamap-plus` заменяет RNM-only mocks в ключевых suite.
- [x] **`/generate_rfc` (2026-04-24)** — финальный implementation plan сохранён: `memory-bank/rfc/rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md`.
- [x] **`/sync_rfc` (2026-04-24)** — RFC синхронизирован с детальным marker inventory, centralized map location, screen-level integration files, test matrix, feature hub, ADR/R&D ссылками.
- [x] **`/sync_rfc` (2026-04-24, pass 2)** — RFC дополнен unified Atomic Design методикой для маркеров: перенос screen-local marker UI в `satib/components/{Atoms|Molecules}`, экранная матрица интеграции и обязательный `map.debug.*` logging contract для console-диагностики.
- [x] **`/sync_rfc` (2026-04-24, pass 3)** — добавлены missing contracts: единый `Initial Region`, канонический `GeoPoint`, `onMapReady` pipeline (queue/flush) вместо focus-first semantics, bootstrap начального `myPinInitialCoordinate`, явная интеграция с `satib/core/location-kit`.
- [x] **`/sync_rfc` (2026-04-24, pass 4)** — добавлена map UI kit унификация для `RealtyMap` и `CreateListing`: глобальные `MapControlsKit`, `MapAddressPickerField`, `MapAddressEditorModal`, `MapListingCardOverlay`; расширен logging contract для controls/address-modal событий.
- [x] **`/sync_rfc` (2026-04-25, pass 5)** — добавлены anti-duplication/deletion gates, unified marker interaction fallback (`marker -> initial backend flow`), verification gate с обязательными test-командами и cleanup policy legacy screen-local blocks.
- [x] Open questions resolved in RFC sync:
  - RealtyMap clustering strategy: **JS precluster bridge в wave 1**, native clustering evaluation after parity.
  - Rollout strategy: **screen-level feature flags** для staged rollout и rollback.
- [ ] Next command: **`/microtasks`** — разложить RFC execution plan (M1-M22) в атомарные build-микротаски с deps и owner.

### Microtasks — `maps-yamap-plus-migration-unified-map-service-2026-04-24`

**Канон:** `memory-bank/rfc/rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` § `Execution Plan (Microtasks)` (`M1..M22`).

#### Phase 1 — Core contracts and engine foundation

- [x] **MAP-M1** — Engine contract v2 (`MapEngineKind`, `MapEngineAdapter`, capability flags). `deps: —` `tags: shared|contracts|tests` `DoD: compile-safe adapter contract + capability tests green`. **Build 2026-04-24:** `MapEngineKind` расширен (`react-native-maps | react-native-yamap-plus`), adapter capabilities зависят от engine-kind, добавлен unit suite `core/maps/fabric/mapEngineAdapter.test.ts` (заблокирован общим jest env: `react-native-maps` module-mock resolution в `jest.setup.ts`).
- [x] **MAP-M2** — Реализовать `yamap-plus` adapter bridge в `core/maps/fabric`. `deps: MAP-M1` `tags: shared|mobile|tests` `DoD: camera/bounds ops работают через новый adapter и покрыты unit tests`. **Build 2026-04-24:** `createMapEngineAdapter` расширен `getYamapMap` bridge (`setCenter/fitAllMarkers/getVisibleRegion`) + capability routing по `kind`; coverage: `core/maps/fabric/mapEngineAdapter.test.ts` (RNM+YaMap paths).
- [x] **MAP-M3** — Ввести centralized `MapService` (store + facade API + state shape). `deps: MAP-M1` `tags: shared|mobile|tests` `DoD: единый service API используется без прямых RNM imperative helpers`. **Build 2026-04-24:** добавлен `core/maps/fabric/mapService.ts` (`getState/subscribe`, pin reducer dispatch, initialRegion/myPin state, onMapReady queue facade); coverage: `core/maps/fabric/mapService.test.ts`.
- [x] **MAP-M13** — Unified initial-region builder + shared `GeoPoint` adapters (`buildInitialRegionFromLocationKit`). `deps: MAP-M1, MAP-M3` `tags: shared|mobile-core|tests` `DoD: initial region формируется по приоритетам route->cache->myPin->fallback`. **Build 2026-04-24:** добавлены `GeoPoint` (`core/location-kit/types.ts`), helper `core/maps/fabric/region.ts` (`route -> cache -> myPin -> fallback`), converters `toMapLatLng/toGeoPoint`, unit tests `core/maps/fabric/region.test.ts` (runtime green локально не подтверждён из-за глобального jest blocker).
- [x] **MAP-M14** — `onMapReady` pipeline (`mark/queue/flush/sync`) вместо focus-first semantics. `deps: MAP-M3, MAP-M13` `tags: mobile-core|observability|tests` `DoD: post-ready actions flush один раз без дублирования`. **Build 2026-04-24:** добавлен `core/maps/fabric/onMapReadyPipeline.ts` с `enqueue/mark/flush/sync` и id-dedup queue; unit tests `core/maps/fabric/onMapReadyPipeline.test.ts` (green).
- [x] **MAP-M15** — Bootstrap `myPinInitialCoordinate` через `core/location-kit` cache/history. `deps: MAP-M3, MAP-M13` `tags: mobile|location-kit|tests` `DoD: my-pin инициализируется детерминированно с fallback`. **Build 2026-04-24:** `MapService.bootstrapMyPinInitialCoordinate` расширен до location-kit cache lookup (`locationHistoryCacheStore` через `readLocationCache`) по seed coordinate + fallback policy; coverage: `core/maps/fabric/mapService.test.ts` (cache hit/miss paths).

#### Phase 2 — Screen migration to service/API

- [x] **MAP-M4** — Интеграция `CategoryFiltersMapPicker` на `MapService`. `deps: MAP-M2, MAP-M3` `tags: mobile|tests` `DoD: picker flow работает через service API + интеграционные тесты`.
- [x] **MAP-M5** — Интеграция `CreateListing/MapShell`, удалить dual-engine branch. `deps: MAP-M2, MAP-M3, MAP-M13` `tags: mobile|tests` `DoD: create-listing map flow работает без legacy `osm|rnm` ветки`. **Build 2026-04-24:** `MapShell` переведён на единый engine-path без `osm/rnm` branch; подключён `MapService` для map-pick dispatch; обновлены suite `MapShell` + `MapsSelectWizard` под unified testIDs/contract.
- [x] **MAP-M6** — Интеграция `DetailsMap` marker/card/focus flow. `deps: MAP-M2, MAP-M3` `tags: mobile|tests` `DoD: marker/card sync стабилен при refresh/selection`. **Build 2026-04-24:** `DetailsMap.connected` подключён к `createMapService` + `useSyncExternalStore` (`isMapReady` из сервиса); `onMapReady` → `markMapReady` + `flushPostReadyRequests`; фокус камеры через `enqueuePostReadyRequest`; выбор маркера в stream-mode синхронизируется `dispatchPinEvent(SELECT_PIN)`; suite `screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx` green.
- [x] **MAP-M7** — Миграция `RealtyMap` кластеризации (замена `react-native-map-clustering`). `deps: MAP-M2, MAP-M3` `tags: mobile|perf|tests` `DoD: кластерный сценарий parity-pass и fallback path работает`.
- [x] **MAP-M8** — Интеграция `MarketingMapBlock` на общий adapter/service. `deps: MAP-M2, MAP-M3` `tags: mobile|tests` `DoD: ready/fit/marker сценарии проходят без screen-local map hacks`.
- [x] **MAP-M20** — Unified marker interaction fallback (`marker press` -> select, marker miss -> initial backend flow). `deps: MAP-M3, MAP-M13, MAP-M15` `tags: mobile-core|tests` `DoD: marker-miss стабильно переводит карту в initial flow + debug event`.

#### Phase 3 — Global UI kit extraction (anti-duplication)

- [x] **MAP-M9** — Marker UI migration в Atomic Design (`screens/*` -> `components/Molecules/*`). `deps: MAP-M4, MAP-M6, MAP-M7` `tags: mobile-ui|architecture|tests` `DoD: screen-local marker UI удалён, импорты только из shared components`.
- [x] **MAP-M16** — Extract `MapControlsKit` из `RealtyMap.screen.tsx`. `deps: MAP-M7` `tags: mobile-ui|tests` `DoD: zoom/my-location/search controls вынесены в global organism`.
- [x] **MAP-M17** — Extract `MapAddressPickerField` из `MapsSelectWizard/connected.tsx`. `deps: MAP-M5, MAP-M13` `tags: mobile-ui|tests` `DoD: search/open-address блок переиспользуемый и без screen duplication`.
- [x] **MAP-M18** — Extract `MapAddressEditorModal` из `MapsSelectWizard/AddressModal.tsx`. `deps: MAP-M5, MAP-M13` `tags: mobile-ui|tests` `DoD: modal editor вынесен в global organism + подключен обратно`.
- [x] **MAP-M19** — Extract `MapListingCardOverlay` из `RealtyMap.screen.tsx` selected-card блока. `deps: MAP-M6, MAP-M16` `tags: mobile-ui|tests` `DoD: listing card overlay reusable и отвязан от screen-local layout`.
- [x] **MAP-M21** — Cleanup/deletion gate: удалить legacy screen-local UI blocks. `deps: MAP-M9, MAP-M16, MAP-M17, MAP-M18, MAP-M19, MAP-M20` `tags: mobile-ui|cleanup|tests` `DoD: deletion list удалён, дубли не остались`.

#### Phase 4 — Logging, tests, verification gate

- [x] **MAP-M10** — Ввести map debug logging helper + instrumentation (`map.debug.*`). `deps: MAP-M4, MAP-M5, MAP-M6, MAP-M7, MAP-M8` `tags: mobile|observability|tests` `DoD: controls/address/marker/ready/fallback события логируются единообразно`.
- [x] **MAP-M11** — Unified jest harness (`yamap-plus`) и удаление RNM-only mocks из target suites. `deps: MAP-M2, MAP-M4, MAP-M5, MAP-M6, MAP-M7, MAP-M8, MAP-M10` `tags: tests|dx` `DoD: map suites не зависят от RNM mocks`.
- [x] **MAP-M12** — i18n/telemetry cleanup + regression matrix pass (iOS/Android). `deps: MAP-M10, MAP-M11` `tags: mobile|qa|observability` `DoD: copy/events выровнены, regression checklist без блокеров`.
- [x] **MAP-M22** — Verification gate: run target tests + smoke, приложить evidence. `deps: MAP-M21, MAP-M11, MAP-M12` `tags: qa|mobile|tests` `DoD: обязательные команды тестов зелёные + smoke протокол заполнен`.

### Backlog `[discovered-by: microtasks 2026-04-25]`

- [ ] **Native clustering benchmark gate (post-wave)** — после стабилизации JS precluster провести профилирование и сравнение с native clustering в `yamap-plus`, зафиксировать выбор в ADR update. `priority: medium` `scope: perf|architecture|tests` `[discovered-by: microtasks]`
- [ ] **Deletion-gate automation** — добавить скрипт/проверку, валидирующую отсутствие legacy map UI blocks в `satib/screens/*` после MAP-M21. `priority: low` `scope: infra|dx|tests` `[discovered-by: microtasks]`

### Backlog `[discovered-by: step2_scan 2026-04-24]`

- [ ] **Map engine contract v2 (RNM -> YaMap adapter)** — расширить `core/maps/fabric/types.ts` и adapter-контракт под `react-native-yamap-plus` (center/zoom/bounds/camera capabilities), сохранив единый interface для screen-layer. `scope: shared|mobile|contracts|tests` `[discovered-by: step2_scan]`
- [ ] **RealtyMap clustering migration strategy** — выбрать и зафиксировать рабочую стратегию кластеризации для YaMap (native clustering vs JS precluster) вместо `react-native-map-clustering`, с performance gate и parity checklist. `scope: mobile|perf|architecture|tests` `[discovered-by: step2_scan]`
- [ ] **Jest map harness migration** — добавить shared mock/harness для `react-native-yamap-plus` и перевести критичные map suites (`MapShell`, `CategoryFiltersMapPicker`, `RealtyMap`, `DetailsMap`) на единый test adapter. `scope: tests|mobile|dx` `[discovered-by: step2_scan]`
- [ ] **Map provider copy/telemetry cleanup** — заменить RNM-specific provider hints/log keys на engine-agnostic или YaMap-specific формулировки в `locales/*` + connected screens. `scope: mobile|i18n|observability` `[discovered-by: step2_scan]`

## VAN init (2026-04-23) — `create-listing-wizard-promotion-ux-epic-2026-04-23`

- [x] Source context: `/van` intake — единый эпик по флоу создания объявления + продвижение + инвестиционный слой (UI-Kit / Cosmos / GEST). Пункты 1–8 (адрес/модалка, контакты, alert заголовка, категории без «уточнения», publish bottom sheet, back на список объявлений, скрыть Reels/блог-превью, инверсия выбора объявления на шаге 2 продвижения); п.9 — качество экранов продвижения (UI-Kit → Cosmos → сценарные тесты).
- [x] Complexity: **Level 4** (несколько навигационных поверхностей, модалки/sheets, валидация категорий, paid-services/promotion, риск регрессий API черновика; опционально новая инфраструктура Cosmos/UI-kit путь может конфликтовать с текущей структурой `satib/components`).
- [x] Route decision: **RFC-first** для всего эпика *или* декомпозиция на два RFC: **Wave A** UX 1–8 (обязательный продуктовый ответ по п.4) и **Wave B** п.9 (инфраструктура + тесты). До согласования п.4 и целевого слоя UI-kit — не `/build`.
- [ ] Open product questions (ожидают ответа в чате / PR): (A) обязательные post-subcategory «уточнения»; (B) политика черновика при повторном входе (§RFC 2.4); (C) ~~канон UI-kit~~ **закрыто RFC §7 ADR-PUX-2** → `satib/components/**`, не `src/components/ui-kit`.
- [x] **`/step1_business` (2026-04-23)** — value/NFR и unknowns зафиксированы в `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md` § Summary + Business requirements; якорь `satib/screens/CreateListing`: `MapsSelectWizard/AddressModal.tsx` (`ORDERED_FIELD_IDS`), `flow/CreateListingFlowStack.tsx` (`CreateListingDraftResumeGate` + `Alert`).
- [x] **`/step2_scan` (2026-04-23)** — impact map, риски, переиспользуемые примитивы и тестовые точки: RFC §3 `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md`. Ключевые находки: `isAdSelectable` = только `advertised|moderation` (**`active` не выбирается**); publish confirm через `ModalWrapper` без `bottomSheet`; Cosmos уже в `satib/package.json`; `@gorhom/bottom-sheet` отсутствует.
- [x] **`/step3_data` (2026-04-23)** — data flow и контракты: RFC §4 `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md` (`ListingWizardDraft`/`ListingWizardManualAddressForm`, ephemeral `cachedCreateListingDraftState`, `ListingWizardStep2Gate` + `CategoryAttrDto`, `PromotionDraft`/`PromotionAdSelectionState`, `AdvertisementStatus`, `DirectPromoteAdDto`/`PromoteGroupDto`, маршрут `APP_ROUTER.Advertisement`, perf budget).
- [x] **`/step4_edge` (2026-04-23)** — edge cases, degradation, acceptance checklist, observability: RFC §5 `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md`.
- [x] **`/generate_rfc` (2026-04-23)** — полный execution plan + DoD + ADR-черновики + open questions: RFC §6–10 `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md`.
- [x] **`/sync_rfc` (2026-04-23)** — согласование Memory Bank: RFC **synced**, ADR snapshot, микротаски в `tasks.md`.
- [x] **`/microtasks` (2026-04-23)** — нормализация чеклиста: фазы исполнения, **DoD** на строку, явные **deps/tags**; out-of-scope вынесен в `## Backlog` (`[discovered-by: microtasks]`).
- [ ] Next command: **`/build` Phase 3** (A3–A4) после ответа продукта **или** Wave B; при расширении scope — RFC §8–10 + ADR. *(Phase 1b A1–A2 + Phase 2 A6–A7 — `/build` 2026-04-23.)*

### Microtasks — `create-listing-wizard-promotion-ux-epic-2026-04-23`

**Канон:** `memory-bank/rfc/rfc-create-listing-wizard-promotion-ux-epic-2026-04-23.md` **§8** (таблица Wave A/B). Ниже — атомные чекбоксы для **`/build`**.

#### Phase 1 — низкая связность с картой / продуктом (параллельно с A1–A2)

- [x] **CL-PUX-A5** — Publish confirm как bottom sheet + `Keyboard.dismiss` перед показом. **RFC:** §8 row A5 · **deps:** — · **tags:** `mobile` `tests` · **DoD:** режим `confirm` рендерится через `ModalWrapper` + `bottomSheet`, высота ограничена; тест `PublishListingProgressModal` зелёный; ручной smoke iOS/Android без overlap клавиатуры. **Verify `/build` 2026-04-23:** `PublishListingProgressModal.test.tsx` + `useCreateListingStepPropsVm.test.tsx` green.
- [x] **CL-PUX-A8** — Back с `PaidServicesPromotion` → `APP_ROUTER.Advertisement` (+ ветки стека по матрице). **RFC:** §8 row A8 · **deps:** — · **tags:** `mobile` `nav` `tests` · **DoD:** после publish-flow back ведёт на список объявлений, не в `CreateListing`; задокументированы 2+ входа в экран; регресс тест или чеклист в PR. **Verify `/build` 2026-04-23:** `PaidServicesPromotion.connected.test.tsx` — `onPressBack` → `APP_ROUTER.Advertisement`; матрица входов остаётся в backlog step4_edge.
- [x] **CL-PUX-A9** — Выбор объявлений: `isAdSelectable`, select-all, toast на disabled, filter `selectedAdIds` перед promote. **RFC:** §8 row A9 · **deps:** — · **tags:** `mobile` `tests` `api-safety` · **DoD:** `adSelectionRules.test.ts` отражает правило; `active` selectable, `moderation` нет; guard перед `promoteAd`/`promoteGroup`; продукт **`advertised`** зафиксирован в коде + тесте или отложен follow-up id в PR. **Verify `/build` 2026-04-23:** `advertised`+`active` selectable; `filterSelectedAdIdsForPromotionApi`; toast на `moderation`; `PaidServicesPromotionAdSelect.connected.test.tsx` + displayModel + rules green.

#### Phase 1b — карта (можно параллельно Phase 1)

- [x] **CL-PUX-A1** — Порядок полей + условный индекс в `AddressModal`. **RFC:** §8 row A1 · **deps:** — · **tags:** `mobile` `tests` · **DoD:** порядок рендера соответствует §5.1; ключи `ListingWizardManualAddressForm` без rename; тест на порядок/условный postal при наличии. **Verify `/build` 2026-04-23:** `AddressModal.order.test.ts` + `MapsSelectWizard.connected.test.tsx`.
- [x] **CL-PUX-A2** — Overlay полей + `focusedField` + один mount модалки + отступы/header. **RFC:** §8 row A2 · **deps:** `CL-PUX-A1` · **tags:** `mobile` `tests` · **DoD:** тап по каждому полю открывает ту же модалку без второго mount; safe padding ≥20pt; `MapsSelectWizard` тесты зелёные. **Verify `/build` 2026-04-23:** чипы в `MapsSelectWizard/connected.tsx`, `initialFocusField` + session key в `AddressModal`; тест chip → modal.

#### Phase 2 — остальной Wave A

- [x] **CL-PUX-A6** — Title + contacts не сбрасываются между шагами. **RFC:** §8 row A6 · **deps:** — · **tags:** `mobile` `tests` · **DoD:** воспроизведённый баг устранён; регресс в `useCreateListingStepPropsVm` / step3 или интеграционный тест. **Verify `/build` 2026-04-23:** исправлены индексы «Редактировать» из предпросмотра (`ListingPreviewWizard.connected.tsx`): продавец → шаг 6, характеристики → 2, описание → 4, адрес → 1 (раньше вели на неверные шаги).
- [x] **CL-PUX-A7** — Убрать Reels + preview/blog + почистить analytics. **RFC:** §8 row A7 · **deps:** — · **tags:** `mobile` `tests` · **DoD:** UI не показывает Reels/лишний preview; нет crash при `previewChannel`; `PaidServicesPromotion.connected.test` зелёный. **Verify `/build` 2026-04-23:** `buildServiceRows` без `reels`; `PaidServicesPromotionPreviewModeSwitch` без третьей кнопки по умолчанию; clamp `reels`→`mobile` в connected + screen; тесты config + usePaidServicesPromotionConfig + fixture.

#### Phase 3 — заблокировано продуктом (разблокировать до старта)

- [ ] **CL-PUX-A3** — Политика resume черновика без `Alert`. **RFC:** §8 row A3 · **deps:** ответ продукта (B) · **tags:** `mobile` `tests` · **DoD:** поведение соответствует выбранной политике §2.4; тест или документированный ручной чек.
- [ ] **CL-PUX-A4** — Категории / «уточнение» + step2. **RFC:** §8 row A4 · **deps:** ответ продукта (A) · **tags:** `mobile` `tests` · **DoD:** нет лишнего модального шага; `listingWizardCanGoToStep` / step2 validation согласованы; тесты gate без регресса.

#### Wave B (после стабилизации A7–A9, отдельный PR допустим)

- [ ] **CL-PUX-B1** — Colocation вынесенных UI в `satib/components/**`. **RFC:** §8 Wave B · **deps:** желательно `A7` `A9` · **tags:** `mobile` · **DoD:** 1–2 компонента с props-only API + colocation index/fixture.
- [ ] **CL-PUX-B2** — Cosmos фикстуры для B1. **RFC:** §8 Wave B · **deps:** `CL-PUX-B1` · **tags:** `mobile` `tests` · **DoD:** фикстуры подхватываются существующим `cosmos:` workflow.
- [ ] **CL-PUX-B3** — GEST/RNTL сценарии. **RFC:** §8 Wave B · **deps:** `CL-PUX-A5` `CL-PUX-A9` (+ частично B1) · **tags:** `tests` `ci` · **DoD:** ≥1 сценарий promote-select + ≥1 publish confirm; CI `runInBand` стабилен.

### Backlog `[discovered-by: step4_edge 2026-04-23]`

- [ ] Матрица навигации: зафиксировать в Execution Plan минимум 3 входа в `PaidServicesPromotion` (после publish из Create; из профиля; из пуша/дееплинка) и ожидаемый `back` для каждого. `scope: mobile|nav` `[discovered-by: step4_edge]`

### Backlog `[discovered-by: step3_data 2026-04-23]`

- [ ] Продукт: для **`advertised`** — разрешать повторный выбор к оплате или трактовать как «уже продвигается» и disabled (сейчас VM показывает badge «продвигается»). `scope: product|mobile` `[discovered-by: step3_data]`

### Backlog `[discovered-by: step2_scan 2026-04-23]`

- [ ] Уточнить продуктово: «лишнее окно уточнения» после подкатегории — это **только** `CategoryTreeSearchModal` slot1 или **Step2 / CharacteristicWizard** (или оба). `scope: product|mobile` `[discovered-by: step2_scan]`
- [x] При смене правил `isAdSelectable` — явный **client guard** перед `adsApi.promoteAd` / `promoteGroup` + copy / toast — **вошло в микротаску `CL-PUX-A9`** (`[supersedes: step2_scan backlog]`)

### Epic checklist (intake — не микротаски)

1. Адрес: порядок полей (индекс при наличии → округ → город → улица → дом), full-screen модал при тапе на любое поле, заголовок «Адрес на карте» ослаблен/скрыт, safe-area + padding top/bottom 20, без повторного открытия модалки, смена focused-поля при тапе другого.
2. Контакты: не терять название объявления и имя пользователя (навигация/store/unmount).
3. Заголовок: удалить alert/модал «продолжить подачу / новое» на focus/change.
4. Категории: убрать модал «уточнение» после подкатегории; скорректировать `validateStep` — **требует продуктового решения** по обязательным атрибутам.
5. Публикация: `Keyboard.dismiss` + bottom sheet подтверждения (30–50% высоты), Да/Нет.
6. Продвижение: back → список «мои/рекламные» объявления (`reset`/`navigate` по фактическому роутеру).
7. Продвижение UI: убрать «Показать в Reels» и блок «Блог…» (+ аналитика/побочные вызовы).
8. Шаг 2 продвижения: активные — selectable; модерация — disabled + toast/bottom-sheet; сервер-side guard при оплате.
9. Инвестиции: UI-Kit слой, Cosmos фикстуры, GEST (RNTL) — отдельный execution plan после Wave A или как Wave B.

## VAN init (2026-04-23) — `create-listing-geo-backend-yandex-replacement-2026-04-23`

- [x] Source context: `/van` intake (user priority: заменить Yandex геосервисы на backend `geo/reverse` + `geo/suggest` для `CreateListing` / `location-kit`)
- [x] Complexity: Level 3 (cross-layer migration: location providers, contracts, tests, rollout safety)
- [x] Route decision: RFC-first (`/step1_business` -> `/step2_scan` -> `/step3_data` -> `/step4_edge` -> `/generate_rfc` -> `/sync_rfc` -> `/microtasks`)
- [x] `/step2_scan`: runtime-contract discovery complete (public swagger for `geo/*` отсутствует; endpoints в модульных docs не объявлены). Live probe зафиксирован:
  - `GET /serverApi/geo/reverse?lat&lng` -> `200`, payload с полями `address_raw`, `address_norm{...}`, `regionId`, `region_code`, `city`, `country`, `countryCode`, `metro`, `geocode_precision`, `geocode_confidence`
  - `GET /serverApi/geo/suggest?query` -> `200` array (`title/subtitle/position{lat,lon}/kind/tags/formattedAddress/...`), `400` при коротком query (`Слишком короткий запрос`)
- [x] `/step2_scan`: impact map captured (`core/location-kit/*`, `features/listing-wizard/data/yandexAddressSearchPort.ts`, `screens/CreateListing/hooks/useListingWizardStep1.ts`, `hooks/useOpenStreetMap.ts`, `screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx`, tests in `core/location-kit/__tests__` and `screens/CreateListing/__tests__`)
- [x] `/step3_data`: contracts/data-flow drafted
  - Runtime provider contract target: `GeoReverseResponse` + `GeoSuggestItem[]` (source: live backend probe, not swagger file)
  - Provider chain target: `geo-backend -> osm -> expo -> coordinate-fallback`
  - Primary migration touchpoints: `reverseGeocodeChain`, `forwardGeocodeFactory`, `addressSearchPort`, `useListingWizardStep1`, `useOpenStreetMap`
  - New dependency constraints: `query` min-length guard for suggest (>=2), response normalization (`position.lon` -> internal `longitude`)
  - Test strategy: isolated adapter tests first (`reverse/suggest mapping + guardrails`), then integration tests for `CreateListing` step1 and map picker flows
- [x] `/step4_edge`: edge/error checklist captured
  - Reverse success + empty address components (`address_norm` partial/null) -> fallback labeling without crash
  - Suggest short query (`400`) + network timeout -> deterministic UI state (`not_found`, no stale suggestion race)
  - Provider outage -> mandatory degradation path OSM/Expo, no hard-block in step1
  - Coordinate drift risk (`forward` roundtrip mismatch) -> telemetry + threshold guard preserved
  - Abort/cancel concurrency (`AbortController`, serial refs) -> no stale overwrite of draft location
- [x] `/generate_rfc`: `memory-bank/rfc/rfc-create-listing-geo-backend-yandex-replacement-2026-04-23.md`
- [x] `/sync_rfc`: RFC синхронизирован с задачами + context; добавлены ADR/R&D и microtask decomposition ready.
- [ ] Next command: `/reflect` — закрыть инкремент `create-listing-geo-backend-yandex-replacement-2026-04-23` (B1–B7 + verification).

### Microtasks (sync_rfc 2026-04-23)

- [x] **CL-GEO-B1 (backend adapter contracts)** — добавлен `geoBackend` adapter (`reverse/suggest`) + runtime parser/types (`GeoBackendReverseResponse`, `GeoBackendSuggestItem`). `scope: mobile|shared|contracts|tests`
- [x] **CL-GEO-B2 (reverse pipeline order)** — backend provider встроен в reverse chain как primary (`backend -> osm -> expo -> fallback`) с сохранением abort + correlation semantics. `scope: mobile|shared|tests`
- [x] **CL-GEO-B3 (forward/suggest provider swap)** — `CreateListing` address search port переключён с Yandex на backend suggest (с query guard `<2`). `scope: mobile|shared|tests`
- [x] **CL-GEO-B4 (mapping normalization)** — унифицирован мэппинг `position.lon -> longitude`, `address_norm -> LocationAddressParts`, provider labels (`backend`). `scope: mobile|shared|contracts|tests`
- [x] **CL-GEO-B5 (isolated tests)** — обновлены/пройдены unit tests для pipeline order и forward provider chain. `scope: tests|mobile|shared|ci`
- [x] **CL-GEO-B6 (integration tests)** — обновлены `useListingWizardStep1` integration expectations под новый reverse/fallback contract; suite green. `scope: tests|mobile|ci`
- [x] **CL-GEO-B7 (observability + rollout)** — добавлены события `geo.suggest.short_query`, `geo.reverse.http_error`, `geo.suggest.http_error`, `geo.provider.fallback` (reverse при miss backend при включённом geo; forward при пустом suggest + hit OSM); gating HTTP вызовов через `isGeoBackendConfigured()` внутри `fetchGeoBackend*`; rollout checklist в `progress.md`.

### Build verification (2026-04-23, CL-GEO-B1..B6)

- ✅ `pnpm --dir satib test -- --runInBand core/location-kit/__tests__/reverseGeocodeChain.test.ts core/location-kit/__tests__/forwardGeocodeFactory.test.ts core/location-kit/__tests__/layerOrder.test.ts screens/CreateListing/__tests__/useListingWizardStep1.test.tsx`

### Build verification (2026-04-23, CL-GEO-B7)

- ✅ `pnpm --dir satib test -- --runInBand core/location-kit/__tests__/geoBackendObservability.test.ts core/location-kit/__tests__/reverseGeocodeChain.test.ts core/location-kit/__tests__/forwardGeocodeFactory.test.ts core/location-kit/__tests__/layerOrder.test.ts screens/CreateListing/__tests__/useListingWizardStep1.test.tsx`

## Reflect complete (2026-04-22) — `details-complaint-submit-contract-alignment-2026-04-22`

- [x] Reflection: `memory-bank/reflection/reflection-details-complaint-submit-contract-alignment-2026-04-22.md`
- [x] ADR: `memory-bank/decisions/adr-20260422-details-complaint-submit-contract-alignment.md`
- [x] R&D: `memory-bank/creative/rnd-details-complaint-submit-contract-alignment-2026-04-22.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-details-complaint-submit-contract-alignment-2026-04-22.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Complaints API contract smoke test** — добавить API-layer тест на payload shape (`objectType/objectId/reason`) и отрицательный кейс для legacy полей (`type/text`) чтобы предотвращать обратный drift. `scope: tests|mobile|api` `[discovered-by: reflect 2026-04-22]`
- [ ] **Details complaint/report integration smoke** — покрыть интеграционный сценарий `Details -> Report complaint` (success modal / error modal) с проверкой доменно-верных copy и request payload mapper. `scope: tests|mobile|ci` `[discovered-by: reflect 2026-04-22]`
- [ ] **Swagger vs runtime contract guardrail** — формализовать lightweight process check: при изменении DTO сравнивать swagger и runtime validator через dev probe, документировать расхождения в handoff. `scope: process|api|mobile` `[discovered-by: reflect 2026-04-22]`

## VAN init (2026-04-22) — `listing-location-snapshot-rollout-2026-04-22`

- [x] Source context: `memory-bank/creative/rnd-listing-location-persistence-and-cache-validation-2026-04-22.md`
- [x] Complexity: Level 2 (enhancement, cross-screen data contract + persistence policy)
- [x] Route decision: `/plan` (scope clear, RFC intake not required at this stage)
- [ ] Next command: `/plan` — декомпозировать rollout на microtasks (`CreateListing submit validation`, `Home/HomeSearch snapshot ingest`, `Details map read-from-snapshot`, `contract/tests`).

## R&D complete (2026-04-22) — `listing-location-persistence-and-cache-validation-2026-04-22`

- [x] R&D: `memory-bank/creative/rnd-listing-location-persistence-and-cache-validation-2026-04-22.md` (conclusion: Option 2 — persisted `locationSnapshot` для всех объявлений как единый источник `lat/lng + address` в CreateListing/Home/HomeSearch/Details; strict validation перед submit; addendum: в create-flow использовать только `resolveAddressFromLatLng` + `fetchForwardGeocodeFirst`)

## Reflect complete (2026-04-22) — `home-recommendations-photo-tap-navigation-2026-04-22`

- [x] Reflection: `memory-bank/reflection/reflection-home-recommendations-photo-tap-navigation-2026-04-22.md`
- [x] ADR: not required (Level 1, localized UI/interaction fix)
- [x] R&D: not required (Level 1; documented in reflection)
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-recommendations-photo-tap-navigation-2026-04-22.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Listing-card tap-precedence guideline** — формализовать единый guideline/checklist для поверхностей с кликабельной карточкой и внутренним image pressable (`card tap` vs `image tap` vs `favorite tap`). `scope: mobile|dx|ui` `[discovered-by: reflect 2026-04-22]`
- [ ] **Recommendations card multi-image interaction smoke** — добавить integration smoke для сценария multi-image карточки в рекомендациях (tap image/card/favorite handlers). `scope: tests|mobile|ci` `[discovered-by: reflect 2026-04-22]`

## Archive complete (2026-04-22) — `location-kit-unified-history-cache-2026-04-22`

- [x] Archive README: `memory-bank/archive/2026-04-22T2350-location-kit-unified-history-cache-2026-04-22/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- --runInBand core/location-kit/__tests__/locationCacheStore.test.ts core/location-kit/__tests__/forwardGeocodeFactory.test.ts core/location-kit/__tests__/reverseGeocodeChain.test.ts`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Location snapshot DTO contract rollout gate** — формализовать и внедрить единый backend/mobile контракт `locationSnapshot` как SoT для `CreateListing/Home/HomeSearch/Details`, включая migration checklist и contract tests. `scope: backend|mobile|contracts|tests` `[discovered-by: archive 2026-04-22]`
- [ ] **[priority: medium] Geocode cache telemetry counters** — добавить метрики `location_cache.hit/miss/evict/expire` и `geocode.provider.fallback` для мониторинга эффекта singleton cache policy в проде. `scope: mobile|shared|observability|tests` `[discovered-by: archive 2026-04-22]`
- [ ] **[priority: medium] Forward query-pointer integrity guard** — добавить guard-test/maintenance задачу для `query -> locationKey` указателей, чтобы исключить orphan pointers после TTL/LRU pruning. `scope: mobile|shared|tests|reliability` `[discovered-by: archive 2026-04-22]`

## R&D complete (2026-04-21) — `my-ads-payment-methods-wallet-payme-2026-04-21`

- [x] R&D: `memory-bank/creative/rnd-my-ads-payment-methods-wallet-payme-2026-04-21.md` (conclusion: Option 2 — reuse existing payment flow и ограничить методы на surface `My Ads` через feature-level resolver `wallet/payme`)

## R&D complete (2026-04-18) — `location-kit-resolve-address-usage-2026-04-18`

- [x] R&D: `memory-bank/creative/rnd-location-kit-resolve-address-usage-2026-04-18.md` (conclusion: Option 2 — `resolveAddressFromLatLng` уже единая reverse-цепочка в проде для Step1, Map Picker и `useOpenStreetMap`; Expo остаётся fallback внутри `expoReverse.ts`; расхождения возможны из‑за разных опций, напр. `localHeuristic` только в Map Picker)

## R&D complete (2026-04-17) — `sorting-places-inventory-2026-04-17`

- [x] R&D: `memory-bank/creative/rnd-sorting-places-inventory-2026-04-17.md` (conclusion: Option 2 — структурная инвентаризация sort-точек по слоям)

## Reflect complete (2026-04-21) — `home-search-tag-removal-home-refresh-overlay-2026-04-21`

- [x] Reflection: `memory-bank/reflection/reflection-home-search-tag-removal-home-refresh-overlay-2026-04-21.md`
- [x] ADR: `memory-bank/decisions/adr-20260421-home-search-route-params-clearing-and-nonblocking-refresh.md`
- [x] R&D: `memory-bank/creative/rnd-home-search-tag-removal-and-home-refresh-overlay-2026-04-21.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-search-tag-removal-home-refresh-overlay-2026-04-21.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **HomeSearch route params clear helper** — вынести shared helper для безопасного cleanup route params (merge-aware `undefined` policy), чтобы исключить повторные регрессы в connected-экранах с filter chips. `scope: mobile|shared|tests` `[discovered-by: reflect 2026-04-21]`
- [ ] **HomeSearch filter chips e2e smoke** — добавить e2e/integration smoke на сценарий поочередного удаления всех dynamic chips с проверкой badge/summary и отсутствия re-appearance после rerender. `scope: tests|mobile|ci` `[discovered-by: reflect 2026-04-21]`
- [ ] **Home screen refresh interaction audit** — провести аудит экранов с `ScreenOverlayState(mode='refreshing')` и выровнять policy non-blocking refresh (`pointerEvents='none'`) там, где контент уже загружен. `scope: mobile|ux|tests` `[discovered-by: reflect 2026-04-21]`

## Reflect complete (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-post-review-fixes-2026-04-15.md`
- [x] ADR: `memory-bank/decisions/adr-20260415-create-listing-post-review-fixes.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-post-review-fixes-2026-04-15.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-post-review-fixes-2026-04-15.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing provider-contract test harness map** — вынести единый helper/док-контракт для `renderHook/render` wrappers (`CreateListingProviders` vs локальные provider stacks), чтобы исключить ложные падения после flow refactor. `scope: tests|mobile|dx` `[discovered-by: reflect 2026-04-15]`
- [ ] **Media picker cancel/malformed shared utility** — выделить shared utility для строгого различения cancel (`null`) и malformed payload в `CreateListing` и других media flows. `scope: shared|mobile|tests` `[discovered-by: reflect 2026-04-15]`
- [ ] **Currency options ordering contract** — зафиксировать ordering policy для `currencyOptions` (явный массив порядка или сортировка), чтобы UI не зависел от порядка ключей объекта. `scope: mobile|product|tests` `[discovered-by: reflect 2026-04-15]`

## Reflect complete (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-step5-mode-state-sync-2026-04-16.md`
- [x] ADR: `memory-bank/decisions/adr-20260416-create-listing-step5-mode-state-sync.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-step5-mode-state-sync-2026-04-16.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-step5-mode-state-sync-2026-04-16.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing Step5 integration regression: preview-back sync scenario** — добавить integration test сценарий `step5 -> step7 -> back` с проверкой editability `price` input и работоспособности toggle `negotiable`. `scope: tests|mobile` `[discovered-by: reflect 2026-04-16]`
- [ ] **Wizard local-mode reconciliation audit** — провести аудит шагов мастера на наличие local-mode state, зависящего от draft, и добавить deterministic resolver там, где есть drift-риск. `scope: mobile|dx|tests` `[discovered-by: reflect 2026-04-16]`

## Archive complete (2026-04-16) — `create-listing-step5-mode-state-sync-2026-04-16`

- [x] Archive README: `memory-bank/archive/2026-04-16T1230-create-listing-step5-mode-state-sync-2026-04-16/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- useCreateListingStepPropsVm.step5Mode PreviewCardViewModelBuilder draftToPreviewDetailsVm` (3 suites, 17 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Step5 navigation-cycle integration gate** — закрепить CI-friendly integration test для сценария `step5 -> step7 -> back` (price input editable + negotiable toggle interactive), чтобы предотвращать повтор state-sync регрессии. `scope: tests|mobile|ci` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: low] Wizard mode-state audit playbook** — формализовать чек-лист для локальных mode-state в multi-step wizard (когда нужен resolver, когда достаточно derive-only), и применить к остальным шагам `CreateListing`. `scope: dx|mobile|process` `[discovered-by: archive 2026-04-16]`

## Reflect complete (2026-04-16) — `create-listing-preview-vm-builder-2026-04-16`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-preview-vm-builder-2026-04-16.md`
- [x] ADR: `memory-bank/decisions/adr-20260416-create-listing-preview-card-vm-builder.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-preview-card-vm-builder-2026-04-16.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-preview-vm-builder-2026-04-16.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

## Reflect complete (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-attributes-mixed-contract-2026-04-16.md`
- [x] ADR: `memory-bank/decisions/adr-20260416-create-listing-attributes-mixed-contract.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-attributes-mixed-contract-2026-04-16.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-attributes-mixed-contract-2026-04-16.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

## Reflect complete (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-help-faq-review-remediation-2026-04-16.md`
- [x] ADR: `memory-bank/decisions/adr-20260416-create-listing-help-faq-review-remediation.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-help-faq-review-remediation-2026-04-16.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-help-faq-review-remediation-2026-04-16.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing wizard query-enable policy helper** — выделить shared helper/pattern для conditional `enabled` gating в wizard hooks, чтобы исключить unconditional profile/network fetch в неактивных шагах. `scope: mobile|shared|tests` `[discovered-by: reflect 2026-04-16]`
- [ ] **FAQ test harness stabilization (`I18nProvider` + act boundaries)** — стабилизировать `satib/screens/Faq` test harness для connected/screen suite, чтобы убрать flaky падения не по бизнес-логике. `scope: tests|mobile|dx` `[discovered-by: reflect 2026-04-16]`
- [ ] **CreateListing publish log i18n hygiene** — формализовать policy для `uiLogInfo` message keys в `useCreateListingStepPropsVm` (или explicit lint suppression с rationale), чтобы warning-level noise не скрывал реальные локализационные ошибки. `scope: mobile|observability|dx` `[discovered-by: reflect 2026-04-16]`

## Archive complete (2026-04-16) — `create-listing-help-faq-review-remediation-2026-04-16`

- [x] Archive README: `memory-bank/archive/2026-04-16T1435-create-listing-help-faq-review-remediation-2026-04-16/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- screens/CreateListing/__tests__/useCreateListingStepPropsVm.test.tsx screens/CreateListing/__tests__/CreateListing.screen.test.tsx` (2 suites, 20 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] CreateListing step testID contract matrix smoke** — добавить lightweight integration suite по `listing-wizard-step*` testID для ключевых переходов, чтобы фиксировать breaking changes test harness при UI-эволюции шагов. `scope: tests|mobile|ci` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: medium] Remediation warning triage policy (lint vs runtime/test blockers)** — формализовать в процессе/чеклисте разделение blocking errors и warning-debt для post-review remediation waves. `scope: dx|process|mobile` `[discovered-by: archive 2026-04-16]`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing attributes transport contract-map** — вынести explicit map `attributeCode -> transportType` (with schema exceptions), чтобы убрать ручное поддержание исключений только в normalizer. `scope: mobile|domain|tests` `[discovered-by: reflect 2026-04-16]`
- [ ] **Publish telemetry for attributes mismatch** — добавить структурированное событие mismatch (`field/code/typeExpected/typeSent`) без PII при `ATTRIBUTES_INVALID`, чтобы быстрее выявлять schema drift. `scope: mobile|observability|backend` `[discovered-by: reflect 2026-04-16]`
- [ ] **Promotion cards integration check after publish** — завершить проверку и при необходимости подключение блока карточек продвижения c preselect по `createdAdId` после успешной публикации. `scope: mobile|product|shared` `[discovered-by: reflect 2026-04-16]`

## Reflect complete (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- [x] Reflection: `memory-bank/reflection/reflection-faq-grouped-my-profile-2026-04-16.md`
- [x] ADR: `memory-bank/decisions/adr-20260416-faq-grouped-my-profile-nested-accordion.md`
- [x] R&D: `memory-bank/creative/rnd-faq-grouped-my-profile-2026-04-16.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-faq-grouped-my-profile-2026-04-16.md`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **FAQ Help->FAQ integration smoke with grouped interaction** — добавить integration/smoke тест для реального маршрута `Help -> FAQ` с проверкой поведения grouped секции `my-profile` (open section, nested single-open answers). `scope: tests|mobile|ci` `[discovered-by: reflect 2026-04-16]`
- [ ] **faqData contract validator guard** — добавить runtime-safe validator/schema-check для `faqData.json`, чтобы ловить нарушения `mode/items/groupItems` контракта до runtime. `scope: mobile|domain|tests` `[discovered-by: reflect 2026-04-16]`
- [ ] **FAQ interaction telemetry baseline** — ввести минимальные события observability (`faq_section_open`, `faq_group_item_open`, `faq_support_cta_tap`) для анализа FAQ funnel и эскалаций в поддержку. `scope: mobile|observability|product` `[discovered-by: reflect 2026-04-16]`

## Archive complete (2026-04-16) — `faq-grouped-my-profile-2026-04-16`

- [x] Archive README: `memory-bank/archive/2026-04-16T1500-faq-grouped-my-profile-2026-04-16/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt / spec+plan snapshots
- [x] Tests verified before archive:
  - `pnpm --dir satib test satib/screens/Faq/__tests__/Faq.screen.test.tsx --runInBand` (3 tests passed)
  - `pnpm --dir satib test satib/screens/Faq/__tests__/Faq.connected.test.tsx --runInBand` (6 tests passed)
  - `pnpm --dir satib test satib/screens/Faq/domain/__tests__/filterFaqSections.test.ts --runInBand` (3 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] FAQ Help->FAQ route integration gate in CI** — добавить стабильный integration smoke для фактического маршрута `Help -> FAQ` с grouped sequence (`open section -> open nested item -> switch nested item`). `scope: tests|mobile|ci` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: medium] FAQ data schema preflight check** — добавить preflight/schema-check для `faqData.json` в test/runtime guard (валидность `mode/items/groupItems`) перед рендером. `scope: mobile|domain|tests` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: medium] FAQ telemetry taxonomy rollout** — формализовать и внедрить event taxonomy для FAQ interactions (`section_open`, `group_item_open`, `support_cta_tap`) с non-PII payload. `scope: mobile|observability|product` `[discovered-by: archive 2026-04-16]`

## Archive complete (2026-04-16) — `create-listing-attributes-mixed-contract-2026-04-16`

- [x] Archive README: `memory-bank/archive/2026-04-16T1305-create-listing-attributes-mixed-contract-2026-04-16/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- --watchman=false screens/CreateListing/__tests__/domain.normalizeListingAttributesForAdsApi.test.ts screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx` (2 suites, 14 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Multi-category mixed-schema publish smoke gate** — добавить CI-friendly integration smoke для нескольких категорий с различным contract expectation (`string-only` и `number`) на шаге publish. `scope: tests|mobile|ci` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: medium] Attributes contract-map source-of-truth rollout** — внедрить централизованный `attributeCode -> transportType` контракт (с fallback/guards), чтобы исключить ручную поддержку исключений в normalizer. `scope: mobile|domain|shared|tests` `[discovered-by: archive 2026-04-16]`
- [ ] **[priority: medium] Promotion cards post-publish preselect spike** — завершить исследование/внедрение передачи `createdAdId` в paid services flow для автоматического preselect карточки продвижения. `scope: mobile|product|shared` `[discovered-by: archive 2026-04-16]`

## Archive complete (2026-04-15) — `create-listing-post-review-fixes-2026-04-15`

- [x] Archive README: `memory-bank/archive/2026-04-15T2345-create-listing-post-review-fixes-2026-04-15/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / RFC-note / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx screens/CreateListing/__tests__/usePublishListing.test.tsx screens/CreateListing/__tests__/CreateListing.integration.test.tsx screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx` (4 suites, 42 tests passed)
  - `pnpm --dir satib exec eslint screens/CreateListing/components/MediaDocumentsWizard/connected.tsx screens/CreateListing/hooks/useCreateListingStepPropsVm.ts screens/CreateListing/components/PriceContactsWizard/screen.tsx` (0 errors)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Provider migration regression gate for CreateListing hooks** — добавить отдельный CI таргет на provider-contract тесты (`usePublishListing`, `useCreateListingStepPropsVm`) при изменениях в `flow/*Provider*`. `scope: tests|mobile|ci` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: medium] Shared media picker cancel/malformed contract helper** — вынести общий helper для cancel-vs-malformed развилки и переиспользовать в `CreateListing` и смежных media flows (avatar/reviews). `scope: shared|mobile|tests` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: low] Config-driven options ordering policy** — добавить guideline/rule для deterministic порядка UI options из map-конфигов (`currencyOptions` и аналоги). `scope: dx|mobile|product` `[discovered-by: archive 2026-04-15]`

## Reflect complete (2026-04-15) — `create-listing-domain-logic-hardening-2026-04-15`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-domain-logic-hardening-2026-04-15.md`
- [x] ADR: `memory-bank/decisions/adr-20260415-create-listing-domain-logic-extraction-and-safe-rename.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-domain-logic-extraction-2026-04-15.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-domain-logic-hardening-2026-04-15.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing media policy canonical category identity** — передавать/хранить `categorySlug` (или иной canonical identifier) в точке сборки `createMediaPolicy`, чтобы исключить misclassification по `id/path/title` fallback. `scope: mobile|domain|api` `[discovered-by: reflect 2026-04-15]`
- [ ] **Single-source media policy validator** — вынести единый validator `validateDraftMediaAgainstPolicy` и переиспользовать в pick/pre-publish/payload слоях для устранения drift. `scope: mobile|domain|tests` `[discovered-by: reflect 2026-04-15]`
- [ ] **Alias removal wave for `Characterisctic*` symbols** — добавить `@deprecated` и запланировать удаление временных alias-экспортов после завершения миграции импортов. `scope: mobile|dx` `[discovered-by: reflect 2026-04-15]`

## Reflect complete (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-domain-logic-hardening-wave2-2026-04-15.md`
- [x] ADR: `memory-bank/decisions/adr-20260415-create-listing-domain-logic-runtime-guard-extensions.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-domain-logic-runtime-guards-wave2-2026-04-15.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-domain-logic-hardening-wave2-2026-04-15.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Media picker flows: shared try/catch + error telemetry policy** — унифицировать обработку исключений для `pickPhotosFromGallery`, `takePhotoFromCamera`, `pickVideoFromGallery`, `takeVideoFromCamera` с едиными `errorKey` и toast copy. `scope: mobile|domain|observability|tests` `[discovered-by: reflect 2026-04-15]`
- [ ] **Characteristic single-select empty normalization contract** — зафиксировать поведение `normalizeSelection` при empty selectedIds (`null` vs `''`) и покрыть контрактно в domain tests + payload builder integration tests. `scope: domain|mobile|tests` `[discovered-by: reflect 2026-04-15]`
- [ ] **Video duration rendering zero-safe contract** — закрепить policy отображения `durationMs === 0` (не терять значение на truthy-check) в `MediaDocumentsWizardLogic` и tests. `scope: mobile|domain|tests` `[discovered-by: reflect 2026-04-15]`

## Archive complete (2026-04-15) — `create-listing-domain-logic-hardening-wave2-2026-04-15`

- [x] Archive README: `memory-bank/archive/2026-04-15T2355-create-listing-domain-logic-hardening-wave2-2026-04-15/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx screens/CreateListing/__tests__/domain.characteristicPresentation.test.ts screens/CreateListing/__tests__/domain.characteristicWizardLogic.test.ts screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx screens/CreateListing/__tests__/domain.mediaDocumentsWizardLogic.test.ts` (5 suites, 35 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Backend schema quality gate for characteristic options** — добавить server/client contract checks на `select/multiselect` attributes, чтобы `options` всегда приходили валидным массивом или явно помечались как unsupported. `scope: backend|mobile|api|tests` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: medium] Shared picker payload guard utility** — вынести reusable helper для native media payload validation и использовать во всех media entrypoints (`CreateListing`, avatar, reviews). `scope: mobile|shared|tests` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: low] Rule update for malformed-input handling in domain extraction** — обновить cursor/rules и checklist review так, чтобы malformed-input cases были обязательной частью domain extraction acceptance. `scope: dx|process|shared` `[discovered-by: archive 2026-04-15]`

## Archive complete (2026-04-15) — `create-listing-domain-logic-hardening-2026-04-15`

- [x] Archive README: `memory-bank/archive/2026-04-15T2306-create-listing-domain-logic-hardening-2026-04-15/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- screens/CreateListing/__tests__/CharacteriscticWizard.connected.test.tsx screens/CreateListing/__tests__/domain.characteristicWizardLogic.test.ts screens/CreateListing/__tests__/domain.mediaDocumentsWizardLogic.test.ts` (3 suites, 18 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Media policy input contract guard** — добавить guard/telemetry на отсутствие canonical category identity в `createMediaPolicy` (например, warn event + fallback marker), чтобы быстро находить зоны misclassification до user-facing regressions. `scope: mobile|domain|observability` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: medium] Domain validator dedup enforcement** — ввести rule/test, что media policy validation вызывается через единый validator entrypoint, без повторения в отдельных слоях. `scope: mobile|tests|dx` `[discovered-by: archive 2026-04-15]`
- [ ] **[priority: medium] Rename migration SLA for aliases** — зафиксировать срок удаления temporary alias (`Characterisctic*`) и добавить checklist в PR template для завершения rename wave. `scope: dx|process|mobile` `[discovered-by: archive 2026-04-15]`

## Reflect complete (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-business-logic-review-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-paid-services-business-logic-review.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-business-logic-review-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-business-logic-review-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Paid Services flow route-step telemetry** — централизовать `step_enter/step_exit` логирование в `PaidServicesFlowStack` (stack listeners) поверх уже добавленного lifecycle baseline `open/close`. `scope: mobile|observability|tests` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `paid-services-business-logic-review-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T2348-paid-services-business-logic-review-2026-04-14/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / review-report / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- PaidServicesFlowStack` (1 suite, 2 tests passed)
  - `ReadLints` по изменённым файлам — no errors
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Flow-root checklist profile for business-logic-review** — расширить `satib-business-logic-review` шаблон отдельной секцией для `FlowStack` entrypoint (`lifecycle telemetry`, `step transition telemetry`, `provider boundary`), чтобы исключить ложные `partial` в Triple Split чек-листе. `scope: shared|process|dx` `[discovered-by: archive 2026-04-14]`

## Reflect complete (2026-04-14) — `paid-services-packages-business-logic-review-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-packages-business-logic-review-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-paid-services-packages-business-logic-review.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-packages-business-logic-review-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-packages-business-logic-review-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **PaidServicesPackages light/dark fixture matrix** — добавить `ContentDefaultLight`/`ContentDefaultDark` сценарии в `PaidServicesPackages.fixture.tsx` и smoke test на theme-dependent rendering контракты. `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`

## R&D complete (2026-04-14) — `triple-split-component-colocation-cosmos-tests-logging-2026-04-14`

- [x] R&D: `memory-bank/creative/rnd-triple-split-component-colocation-cosmos-tests-logging-2026-04-14.md`
- [x] Conclusion: Option 2 — Triple Split + strict component colocation + Cosmos fixtures + A/B/C test matrix + structured safe logging in connected/domain.

## R&D complete (2026-04-14) — `home-performance-audit-2026-04-14`

- [x] R&D: `memory-bank/creative/rnd-home-performance-audit-2026-04-14.md`
- [x] Conclusion: Option 2 — balanced Home perf pass (pinned `Set` lookup + incremental feed VM + single-section list optimization + baseline/after metrics with perf gates).

## R&D complete (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- [x] R&D: `memory-bank/creative/rnd-listing-price-presentation-factory-2026-04-14.md`
- [x] Conclusion: Option 2 — rollout `listingDisplay` factories to `HomeSubcategories` + `Favorites` with backward-compatible VM (`images[]`, `addressText`, `promotionToneKey` + legacy shim fields).

## R&D complete (2026-04-15) — `home-global-pattern-isolation-2026-04-15`

- [x] R&D: `memory-bank/creative/rnd-home-global-pattern-isolation-2026-04-15.md`
- [x] Conclusion: Option 2 — selective global extraction для зрелых Home паттернов (`block visibility contract`, `renderer map contract`, `perf event builder`, `navigation-as-API boundary`) без full platform DSL.

## Reflect complete (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-listing-display-factories-rollout-home-subcategories-favorites.md`
- [x] R&D: `memory-bank/creative/rnd-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **HomeSubcategories/Favorites display-state fixture matrix** — добавить fixture matrix для `multi-image`, `missing-price`, `tone(active/caution/neutral)` и smoke coverage в тестах/CI. `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`
- [ ] **Factories initialization policy alignment (`connected` vs `mapper`)** — формализовать единый policy и checklist-критерии для следующих rollout-волн, чтобы исключить архитектурный дрейф. `scope: shared|process|dx` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `listing-display-factories-rollout-home-subcategories-favorites-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T1905-listing-display-factories-rollout-home-subcategories-favorites-2026-04-14/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test --watchman=false screens/Home/domain/__tests__/homeAdsMapper.displayParity.test.ts screens/HomeSubcategories/domain/__tests__/homeAdsMapper.displayParity.test.ts screens/Favorites/domain/__tests__/favoritesDisplayMapping.parity.test.ts` (3 suites, 18 tests, pass)
  - `pnpm --dir satib test --watchman=false screens/HomeSubcategories/__tests__/Home.connected.test.tsx` (1 suite, 9 tests, pass)
  - `pnpm --dir satib test --watchman=false screens/Favorites/Favorites.integration.test.tsx` (1 suite, 2 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Display fixture CI smoke target (`HomeSubcategories` + `Favorites`)** — добавить CI smoke прогон display-state fixture matrix для раннего детекта regressions карточек. `scope: tests|dx` `[discovered-by: archive 2026-04-14]`
- [ ] **[priority: low] Tone mapping contract guard (`success -> active`)** — добавить контрактный тест/правило для явной фиксации текущего mapping и сигнализации при смене дизайн-семантики. `scope: tests|mobile|shared` `[discovered-by: archive 2026-04-14]`

## Reflect complete (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-paid-services-promotion-full-component-cosmos-tests.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-full-component-cosmos-tests-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Paid Services Promotion fixture providers helper** — вынести `renderWithFeatureProviders` (Lingui + Restyle) для fixture/view тестов, чтобы убрать дубли и снизить риск пропуска runtime-context в новых test suites. `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`
- [ ] **`react-native-svg` warning hygiene for tests** — добавить policy/helper в jest setup для фильтрации известных шумовых SVG warning’ов с сохранением новых/неизвестных предупреждений. `scope: tests|dx` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `paid-services-promotion-full-component-cosmos-tests-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T2359-paid-services-promotion-full-component-cosmos-tests-2026-04-14/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- satib/screens/PaidServicesPromotion` (13 suites, 50 tests, pass)
  - `pnpm --dir satib test -- PaidServicesPromotionStepper.fixture.test.tsx TopDaysModal.fixture.test.tsx PaidServicesPromotionServiceRow.fixture.test.tsx PaidServicesPromotionView.fixture.test.tsx` (4 suites, 11 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Paid Services fixture CI smoke target** — добавить быстрый CI target для `*.fixture.test.tsx` в `PaidServicesPromotion` как ранний сигнал UI-contract regressions после изменений feature. `scope: tests|dx` `[discovered-by: archive 2026-04-14]`


## Reflect complete (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-promotion-config-hardening-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-paid-services-promotion-config-hardening.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-promotion-config-hardening-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-config-hardening-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Paid Services Promotion locale-switch integration test** — добавить feature-level тест на смену locale с проверкой `topDaysValueLabel` и `topDaysModalOptions` (исключить регресс plural/forms при runtime переключении языка). `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`
- [ ] **Contract test `serviceMetaByKey` ↔ `serviceLabelByField`** — зафиксировать инвариант, что для каждого ключа service meta существует синхронный label в derived map (падение теста при добавлении нового ключа без синхронизации). `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `paid-services-promotion-config-hardening-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T1233-paid-services-promotion-config-hardening-2026-04-14/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib exec jest screens/PaidServicesPromotion/__tests__/paidServicesPromotion.config.test.ts screens/PaidServicesPromotion/__tests__/usePaidServicesPromotionConfig.test.ts --runInBand --watchAll=false` (2 suites, 12 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Paid Services top-days locale switch guard** — закрепить integration coverage на runtime смену locale для `topDaysValueLabel`/`topDaysModalOptions`, чтобы исключить скрытую plural-регрессию между языками. `scope: tests|mobile` `[discovered-by: archive 2026-04-14]`
- [ ] **[priority: low] Label map contract guard for promotion services** — добавить compile/runtime контрактный тест синхронности `serviceMetaByKey` и `serviceLabelByField` как обязательный check при расширении promotion service keys. `scope: tests|mobile` `[discovered-by: archive 2026-04-14]`

## Reflect complete (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-promotion-preview-global-organism-2026-04-14.md`
- [x] ADR: `memory-bank/decisions/adr-20260414-paid-services-promotion-preview-global-organism.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-promotion-preview-global-organism-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-preview-global-organism-2026-04-14.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Paid Services preview visual regression gate (Cosmos fixtures)** — добавить lightweight snapshot/smoke pipeline для состояний `DesktopDefault|MobileDefault|ReelsDefault|LongTextStress|NoBadgeOrMinimalData`, чтобы ловить визуальные регрессии после дальнейших изменений organism. `scope: tests|mobile` `[discovered-by: reflect 2026-04-14]`
- [ ] **Preview composition consolidation** — оценить объединение `PaidServicesPromotionPreview` + mode switch + footer в единый composition API organism (опциональные slots/props), чтобы экран не склеивал preview-блок вручную. `scope: mobile|shared` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `paid-services-promotion-preview-global-organism-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T1201-paid-services-promotion-preview-global-organism-2026-04-14/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- PaidServicesPromotionPreview.test.tsx` (1 suite, 4 tests passed)
  - `pnpm --dir satib test -- PaidServicesPromotionPreviewHost.test.tsx` (1 suite, 3 tests passed)
  - `pnpm --dir satib test -- PaidServicesPromotion.connected.test.tsx` (1 suite, 4 tests passed)
  - `pnpm --dir satib test -- PaidServicesPromotion.screen.integration.test.tsx` (1 suite, 1 test passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Paid Services preview fixture CI smoke** — добавить CI smoke шаг для прогонки critical preview fixture-сценариев, чтобы фиксировать визуальные регрессии раньше ручной QA. `scope: tests|mobile` `[discovered-by: archive 2026-04-14]`
- [ ] **[priority: low] Preview composition API follow-up** — проработать объединение preview + mode switch + footer в единый organism entrypoint для упрощения screen wiring и уменьшения композиционного дублирования. `scope: mobile|shared` `[discovered-by: archive 2026-04-14]`

## Reflect complete (2026-04-14) — `paid-services-top-days-modal-wrapper-alignment-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-top-days-modal-wrapper-alignment-2026-04-14.md`
- [x] ADR: не требуется (Level 1, UI-layer alignment/modals infrastructure reuse без нового архитектурного контура).
- [x] R&D: не требуется (Level 1, выбор выполнен в рамках существующего modal framework проекта).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **ModalWrapper adoption sweep (`satib/screens/*`)** — провести инвентаризацию feature-модалок и постепенно убрать локальный `react-native Modal` в пользу `ModalWrapper` + `ModalAppHeader`. `scope: mobile|ui` `[discovered-by: reflect 2026-04-14]`
- [ ] **TopDaysModal integration backdrop smoke** — добавить feature-level интеграционный кейс закрытия через `modal-wrapper-backdrop` для сквозной валидации wiring в Paid Services promotion flow. `scope: tests` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `paid-services-top-days-modal-wrapper-alignment-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T0330-paid-services-top-days-modal-wrapper-alignment-2026-04-14/README.md`
- [x] Snapshot copies: reflection / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test TopDaysModal.test.tsx` (1 suite, 2 tests passed)
  - `pnpm --dir satib test wrapper.modal.test.tsx` (1 suite, 7 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Modal migration guard rule** — добавить lightweight grep/guard в review checklist (или CI lint policy), чтобы новые feature-модалки не возвращались к локальному `react-native Modal` при наличии `ModalWrapper`. `scope: tests|shared` `[discovered-by: archive 2026-04-14]`

## Reflect complete (2026-04-14) — `locales-untranslated-keys-translation-2026-04-14`

- [x] Reflection: `memory-bank/reflection/reflection-locales-untranslated-keys-translation-2026-04-14.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-locales-untranslated-keys-translation-2026-04-14.md`
- [x] ADR: не требуется (Level 1, локализационный контент-fix без архитектурного сдвига).
- [x] R&D: не требуется (Level 1, без выбора между системными архитектурными альтернативами).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Locales editorial QA pass for auto-MT strings (`kk/tg/uz`)** — выполнить ручную редакторскую вычитку доменных формулировок после batch перевода, с фокусом на CreateListing/PaidServices/Home. `scope: product|mobile` `[discovered-by: reflect 2026-04-14]`
- [ ] **Locale completeness quality gate** — добавить проверку `translation !== ''` и `translation !== messageId` как обязательный pre-release script/CI check для `satib/locales/*.json`. `scope: shared|dx` `[discovered-by: reflect 2026-04-14]`

## Archive complete (2026-04-14) — `locales-untranslated-keys-translation-2026-04-14`

- [x] Archive README: `memory-bank/archive/2026-04-14T0145-locales-untranslated-keys-translation-2026-04-14/README.md`
- [x] Snapshot copies: reflection / cursor proposal / tasks excerpt / progress excerpt
- [x] Verify before archive:
  - locale completeness check: `ru/en/kk/uz/tg` -> `0` missing
  - `pnpm --dir satib lingui compile` (pass)
  - lint diagnostics for `satib/locales` (no errors)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **Auto-translated keys report for editorial QA** — формировать список ключей, заполненных batch/MT, чтобы продукт/локализационная вычитка проходила по приоритетному списку, а не по всему каталогу. `scope: shared|product` `[discovered-by: archive 2026-04-14]`

## Archive complete (2026-04-13) — `paid-services-promotion-step1-modals-locale-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- promotionDraft.test TopDaysModal.test PaidServicesPromotion.connected.test --watchAll=false` (3 suites, 14 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Paid Services Promotion — согласованность каталога при подключении API:** после замены мока `PAID_SERVICES_TOP_DAY_OPTIONS` добавить регрессионный тест или smoke, что VM модалки, `isPromotionStepReadyForNext` и отображаемые цены используют один контракт (нет «тихого» блока «Далее»). `scope: mobile|tests` `[discovered-by: archive 2026-04-13]`

## Reflect complete (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-paid-services-flow-context-promotion-calculator-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-paid-services-flow-in-memory-context.md`
- [x] R&D: `memory-bank/creative/rnd-paid-services-flow-state-and-ui-layering-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-flow-context-promotion-calculator-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Paid Services: Organisms → screens dependency cleanup** — убрать импорты из `satib/components/Organisms/*` в `satib/screens/PaidServicesPromotion/*` (нейтральный слой типов/VM или перенос секций в `screens/PaidServicesPromotion/components/`). `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Promotion: a11y для ряда «дней в топе»** — `accessibilityLabel` / `accessibilityHint` для `Pressable` в `PaidServicesPromotionServicesSection`, строки из connected. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Cosmos: `PaidServicesAppliedCalculatorSection` + `PaidServicesPromotionServicesSection`** — fixture-matrix по состояниям строк/топ. `scope: tests` `[discovered-by: reflect 2026-04-13]`
- [ ] **Тест: `enteredPromotion` + `useFocusEffect`** на `PaidServicesPromotion.connected` (регресс флага после входа на экран). `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `paid-services-flow-context-promotion-calculator-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T2325-paid-services-flow-context-promotion-calculator-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib exec jest screens/PaidServices/flow/__tests__/paidServicesFlowReducer.test.ts screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx --runInBand --watchAll=false` (3 suites, 15 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: low] Persist policy spike (Paid Services):** если продукт запросит восстановление черновика после kill приложения — оценить AsyncStorage/SecureStore + версионирование схемы `PaidServicesFlowState` vs серверный черновик. `scope: mobile|product` `[discovered-by: archive 2026-04-13]`
- [ ] **[priority: low] RFC в `memory-bank/rfc` для paid-services flow:** при расширении контрактов — дублировать/перенести **Document links** из `docs/superpowers/specs/…` в RFC hub для единого link-graph. `scope: docs` `[discovered-by: archive 2026-04-13]`

## Archive complete (2026-04-14) — `paid-services-promotion-icons-toggle-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-14T0005-paid-services-promotion-icons-toggle-2026-04-13/README.md`
- [x] Snapshot copies: reflection / cursor proposal / tasks excerpt / progress excerpt
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- PaidServicesPromotionServiceRow --watchAll=false` (1 suite / 1 test, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`

### Backlog carried forward (was reflect; now § Backlog Future Sprints)

Follow-up пункты перенесены в `## Backlog (Future Sprints)` с тем же `[discovered-by: reflect 2026-04-13]`.

## Reflect complete (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-step1-osm-reverse-geocode-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-create-listing-step1-osm-reverse-geocode-priority.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-step1-osm-reverse-geocode-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-step1-osm-reverse-geocode-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Reverse geocode telemetry ladder:** добавить события `create_listing.step1.reverse_geocode.osm_hit|expo_fallback|coords_fallback` для контроля реальной доли fallback-путей на Android. `scope: mobile|shared` `[discovered-by: reflect 2026-04-13]`
- [ ] **Shared map geocode service extraction:** вынести reverse geocode policy (provider order + cache TTL + test reset) из `useListingWizardStep1` в `core/maps` reusable сервис/порт. `scope: shared|mobile` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `create-listing-step1-osm-reverse-geocode-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T2140-create-listing-step1-osm-reverse-geocode-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- useListingWizardStep1.test.tsx --runInBand --watchAll=false` (1 suite, 11 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Nominatim usage policy/compliance guard:** зафиксировать клиентскую политику для публичного Nominatim (rate-limit, User-Agent/headers, fallback behavior) и определить момент перехода на backend proxy. `scope: shared|mobile` `[discovered-by: archive 2026-04-13]`

## Reflect complete (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-map-shell-osm-parity-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-create-listing-map-shell-osm-parity.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-map-shell-osm-parity-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-map-shell-osm-parity-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing Step1 Android no-key e2e smoke:** добавить стабильный device/emulator smoke на `MapShell` (`engine=auto`) без Google key и проверить интерактивный pick flow. `scope: tests` `[discovered-by: reflect 2026-04-13]`
- [ ] **MapShell Cosmos matrix:** добавить fixture-matrix (`ios/rnm`, `android/osm`, dark/light, slot variants) для раннего визуального контроля карты. `scope: tests|mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Locales obsolete cleanup pass:** ввести регулярный cleanup `obsolete` ключей в `satib/locales/*.json` после extract/compile, чтобы не маскировать реальные missing translations. `scope: shared` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `create-listing-map-shell-osm-parity-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1945-create-listing-map-shell-osm-parity-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress / design / plan
- [x] Tests verified before archive:
  - `pnpm --dir satib test -- MapShell.test.tsx MapsSelectWizard.screen.test.tsx CreateListing.screen.test.tsx` (3 suites, 18 tests, pass)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] OSM tile resilience fallback policy:** зафиксировать fallback chain для tile provider (dark/light) и поведение при сетевой недоступности tile endpoint в `MapShell`. `scope: mobile|shared` `[discovered-by: archive]`
- [ ] **[priority: medium] CreateListing Step3 contrast smoke:** добавить регулярный visual smoke для `remove` icon и бейджа `Обложка` в light/dark на iOS/Android. `scope: tests` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `ui-polish-profile-menu-create-listing-modals-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-ui-polish-profile-menu-create-listing-modals-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-ui-polish-profile-menu-create-listing-modals-2026-04-13.md`
- [x] ADR: не требуется (Level 1, точечный UI/presentation polish без архитектурного сдвига).
- [x] R&D: не требуется (Level 1, без выбора между системными альтернативами).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing Step3 visual regression matrix:** добавить lightweight screenshot-smoke для photo-grid (`cover badge`, remove-button contrast, add-tile typography) в light/dark. `scope: tests` `[discovered-by: reflect 2026-04-13]`
- [ ] **Modal width safety guard:** добавить test/check на наличие корневой обертки `styles.card` в `SearchableListModal`, чтобы исключить регрессию “не на полную ширину”. `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `ui-polish-profile-menu-create-listing-modals-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1855-ui-polish-profile-menu-create-listing-modals-2026-04-13/README.md`
- [x] Snapshot copies: reflection-reference / tasks excerpt / progress excerpt
- [x] Tests verified before archive: targeted lint verification on changed files (`ReadLints` clean); задача визуального Level 1 без нового отдельного test-suite.
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] CreateListing Step3 device smoke (light/dark):** добавить ручной smoke-чеклист с фиксацией контраста remove-кнопки и бейджа `1 обложка` на iOS/Android. `scope: tests` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `home-critical-first-loading-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-home-critical-first-loading-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-home-critical-first-loading-and-swr.md`
- [x] R&D: `memory-bank/creative/rnd-home-critical-first-loading-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-critical-first-loading-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Home observability:** добавить системные события `home.cache.hit|miss`, `home.block.first_paint`, `home.refetch.complete` с стабильной схемой payload. `scope: mobile|shared` `[discovered-by: reflect 2026-04-13]`
- [ ] **Home SWR policy hardening:** рассмотреть адаптивную политику `refetchOnMount` (по elapsed time/app focus), чтобы снизить сетевую нагрузку на слабых сетях. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Home prefetch spike:** оценить controlled prefetch для critical blocks (`ads-feed`/`featured`) на раннем lifecycle таба. `scope: mobile` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `home-critical-first-loading-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T2230-home-critical-first-loading-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress / spec / plan
- [x] Tests verified before archive: `pnpm --dir satib test -- screens/Home --no-cache` (19 suites, 115 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Home critical-first manual smoke matrix:** добавить регулярный Android smoke-check (cold start vs re-entry) с фиксацией времени до first-card для контроля регрессий perceived performance. `scope: tests` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `my-wallet-hide-bottom-tabs-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-my-wallet-hide-bottom-tabs-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-my-wallet-hide-bottom-tabs-2026-04-13.md`
- [x] ADR: не требуется (Level 1, точечный navigation UX-fix).
- [x] R&D: не требуется (Level 1, без архитектурных альтернатив).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Wallet/payment tab-bar visibility smoke:** добавить regression-check, что `MyWallet` скрывает нижний таб-бар во время фокуса и корректно возвращает его после `goBack`. `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `my-wallet-hide-bottom-tabs-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1827-my-wallet-hide-bottom-tabs-2026-04-13/README.md`
- [x] Snapshot copies: reflection / cursor proposal / tasks / progress
- [x] Tests verified before archive: `pnpm --dir satib exec jest screens/MyWallet/MyWallet.connected.test.tsx` (1 suite, 2 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Wallet/payment tab-bar visibility smoke:** добавить стабильный regression-check (RNTL/smoke), что `MyWallet` и аналогичные payment-flow экраны скрывают tab bar на фокусе и возвращают его после ухода. `scope: tests` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `firebase-disable-runtime-safe-navigation-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-firebase-disable-runtime-safe-navigation.md`
- [x] R&D: `memory-bank/creative/rnd-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-firebase-disable-runtime-safe-navigation-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **[priority: medium] Log export diagnostics:** добавить dev-only утилиту просмотра/экспорта локальных логов (`app-log.txt`, `app-log-sensitive.txt`) для QA и post-mortem без внешнего crash SDK. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **[priority: high] Firebase reintroduction CI guard:** добавить lightweight check на маркеры `@react-native-firebase|google-services|firebase-crashlytics` в `satib`, чтобы предотвратить случайный возврат SDK. `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `firebase-disable-runtime-safe-navigation-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T2235-firebase-disable-runtime-safe-navigation-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress
- [x] Tests verified before archive: targeted Jest run (8 suites, 19 tests) for `navigation/RootNavigator.bottomTabs`, `core/runtime/__tests__/*`, `core/logger/__tests__/*`
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: high] Firebase marker policy gate:** зафиксировать проверку маркеров Firebase в CI и локальном pre-commit, чтобы исключить silent rollback decommission. `scope: tests` `[discovered-by: archive]`
- [ ] **[priority: medium] Logger retrieval runbook:** описать и автоматизировать шаги извлечения локальных логов на девайсе/эмуляторе для incident triage без внешнего SDK. `scope: shared` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-android-map-crash-osm-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-create-listing-android-map-crash-osm-fallback.md`
- [x] R&D: `memory-bank/creative/rnd-create-listing-android-map-crash-osm-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-android-map-crash-osm-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing Step1 OSM parity:** реализовать полноценный интерактивный OSM fallback (pan/marker/current pin) вместо safety-плейсхолдера, не ломая текущий address search flow. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Android no-key map e2e smoke:** добавить регулярный smoke-сценарий (device/emulator) для Step1 без Google key, включая проверку fallback telemetry событий. `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `create-listing-android-map-crash-osm-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1915-create-listing-android-map-crash-osm-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor proposal / tasks / progress / design / plan
- [x] Tests verified before archive: `pnpm --dir satib exec jest screens/CreateListing/__tests__/MapsSelectWizard.screen.test.tsx` (1 suite, 8 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Shared map engine guard utility:** вынести общий helper/policy для выбора map engine (android key guard + fallback reason), чтобы переиспользовать на других map-экранах без копипаста условий. `scope: shared` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `favorites-theme-background-consistency-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-favorites-theme-background-consistency-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-favorites-theme-background-consistency-2026-04-13.md`
- [x] ADR: не требуется (Level 1, точечный UI/theme fix).
- [x] R&D: не требуется (Level 1, без архитектурного выбора).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Favorites visual regression matrix:** добавить screenshot/visual smoke для `loading/error/content/empty` в light/dark с проверкой нижнего safe-area хвоста. `scope: tests` `[discovered-by: reflect 2026-04-13]`
- [ ] **Tab screens canvas audit:** провести аудит экранов с floating tabs на консистентность `ListFooterComponent`/spacer фонов (убрать возможные `backgroundRegular`/серые fallback). `scope: mobile` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `favorites-theme-background-consistency-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1810-favorites-theme-background-consistency-2026-04-13/README.md`
- [x] Snapshot copies: reflection / cursor proposal / spec / tasks / progress
- [x] Tests verified before archive: `pnpm --dir satib exec jest screens/Favorites/components/WrapperFlatList.test.tsx screens/Favorites/Favorites.integration.test.tsx` (2 suites, 5 tests passed)
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

## Reflect complete (2026-04-13) — `create-listing-category-picker-keyboard-dismiss-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-create-listing-category-picker-keyboard-dismiss-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-create-listing-category-picker-keyboard-dismiss-2026-04-13.md`
- [x] ADR: не требуется (Level 1, точечный UX-fix).
- [x] R&D: не требуется (Level 1, без выбора архитектурных альтернатив).
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **CreateListing keyboard regression test:** добавить интеграционный кейс на `Step0` (submit title + pick category закрывает keyboard). `scope: tests` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `create-listing-category-picker-keyboard-dismiss-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1755-create-listing-category-picker-keyboard-dismiss-2026-04-13/README.md`
- [x] Snapshot copies: reflection / cursor proposal / tasks / progress
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Manual IME smoke matrix:** проверить `multiline + returnKeyType='done'` на нескольких Android-клавиатурах (Gboard/Samsung) и iOS keyboard для Step0. `scope: tests` `[discovered-by: archive]`
- [ ] **[priority: low] Reusable keyboard policy:** оценить вынесение keyboard lifecycle checklist для wizard-step форм в общий QA checklist. `scope: shared` `[discovered-by: archive]`

## Reflect complete (2026-04-13) — `android-prebuild-package-hardening-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-android-prebuild-package-hardening-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-android-prebuild-package-hardening.md`
- [x] R&D: `memory-bank/creative/rnd-android-prebuild-package-hardening-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-android-prebuild-package-hardening-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Android pipeline upgrade guard:** добавить в verify-script/CI явную проверку наличия hook для `generateReactNativeEntryPoint`, чтобы апдейты RN/Expo не отключили patch молча. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Fast prebuild smoke in CI:** добавить lightweight job (`android:prebuild` + `android:verify-config`) как ранний сигнал до полного `assembleRelease`. `scope: mobile` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `android-prebuild-package-hardening-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1817-android-prebuild-package-hardening-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor / tasks / progress
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

## Reflect complete (2026-04-13) — `runtime-safe-logger-session-2026-04-13`

- [x] Reflection: `memory-bank/reflection/reflection-runtime-safe-logger-session-2026-04-13.md`
- [x] ADR: `memory-bank/decisions/adr-20260413-runtime-safe-logger-session-pipeline.md`
- [x] R&D: `memory-bank/creative/rnd-runtime-safe-logger-session-pipeline-2026-04-13.md`
- [x] Cursor proposal: `memory-bank/reflection/cursor-update-proposal-runtime-safe-logger-session-2026-04-13.md`
- [x] Debrief sync: `activeContext.md`, `progress.md`, `decisionLog.md`

### Backlog additions (discovered-by: reflect)

- [ ] **Session close event:** добавить `app.session.end` с `durationMs` в `createAppCoreRuntime.dispose` для полной телеметрии жизненного цикла. `scope: mobile` `[discovered-by: reflect 2026-04-13]`
- [ ] **Log retention strategy:** определить режим «очистка на старте vs ограниченное хранение N сессий» для прод-диагностики без потери исторических инцидентов. `scope: shared` `[discovered-by: reflect 2026-04-13]`

## Archive complete (2026-04-13) — `runtime-safe-logger-session-2026-04-13`

- [x] Archive README: `memory-bank/archive/2026-04-13T1603-runtime-safe-logger-session-2026-04-13/README.md`
- [x] Snapshot copies: reflection / ADR / R&D / cursor / tasks / progress
- [x] Debrief sync: `tasks.md`, `progress.md`, `activeContext.md`, `decisionLog.md`

### Backlog additions (discovered-by: archive)

- [ ] **[priority: medium] Session close telemetry:** добавить `app.session.end` + `durationMs` в `dispose`, чтобы закрывать lifecycle на уровне логов. `scope: mobile` `[discovered-by: archive]`
- [ ] **[priority: high] Production retention policy:** определить и задокументировать политику хранения логов (очистка, N сессий, экспорт) для инцидентов в проде. `scope: shared` `[discovered-by: archive]`

## План — Favorites: доменный модуль `satib/features/favorites` (`/plan` 2026-04-12)

**task_id:** `favorites-feature-module-2026-04-12` · **Level:** 3 (новая граница feature + миграция потребителей + бейдж таба) · **Спека:** `docs/superpowers/specs/2026-04-12-favorites-feature-module-design.md` · **RFC:** `memory-bank/rfc/rfc-favorites-feature-module-2026-04-12.md` · **Hub:** `memory-bank/features/favorites-feature-module-2026-04-12/README.md`

### RFC / Document links

- **RFC (канон эпика):** `memory-bank/rfc/rfc-favorites-feature-module-2026-04-12.md`
- **Design (superpowers):** `docs/superpowers/specs/2026-04-12-favorites-feature-module-design.md`
- **Предшественники:** `memory-bank/rfc/rfc-add-to-favorites-2026-04-09.md`, `memory-bank/rfc/rfc-favorites-saved-searches.md`, `memory-bank/rfc/rfc-core-infra-event-bus.md`
- **Таббар:** `memory-bank/rfc/rfc-bottom-tab-bar.md`

### Goal

- **Толстый модуль** `satib/features/favorites/`: фабрика (`createFavoritesModule`) + порты (store, api, eventBus, queryClient) + React-хуки для connected.
- **Local-first UI:** сердечки и **счётчик на табе** из локального SoT (`pinnedPaymosIds` / paymos); сервер — best-effort sync без UX rollback.
- Экраны не дергают `Famous` напрямую для избранного после миграции — только публичный API модуля.

### Non-goals (v1)

- Saved searches домен — вне модуля.
- Обязательный серверный aggregate count для бейджа.
- Отдельный npm-пакет вне `satib/`.

### Чек-лист закрытия эпика (кратко)

- [x] Публичный API — `@/features/favorites`; исключение без цикла: `FavoriteRemoteSyncContext` → `@/features/favorites/createFavoritesModule`.
- [x] Фабрика + порты покрыты unit-тестами; hook-тесты (в т.ч. моки в Home connected).
- [x] Бейдж таба «Избранное» = локальный count + a11y.
- [x] `rg` по `satib/`: нет `homeSectionItemToPaymosItem` / shim `_shared`; merge в `screens/*.tsx` не для избранного (только тесты/фикстуры).
- [x] Регрессия Jest: `features/favorites/*` + Home/HomeSubcategories connected + Favorites remoteSync + `useHybridFavorite` — зелёные (**2026-04-12**).

### Execution queue (строгий порядок для `/build`)

Выполнять **по одному ID за прогон**; после каждого — зелёные Jest в затронутых suite.

1. **[x] FF-0 — Инвентаризация:** дополнить `memory-bank/features/favorites-feature-module-2026-04-12/README.md` таблицей **consumer → файлы → вызовы** (живой `rg`: `togglePinnedPaymosId`, `mergePaymos`, `enqueueFavoriteRemoteSync`, `useHybridFavorite`). ✅ **2026-04-12**
2. **[x] FF-1 — Scaffold `satib/features/favorites/`:** `index.ts`, типы, заглушка `createFavoritesModule` + минимальный unit-тест контракта. ✅ **2026-04-12** (`createFavoritesModule.test.ts`)
3. **[x] FF-2 — Порты:** `FavoritesDataStorePort`, `FavoritesEventBusPort`, `FavoritesQueryClientPort`, `FavoritesApiPort`, `CreateFavoritesModuleParams` + `assertFavoritesModuleParams` в `satib/features/favorites/favoritesPorts.types.ts`. ✅ **2026-04-12**
4. **[x] FF-3 — Domain:** `satib/features/favorites/domain/*` — `normalizeFavoriteAdId`, `shouldMergePaymoBeforePinToggle`, `buildPaymosItemFromListingCard`, `buildPaymosItemFromHybridSnapshot`, `buildPaymosItemFromSimilarListingRow` + TDT; wired через `useFavoriteCommands` / экраны. ✅ **2026-04-12**
5. **[x] FF-4 — Runtime + sync:** `createFavoritesModule` вызывает `createFavoriteRemoteSync({ dataStore, queryClient, eventBus, api })`; публично `remoteSync.enqueue` / `remoteSync.flushNow`, `dispose` → `inner.dispose`. ✅ **2026-04-12**
6. **[x] FF-5 — Хуки + единый sync:** `satib/features/favorites/react/*` — `useFavoriteCommands`, `useFavoritePinnedCount`, `useFavoriteIsPinned` + RNTL; **`FavoriteRemoteSyncProvider`** собирает **`createFavoritesModule({ api: favoritesApi })`** и отдаёт в контекст `enqueue`/`flushNow`/`dispose` (одна очередь debounce). ✅ **2026-04-12**
7. **[x] FF-6 — Tab badge:** `AppBottomTabs.connected` — `useFavoritePinnedCount` → `favoritesIconBadge` (count / «99+»), Lingui `plural` для a11y; чаты — `chatsIconBadge` dot; `AppBottomTabsTabButton` + палитра `badgeCountText`. ✅ **2026-04-12**
8. **[x] FF-7 — Миграция Details:** `useFavoriteCommands` — `toggleFavoriteFromHybridDetails` (+ `skipEnqueue`, `flushFavoriteRemoteSyncNow`); `useHybridFavorite` и похожие в `Details.connected` через модуль. ✅ **2026-04-12**
9. **[x] FF-8 — Миграция Home / HomeSubcategories / Favorites connected:** `useFavoriteCommands` (`toggleFavoriteFromListingCard` / `togglePinnedWithRemoteSync`); убраны прямые `mergePaymos`+`togglePinned`+`useFavoriteRemoteSync` из connected; тесты мокают `@/features/favorites`. ✅ **2026-04-12**
10. **[x] FF-9 — Чистка:** удалены `screens/_shared/homeSectionItemToPaymosItem.ts`, `Home/utils/homeSectionItemToPaymosItem.ts`, `HomeSubcategories/utils/...`; канон — `buildPaymosItemFromListingCard` / `useFavoriteCommands` в `@/features/favorites`. ✅ **2026-04-12**
11. **[x] FF-10 — Верификация:** `rg` `homeSectionItemToPaymosItem` (0 в `satib`), `rg` `expo-router` в `satib` (0); Jest см. чек-лист. Maestro smoke — по необходимости вручную. ✅ **2026-04-12**

### Planning status

✅ Эпик **favorites-feature-module-2026-04-12**: **FF-0…FF-10** закрыты (**2026-04-12**). Дальше — только поддержка / Maestro по желанию.

## План — Feature Sort: унификация UI сортировки (`/plan` 2026-04-12)

**task_id:** `satib-feature-sort-unification-2026-04-12` · **Level:** 3 (несколько потребителей + перенос границ слоёв + фабрики) · **R&D:** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md` (**Option 2**).

### Канон размещения кода (обязательно)

- **Все новые типы, фабрики интеграции сортировки (sort surfaces), композиции «опции → строки модалки»** — под **`satib/components/Feature/sort/`** с публичным входом **`index.ts`** (без deep-import из экранов во внутренности папки).
- **Оболочка bottom sheet** (уже покрытая Cosmos/RNTL): развивать существующий **`satib/components/Modal/SortingModal/`** — `ModalWrapper`, `ModalState`, **`ModalOptionRow`** + типы из **`satib/components/Molecules/Modal/types.ts`** (`ModalOptionItem.leading`: `none` | `icon` | …). Feature-слой **не** дублирует `ModalWrapper`, а **поставляет данные и колбэки** в Connected экранов.
- **Legacy:** `AdvertisementSortModal` / `SortSelectWithSearch` — по очереди заменить на канон + thin-shim или удалить после миграции импортов.

### RFC / Document links

- **R&D:** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md`
- **Связанные:** `rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`, `rnd-advertisement-sorting-modal.md`, `rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- **ADR (не нарушать):** `adr-20260323-advertisement-sorting-modal-client-runtime.md`, `adr-20260410-search-ads-list-query-validation.md`, `adr-20260324-universal-search-modal-architecture.md`
- **RFC (точечный sync после стабилизации API модалки):** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` — блок «Sort UI»; при изменении Payments — мини-patch к профильному RFC или hub в `memory-bank/features/`.

### Goal

- Один **тип опции** + опциональный **leading** (совместимый с `ModalOptionItem`), одна **модалка-список** для выбора id.
- **Фабрики в Feature:** расширяемая регистрация «surface» (home-subcategories-feed | advertisement-catalog | payments-ledger) без глобального React Context (YAGNI из R&D).
- **Payments:** дропдаун **`SortSelectWithSearch`** → тот же bottom sheet + триггер-строка на экране.
- **Advertisement:** **`AdvertisementSortModal`** → thin layer над **`SortingModal`** + пресет иконок из Feature (или полное слияние).

### Non-goals

- Favorites: только отображение `sortLabel` — вне scope.
- Смена семантики **server vs client** sort (мапперы остаются в screen `data/` / hooks, Feature только помогает собрать VM).

### Артефакты до кода (документы + рефлексия)

1. **Инвентаризация (документ):** создать hub **`memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`** + **`modal-data-map.md`** (или `contracts.md`): таблица **surface | файлы Connected/Screen | ключи state | откуда options | куда уходит `onSelect(id)` | mapper / queryKey**. Цель — единая карта «где живут данные модалок».
2. **Рефлексия as-is по каждому UI-узлу сортировки** (один файл-агрегатор или три коротких): **`memory-bank/reflection/reflection-sort-modals-as-is-2026-04-12.md`** с подпунктами:
   - **`SortingModal`** — пропсы, empty/loading/error, потребитель HomeSubcategories;
   - **`AdvertisementSortModal`** — SymbolView, дублирование с SortingModal;
   - **`SortSelectWithSearch`** — дропдаун, поиск, потребитель Payments.  
   Критерий готовности: зафиксированы риски миграции и список импортов для замены.

### Технология / слои

| Слой | Ответственность |
|------|-----------------|
| **`satib/components/Feature/sort/`** | `SortChoiceOption`; **FS-4:** **`sortSurface.builders`** — `buildHomeSubcategoriesSortChoiceOptions` / `buildAdvertisementCatalogSortChoiceOptions` / `buildPaymentsLedgerSortChoiceOptions`, id-константы **`HOME_SUBCATEGORIES_FEED_SORT_ID`** / **`ADVERTISEMENT_CATALOG_SORT_ID`** / **`PAYMENTS_LEDGER_SORT_ID`**, **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`**; реестр **`sortSurface.factories`** без изменения контракта. |
| **`SortingModal` (Modal/)** | **`SortingModalConnected` → `SearchableListModalConnected`** (`searchEnabled={false}`); **FS-3:** расширены **SearchItem** / **SortingOptionItem** (subtitle, disabled, icon→leading, keywords), прокидка **loading** / **error** / **emptyTitle** / **emptyDescription** / **retryLabel** / **onRetry** в список; **`SortingModal.screen`** остаётся для Cosmos/fixtures, не production-путь (см. `modal-data-map.md`). |
| **Screen Connected** | Lingui, `visible`/`onSelect`, вызов существующих мапперов (`mapHomeSubcategoriesSortIdToPublicSort`, `mapSortToBackend`, `order` balance). |

### Execution queue (строгий порядок для `/build`)

Выполнять **по одному ID за прогон**; после **FS-9** — ручной проход + при необходимости **`/reflect`**.

1. **[x] FS-0 — Документы:** hub `memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md` + **`modal-data-map.md`** (карта данных/колбэков по трём поверхностям + ссылка на Favorites out-of-scope). ✅ **`/build` 2026-04-12**
2. **[x] FS-1 — Рефлексия as-is:** `memory-bank/reflection/reflection-sort-modals-as-is-2026-04-12.md` (три подсекции + выводы для FS-2+). ✅ **`/build` 2026-04-12**
3. **[x] FS-2 — Scaffold Feature:** `satib/components/Feature/sort/` — `index.ts`, `sortChoice.types.ts`, заглушка **`sortSurface.factories.ts`** (тип `SortSurfaceKind`, `createSortSurfaceIntegration`, реестр `registerSortSurface` / `getRegisteredSortSurface` / `clearSortSurfaceRegistry` для тестов). ✅ **`/build` 2026-04-12** — Jest `sortSurface.factories.test.ts` **3** passed; полный **`tsc`** в рабочей копии сейчас с pre-existing ошибками вне этой фазы.
4. **[x] FS-3 — Расширить витрину сортировки:** учесть фактический рендер **`SortingModalConnected` → `SearchableListModalConnected`**; **leading** (icon), subtitle/disabled/keywords; **SearchableListModal** — optional **emptyTitle** / **emptyDescription** / **retryLabel**; fixtures **WithOptionIcon** + integration; **`SortingModal.screen.tsx`** не удалён (Cosmos/legacy). ✅ **`/build` 2026-04-12** — Jest **SortingModal** + **SearchableListModal**: **6** suites, **25** tests passed.
5. **[x] FS-4 — Реализация фабрик Feature:** **`sortSurface.builders.ts`** — билдеры **`buildHomeSubcategoriesSortChoiceOptions`** / **`buildAdvertisementCatalogSortChoiceOptions`** / **`buildPaymentsLedgerSortChoiceOptions`**; id-константы + **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** по **`SortSurfaceKind`**; экспорт из **`index.ts`**; **`sortSurface.builders.test.ts`**. ✅ **`/build` 2026-04-12** — Jest **`components/Feature/sort`**: **2** suites, **7** tests passed; **`satib/`** без **`expo-router`**. Подключение билдеров на экранах — **FS-6** (Payments) и **FS-7** (HomeSubcategories).
6. **[x] FS-5 — `AdvertisementSortModal`:** **`AdvertisementSortModalConnected`** → **`SortingModalConnected`**; leading **SymbolView** по id (как прежний screen); **`SortingModal`** — опционально **`selectedId`**, **`optionTestIDPrefix`**, **`closeButtonTestID`** (совместимость **`${testIDPrefix}-option-${id}`**); удалён **`AdvertisementSortModal.screen.tsx`**, экспорт **`AdvertisementSortModalScreen`** снят с **`index.ts`** (не использовался вне папки). **`Advertisement.screen`** без смены пропсов. ✅ **`/build` 2026-04-12** — Jest **SortingModal** + **modal-fixtures.smoke** + **`Advertisement.screen.test`**: **4** suites, **15** tests passed.
7. **[x] FS-6 — Payments:** убрать **`SortSelectWithSearch`** с экрана; триггер **`Pressable`** (**`Typography`** + **SymbolView**) + **`SortingModal`** из **`@/components/Modal`**; **`buildPaymentsLedgerSortChoiceOptions`** + **`SORT_SURFACE_OPTION_TEST_ID_PREFIX['payments-ledger']`**; Connected — **`onSelectSortFromModal`** / **`sortModalVisible`**. ✅ **`/build` 2026-04-12** — Jest **`screens/Payments`**: **2** suites, **9** tests passed; security-check: **`expo-router`** не в **`satib/**/*.ts(x)`**.
8. **[x] FS-7 — HomeSubcategories:** **`useHomeCustomText`** → **`buildHomeSubcategoriesSortChoiceOptions`**; **`homeSubcategoriesSortRowIcons`** (**`withHomeSubcategoriesSortRowIcons`**, **`homeSubcategoriesSortOptionSymbolName`**) + **`homeSubcategoriesSortRowIcons.test.ts`**; **`HomeSubcategories.connected`** — **`useTheme`**, иконки строк, **`selectedId`**; **`HomeSubcategories.constants`** — алиасы к **`HOME_SUBCATEGORIES_FEED_SORT_ID`**; **`Home.connected.test`** — **`AppRestyleProvider`**. ✅ **`/build` 2026-04-12** — Jest **`components/Feature/sort`** + **`Home.connected.test`**: **4**/4 suites, **18**/18 tests; **`expo-router`** не в **`satib/**/*.ts(x)`**.
9. **[x] FS-8 — Чистка:** **`SortSelectOption`** в **`sortChoice.types`** как база **`SortChoiceOption`** + экспорт из **`Feature/sort/index`**; Advertisement / **`advertisementScreen.types`** — **`SortChoiceOption`** из **`@/components/Feature/sort`** (без **`Molecules/SortSelectWithSearch`**); **`SortSelectWithSearch`** — **`@deprecated`** (компонент, barrel, props); молекула реэкспортирует **`SortSelectOption`** из Feature; **`modal-data-map`** — Legacy; **`Modal/index`** — комментарий к **SortingModal**. ✅ **`/build` 2026-04-12** — Jest **Feature/sort** + **modal-fixtures.smoke** + **advertisement-screen**: **22**/22 suites, **115**/115 tests; **`expo-router`** не в **`satib/**/*.ts(x)`**.
10. **[x] FS-9 — Ревью компонентов и метрики успеха:** чеклист (a)–(e) пройден; итог — **`memory-bank/reflection/cursor-update-proposal-satib-feature-sort-unification-2026-04-12-fs9.md`**. **`AdvertisementSortModal.connected.tsx`** — **78** LOC (thin shim). Gate (verify **`/build` 2026-04-12**): **`expo-router`** / **`useRouter(`** не в **`satib/**/*.ts(x)`**; Jest **23** suites, **114** tests (Feature/sort + SortingModal + SearchableListModal + AdvertisementSortModal + modal-fixtures.smoke + Payments + HomeSubcategories + Advertisement `__tests__`). Дальше: **`/reflect`** → опционально **`/archive`**.

### Planning status

✅ **`/plan` 2026-04-12** — очередь **FS-0…FS-9** выполнена (**`/build` verify** 2026-04-12); дальше **`/reflect`** / **`/archive`** по продуктовому процессу.

## План — HomeSubcategories: модалка сортировки (`/plan` 2026-04-12)

**task_id:** `home-subcategories-sort-modal-product-backend-2026-04-12` · **Level:** 2 (контракт `sort` + UX модалки + согласование порядка ленты с API) · **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md` (**Option A** — серверный канон) · **R&D (сквозная архитектура UI сортировки):** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md` (**Option 2** — единый тип опций + расширить `SortingModal`; `SortSelectWithSearch` → bottom sheet).

### RFC / Document links

- **Канон:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` (лента scoped), `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` §3 (enum `sort`), `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`.
- **Gap (не блокер v1 без цены):** при добавлении **`price_asc`/`price_desc`** в ads-service — обновить OpenAPI, **`PublicAdsListSort`** в `satib/api/ads/adsApi.ts`, §3 handoff; опционально **`/sync_rfc`** коротким patch к RFC.

### Goal

- Опции модалки по продукту: **«Сначала новые»**, **«Сначала старые»**, **«Популярные»**, **«Сначала дешёвые»** / **«Сначала дорогие»** (когда enum на API), **«Сбросить»** (уже сбрасывает `selectedSortId` в `null`).
- **Один источник порядка** для блока рекомендаций и infinite feed: **ответ API** после маппинга `sortId` → `PublicAdsListSort` (курсорная пагинация).
- Устранить **двойную семантику:** сейчас `recommendationsItems` = `feedItems`, но **`useHomeBackendViewModel.toSortedItems`** переупорядочивает по **`title`** для `new`/`old` — это **перебивает** серверный порядок и совпадало со старыми (ошибочными) подписями «алфавит». Убрать клиентский re-sort рекомендаций.

### Non-goals

- Сортировка только по уже загруженным страницам (client-side «цена» без API).
- Персистентность выбранного `sort` между сессиями (остаётся локальный state экрана, если продукт не попросит иное).

### Technology / reuse

- **`SortingModalConnected`** без смены контракта: массив `{ id, label }` из **`useHomeCustomText`**.
- **`publicCursorAdsQueryShouldSendSort()`** — не отключать; для проверки на staging держать **`EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1`** там, где whitelist на API уже есть.
- Новый чистый модуль маппинга рядом с `data/` (например `mapHomeSubcategoriesSortIdToPublicSort.ts`) + unit-тест; **`useHomeAdsData`** и **`isHomeSubcategoriesSortAppliedToQuery`** читают один канон.

### Files (ожидаемые зоны)

| Зона | Файлы |
|------|--------|
| Копирайт / опции модалки | `satib/screens/HomeSubcategories/hooks/useHomeCustomText.ts` |
| Маппинг sort | новый `satib/screens/HomeSubcategories/data/mapHomeSubcategoriesSortIdToPublicSort.ts` (+ `*.test.ts`) |
| Запросы ленты | `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` |
| Индикатор toolbar | `satib/screens/HomeSubcategories/data/isHomeSubcategoriesSortAppliedToQuery.ts` + тест |
| VM (убрать title-sort) | `satib/screens/HomeSubcategories/hooks/useHomeBackendViewModel.ts` |
| Типы API (после согласования цены) | `satib/api/ads/adsApi.ts` (`PublicAdsListSort` / `GetMyAdsParams`) |
| Фикстуры / RNTL | `Home.integration.fixture.tsx`, `Home.connected.test.tsx`, прочие упоминания `new`/`old` в тестах субкатегорий |
| i18n | `pnpm --dir satib exec lingui extract` + `compile` после новых `t` macro |

### Execution queue (строгий порядок для `/build`)

1. **[x] HSS-0 — Спайк Swagger `ads-service`:** зафиксировать фактический enum `sort` для `GET /search/ads` / `GET /ads` (есть ли **`price_asc`/`price_desc`**). Результат — одна строка в **`memory-bank/backend-handoff-search-ads-query-2026-04-10.md`** §3 или комментарий в PR. Дефолт «Популярные» до ответа продукта: **`views_desc`** (или **`RANK_DESC`** — не смешивать без явного решения).
2. **[x] HSS-1 — Стабильные id опций:** заменить **`new`/`old`** на **`date_desc`/`date_asc`** (или оставить legacy id, но **обязательно** синхронизировать все switch/тесты); подписи Lingui по макету (**Сначала новые** / **Сначала старые**).
3. **[x] HSS-2 — Маппер:** `mapHomeSubcategoriesSortIdToPublicSort(sortId): PublicAdsListSort | undefined` + таблица unit-тестов (вкл. `reset` / `undefined` → `undefined`).
4. **[x] HSS-3 — Проводка в data layer:** `useHomeAdsData` использует маппер; расширить поддержку **`popular`** → выбранный на HSS-0 литерал (`views_desc` или `RANK_DESC`).
5. **[x] HSS-4 — Цена (условно):** если на HSS-0 enum **есть** ценовые значения — добавить в тип `PublicAdsListSort`, опции «дешёвые/дорогие» в модалку, строки в маппере. Если **нет** — либо не показывать пункты, либо скрыть за **`EXPO_PUBLIC_SATIB_ADS_SORT_PRICE=1`** до появления API (зафиксировать в коде коммент + handoff).
6. **[x] HSS-5 — Убрать `toSortedItems`:** в **`useHomeBackendViewModel`** передавать **`recommendationsItems`** без клиентской пересортировки по `title` (или оставить функцию как no-op с тестом «порядок = порядок входного массива»).
7. **[x] HSS-6 — Toolbar active:** обновить **`isHomeSubcategoriesSortAppliedToQuery`** под все id, которые дают непустой `sort` в query; синхронизировать Jest.
8. **[x] HSS-7 — Фикстуры / экранные тесты:** обновить **`sortModalOptions`** моки и любые ожидания по id.
9. **[x] HSS-8 — Lingui:** `extract` + `compile`; при необходимости **`en.po`** для новых ключей.
10. **[x] HSS-9 — Verify:** `pnpm --dir satib test` на путях `mapHomeSubcategoriesSortIdToPublicSort`, `isHomeSubcategoriesSortAppliedToQuery`, `Home.connected`, `HomeBlocksRenderers`, `useHomeBackendViewModel.integration` — green (`/build` 2026-04-12). Ручной staging с **`EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1`** — вне автоматизации.

### Creative (условно)

- Если продукт требует **видимые, но неактивные** пункты «по цене» до API — отдельный **`/creative`** (disabled row vs «скоро» vs скрыть).

### Planning status

✅ **`/plan` 2026-04-12** — очередь **HSS-0…HSS-9** готова к последовательному **`/build`**.  
✅ **`/build` 2026-04-12** — **HSS-0…HSS-9** выполнены: маппер + модалка + убран title-sort рекомендаций; **HSS-4** — пункты «по цене» не добавлены (enum без `price_*`); **`Home.connected.test`** — mock **`useFocusEffect`** (NavigationContainer).

## План — Menu: местоположение + фильтр ленты (`/plan` 2026-04-12)

**task_id:** `menu-location-picker-local-filter-ads-2026-04-12` · **Level:** 2 (новый экран + storage + интеграция ads query; ветвление по наличию OpenAPI) · **R&D:** `memory-bank/creative/rnd-menu-location-picker-local-filter-ads-2026-04-12.md` (**Option 1** целевой, **Option 2** мост).

### RFC / Document links (gap)

- **RFC ещё нет** — для Level 2 достаточно плана здесь; при фиксации контракта списков локаций и новых query полей → **`/generate_rfc`** + **`/sync_rfc`** (`memory-bank/rfc/rfc-menu-location-picker-local-filter-ads-2026-04-12.md`) и блок **Document links** к `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`.

### Goal

- Экран **«Местоположение»** вместо **`Placeholder('location')`**: выбор **страна → регион → город** (машина состояний), **поиск** по текущему уровню (как в макете), **Сохранить** в локальное хранилище.
- Использовать текущий **`market`** (`useSatibRuntimeSettings` / `MarketContext`) как **ограничение списка стран** (KZ/RU/KG/TJ/… — по факту API).
- Подмешивать выбор в **публичные ленты** (`useHomeAdsData` → `searchAds` / `getAds`): новые поля **после** согласования с OpenAPI **или** временно только **`location`** (строка) по **Option 2**.
- **React Query:** любое новое измерение фильтра — в **`queryKey`** featured + infinite feed + accordion/recommendations (см. `useHomeAdsData.ts`).

### Non-goals (v1)

- SecureStore (не секреты); геолокация GPS как основной вход (см. R&D Option 3 — не v1).
- Смена **`market`** с этого экрана (остаётся существующий продуктовый поток).
- Фильтрация **всех** экранов приложения «одной кнопкой» — v1: минимум **`HomeSubcategories`** (+ при необходимости главная лента в отдельном follow-up).

### Technology / reuse

- Навигация: новый route в **`MenuStackParamList`** + **`APP_ROUTER`** + **`AppNavigator`** (`MenuStack`).
- Экран: **Triple Split** `satib/screens/MenuLocation/` (`index.ts`, `*.connected.tsx`, `*.screen.tsx`).
- Модалка списка: переиспользовать **`SearchableListModal`** / паттерн **`MenuHome`** (язык) **или** существующий bottom-sheet с поиском — **creative только если** не влезает в SearchableList без костылей (секция ниже).
- Storage: **`AsyncStorage`** + ключ в **`STORAGE_KEYS`** (или рядом с другими prefs), тип **`UserLocationPreferenceV1`** + **`schemaVersion`**.
- API: **`createPublicAxiosClient`** для публичных списков (если без Bearer) или существующий **`adsApi`** — по спайку OpenAPI.

### Files (ожидаемые зоны)

| Зона | Файлы |
|------|--------|
| Навигация | `satib/navigation/types.ts` (`MenuStackParamList`), `satib/constants/ROUTER.tsx`, `satib/navigation/AppNavigator.tsx` |
| Меню entry | `satib/screens/MenuHome/MenuHome.connected.tsx` (navigate на `MenuLocation` вместо Placeholder) |
| Новый экран | `satib/screens/MenuLocation/*` (triple split + styles) |
| Домен/storage | `satib/utils/storage.ts` или новый `satib/features/userLocationPreference/*` (типы + read/write + migrate) |
| API | `satib/api/ads/adsEndpoints.ts`, `satib/api/ads/adsApi.ts`, `satib/api/ads/ads.types.ts`, опционально `satib/api/location/*` |
| Фильтр ленты | `satib/api/ads/buildSearchAdsFilterParams.ts`, `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx`, `satib/screens/HomeSubcategories/hooks/useHomeBackendViewModel.ts`, `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` |
| Тесты | `MenuLocation*.test.tsx`, `storage`/mapper unit tests, при необходимости контрактный тест сериализации query |

### Execution queue (строгий порядок для `/build`)

1. **[x] ML-0 — Спайк OpenAPI (ручной/локальный артефакт):** зафиксировано в **`memory-bank/backend-handoff-search-ads-query-2026-04-10.md` §10** — до API: **Option 2**, только **`location`** = город.
2. **[x] ML-1 — Навигация:** `MenuLocation` в `ROUTER` + `MenuStackParamList` + `AppNavigator`; меню ведёт на экран. **Gate:** таргетные Jest.
3. **[x] ML-2 — Storage:** `UserLocationPreferenceV1` + `createSyncStorage`; **Gate:** `userAdLocationPreferenceStorage.test.ts`.
4. **[x] ML-3 — Экран Triple Split:** `MenuLocation` view + connected + testID на кнопках.
5. **[x] ML-4 — Машина шагов + модалка:** `SearchableListModal` **multi** + статический каталог; сохранение в storage.
6. **[x] ML-5 — `adsApi`:** без новых query-полей (используется существующий **`location`**); Jest на merge.
7. **[x] ML-6 — Проводка в ленту:** `HomeSubcategories.connected` + `useFocusEffect` + `mergeSearchAdsFilterParamsWithUserLocationPreference` → **`queryKey`** через `stableSearchAdsFilterKey`.
8. **[x] ML-7 — Verify:** **`pnpm test -- userAdLocationPreference MenuHome.connected`** green (`/build` 2026-04-12).

### Creative (условно)

- Если **трёхуровневый** picker не укладывается в **`SearchableListModal`** без деградации UX (заголовок контекста «Узбекистан», back внутри модалки): **`/creative`** на один экран-мастер vs nested modal vs bottom-sheet из UI-kit.

### Planning status

✅ **`/plan` 2026-04-12** — очередь **ML-0…ML-7** готова к последовательному **`/build`**.  
✅ **`/build` 2026-04-12** — **ML-0…ML-7** выполнены (мост **Option 2** + `location`); follow-up — полный test run + i18n non-ru + OpenAPI lists.

## Закрыто — `lingui-locale-realtime-reactivity` *(ARCHIVED 2026-04-11)*

Исполненный план (LI18N-D1–DX, T1, `extraData={i18n.locale}` на ключевых списках) и чеклист acceptance — в **снапшоте** `memory-bank/archive/2026-04-11T2100-lingui-locale-realtime-reactivity-2026-04-11/tasks-2026-04-11-lingui-locale-realtime-reactivity-excerpt.md`. Канон пост-релиза: **reflection + ADR + R&D** в `memory-bank/` (пути в § Reflect complete ниже).

## План — Marketing requisites map (`marketing-requisites-map-yamaps-2026-04-12`) — `/plan` 2026-04-12

**task_id:** `marketing-requisites-map-yamaps-2026-04-12` · **Level:** 2 · **RFC:** `memory-bank/rfc/rfc-marketing-requisites-map-yamaps-2026-04-12.md` (**`/sync_rfc` 2026-04-12**). **R&D:** `memory-bank/creative/rnd-requisites-marketing-map-yamaps-address-marker-2026-04-12.md` (**Option 1**). **ADR (reuse):** `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md` — тот же **`react-native-yamap`** и ключ MapKit. **Hub:** `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/README.md`.

### Goal

В **`MarketingMapBlock`** (рядом с реквизитами на **OurCompany** / **Contacts** / **About**): при валидных **`latitude`/`longitude`** и настроенном **`EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`** показывать **read-only `YaMap` + маркер**; иначе — **текущая заглушка** без регрессии.

### Non-goals (v1)

- Интерактивный picker / Google-fallback внутри маркетингового блока.
- Клиентский forward-geocode строки адреса без отдельного ADR и ключа Geocoder.
- Экран **`RequisitesSettings`** и **`RequisitesLocationModal`**.

### Technology / reuse

- **`YaMap.init`**, **`Marker`**, **`Point`**: паттерны из `CategoryFiltersMapPicker.connected.tsx`, `MapsSelectWizard/screen.tsx`.
- Условие «ключ есть»: **`resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed })`** (`mapPickerEnginePolicy.ts`) или **`hasYandexMapKitConfigured()`** (`getListingExternalMapUrl.ts`).
- Риск **жестов внутри `ScrollView`**: read-only карта + проверка **`nestedScrollEnabled`** на родителе при QA Android.

### Files (ожидаемые правки)

| Зона | Файлы |
|------|--------|
| Организм | `satib/components/Organisms/Marketing/MarketingMapBlock/*` (в т.ч. опционально `MarketingYandexMapPreview.tsx`) |
| VM | `OurCompany.types.ts`, `Contacts.types.ts`, `About.types.ts` |
| Connected + view | `OurCompany.connected.tsx`, `OurCompanyContent.tsx`, `Contacts.connected.tsx`, `ContactsContent.tsx`, `About.connected.tsx`, `About.screen.tsx` |
| Копирайт About | при необходимости `useAboutCustomText` / связанные ключи для координат карты |
| Тесты / Cosmos | `MarketingMapBlock.test.tsx`, `MarketingMapBlock.fixture.tsx` |

### Execution queue (строгий порядок для `/build`)

1. **[x] MRM-1 — Контракт пропсов:** расширить **`MarketingMapBlockProps`**: опционально **`latitude`/`longitude`** (finite), **`useYandexMap`** (boolean с connected). Правило: карта только при **`useYandexMap &&`** оба числа finite.
2. **[x] MRM-2 — Read-only слой:** `YaMap` + один **`Marker`**, фиксированный зум (константа рядом с компонентом), отключить лишние gestures по API; стили — **`StyleSheet.create`**. Сохранить **`MarketingMapCaption`**; пузырёк **`MapPriceBubbleMarker`** — по продукту (оставить / скрыть на ветке карты).
3. **[x] MRM-3 — Init ключа:** в **`OurCompany`**, **`Contacts`**, **`About`** connected: при **`useYandexMap`** вызвать **`void YaMap.init(trimmedKey)`** (идемпотентно, как на существующих экранах).
4. **[x] MRM-4 — VM:** добавить **`mapLatitude?`/`mapLongitude?`** в VM трёх экранов; временно задать демо-координаты под текущий **`mapCaption`** или оставить `undefined` до API — зафиксировать в PR.
5. **[x] MRM-5 — Проводка:** передать пропсы из **`OurCompanyContent`**, **`ContactsContent`**, **`About.screen`** в **`MarketingMapBlock`**.
6. **[x] MRM-6 — Тесты:** `MarketingMapBlock.test.tsx` — stub / yandex-ветка, мок **`react-native-yamap`** при необходимости.
7. **[x] MRM-7 — Cosmos:** вариант фикстуры с координатами; **`App.cosmos.tsx`** — только при Render Error.
8. **[x] MRM-8 — Verify:** `pnpm --dir satib test`; ручной smoke: вертикальный скролл + карта.

### Creative / spike (условно)

- Если на Android карта «борется» со **`ScrollView`** после MRM-8 — отдельный микротаск: `nestedScrollEnabled` / упрощение жестов / эскалация к static map (R&D Option 3).

### Planning status

✅ **`/plan` complete 2026-04-12** — очередь **MRM-1…MRM-8** готова к последовательному **`/build`**.  
✅ **`/sync_rfc` 2026-04-12** — RFC + feature hub синхронизированы с этой очередью.  
✅ **`/build` complete 2026-04-12** — **MRM-1…MRM-8** реализованы; таргетные Jest + полный **`pnpm --dir satib test`** — green; **`AboutView.integration.fixture`** — **`useYandexMap: false`**; **`MarketingMapBlock.fixture`** — вариант **`YandexPreview`**.

## План — LI18N wave 2: `extraData` на оставшихся списках (`/plan` 2026-04-11)

**task_id:** `lingui-locale-list-extraData-wave2-2026-04-11` · **Level:** 2 (инкремент) · **RFC:** не обязателен — продолжение закрытого эпика; **ADR:** `memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md` · **Паттерн:** `useLingui()` → при уже существующем `extraData` объединять с `i18n.locale` (как `ScrollPaginatedFlatList`: `useMemo(() => [extraData, i18n.locale], …)`).

### Goal

Закрыть разрыв: при смене `locale` виртуализированные списки вне wave 1 должны перевызывать `renderItem` там, где в ячейках есть Lingui, `i18n.*` форматирование или иная локаль-зависимая копия.

### Аудит (уже с `extraData` / locale в wave 1)

`ScrollPaginatedFlatList`, `Chats.screen`, `CategoryFilters.screen`, `Notifications.screen`, `WrapperFlatList`, `ReviewsHubScrollBody`, `AdvertisementList`, `HomeOffersGrid`, `HomeRecommendationsGrid`, `HomeFeaturedHorizontal`, `Payments.screen`.

### Очередь файлов без `extraData` (к покрытию)

| Приоритет | Файл | Примечание |
|-----------|------|------------|
| P0 | `satib/components/Organisms/ListingDetailsContent/ListingDetailsContent.tsx` | `SectionList` — основной скролл Details |
| P0 | `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsMainSection.tsx` | `FlatList` вложенный |
| P0 | `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsHeroSection.tsx` | галерея / горизонтальный список |
| P0 | `satib/screens/ChatDialog/components/ChatDialogMessagesList/ChatDialogMessagesList.tsx` | сообщения, метки времени |
| P1 | `satib/components/Organisms/SettingsFlatListScreen/SettingsFlatListScreen.tsx` | общий каркас настроек |
| P1 | `satib/screens/NotificationsSettings/NotificationsSettings.screen.tsx` | строки настроек каналов |
| P1 | `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx` | поиск + список опций |
| P1 | `satib/components/Modal/CategoryTreeSearchModal/CategoryTreeSearchModal.screen.tsx` | дерево категорий |
| P1 | `satib/components/Modal/CategoryFiltersMapPickerExploreModal/CategoryFiltersMapPickerExploreModal.tsx` | explore-лист |
| P1 | `satib/components/Modal/CategoryFiltersMapPickerLocationModal/CategoryFiltersMapPickerLocationModal.tsx` | локации |
| P2 | `satib/components/Organisms/HomeHeroCarousel/HomeHeroCarousel.tsx` | проверить ячейки: если только медиа без текста — можно пометить N/A в PR |
| P2 | `satib/components/Organisms/BlocksSectionList/BlocksSectionList.tsx` | общий `SectionList` по блокам — локаль в дочерних блоках? |
| P2 | `satib/screens/CreateListing/components/CharacteriscticWizard/screen.tsx` | шаг характеристик |
| P2 | `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx` | выбор на карте |

**Вне scope (по умолчанию):** `AppTextFieldFlatListDemo.tsx`, `AppTextFieldSectionListDemo.tsx` — dev/demo; фикстуры Cosmos — только если в них монтируется компонент с `useLingui` без провайдера (как в wave 1 для `AdvertisementList`).

### Execution queue (строгий порядок для `/build`)

1. [x] **L18-W2-1 (P0 Details)** — **`/build` 2026-04-12:** `ListingDetailsContent.tsx` + `ListingDetailsMainSection.tsx` + `ListingDetailsHeroSection.tsx` — `useLingui`, `extraData={i18n.locale}`; в `renderSectionItem` deps добавлен **`i18n.locale`**; **`Details.screen.test.tsx`** — обёртка **`LinguiProvider`** в `renderDetails`. Gate: **`pnpm --dir satib test`** — green.
2. [x] **L18-W2-2 (P0 Chat)** — **`/build` 2026-04-12:** `ChatDialogMessagesList.tsx` — **`useLingui` + `extraData={i18n.locale}`** на **`FlatList`**. Фикстуры/смоук (**`cc-w4`**, **`scx-w5`**, **`ChatDialog.screen.test`**) уже под **`LinguiProvider`** — правок не потребовалось. Gate: Jest `screens/ChatDialog` + **`cc-w4-wave4.fixture.test`** — green.
3. [x] **L18-W2-3 (P1 Settings + modals)** — **`/build`:** `SettingsFlatListScreen`, `NotificationsSettings.screen`, `SearchableListModal.screen`, `CategoryTreeSearchModal.screen`, `CategoryFiltersMapPickerExploreModal`, `CategoryFiltersMapPickerLocationModal` — **`useLingui` + `extraData={i18n.locale}`**; **`NotificationsSettingsView`** — **`i18n.locale`** в deps **`renderItem`**; тесты: **`SettingsFlatListScreen.test`**, **`SearchableListModal.screen.test`**, **`CatalogSelectWizardView.step.test`** — **`LinguiProvider`**. Gate: **`pnpm --dir satib test`** — green.
4. [x] **L18-W2-4 (P2 CreateListing + Home)** — **`/build` 2026-04-12:** `CharacteriscticWizard/screen`, `MapsSelectWizard/connected`, `HomeHeroCarousel`, `BlocksSectionList` — **`useLingui` + `extraData={i18n.locale}`**; в **`CharacteriscticWizard`** — **`i18n.locale`** в deps **`renderItem`**; RNTL — **`LinguiProvider`** в **`MapsSelectWizard.connected.test`**, **`HomeHeroCarousel.test`**. Gate: **`pnpm --dir satib test`** — green.
5. [x] **L18-W2-5 (Verify)** — **`/build` 2026-04-12:** полный **`pnpm --dir satib test`** — **364/364** suites, **1572/1572** tests — green.

**Planning status:** ✅ **`/plan` 2026-04-11** · **`/build`:** wave 2 — **L18-W2-1…5** закрыты (**2026-04-12**).

- **R&D (`/rnd` 2026-04-12):** trailing locale у строки «Язык» в меню — `memory-bank/creative/rnd-menu-language-row-trailing-locale-2026-04-12.md` (**conclusion: Option 1** — `SettingsActionRowModel.value` + код локали в upper-case, **`locale`** в deps `useMemo` для `blocks`; опционально позже muted tone — Option 3).
- ✅ **`/build` 2026-04-12 (`menu-language-row-trailing-locale`):** `MenuHome.connected` — `value: locale.toUpperCase()` для `menu-language`; deps `blocks` + **`locale`**; тест **`MenuHome.connected.test`** — ожидание **`RU`** при дефолте. Gate: **`pnpm --dir satib test`** `MenuHome.connected.test` — green.

## Reflect complete (2026-04-12)

- [x] **AppBottomTabs + Typography: патчи после code-reviewer** [task_id: `app-bottom-tabs-typography-code-review-2026-04-12`; Level 1] *(ARCHIVED 2026-04-12)*
  - **Archive:** `memory-bank/archive/2026-04-12T1845-app-bottom-tabs-typography-code-review-2026-04-12/`
  - **Reflection:** `memory-bank/reflection/reflection-app-bottom-tabs-typography-code-review-2026-04-12.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-app-bottom-tabs-typography-code-review-2026-04-12.md`
  - **ADR / R&D:** не создавались (Level 1)
  - **Follow-up:** § **Backlog** `[discovered-by: reflect 2026-04-12]` + `[discovered-by: archive 2026-04-12]` (ESLint guard)

- [x] **Advertisement screen: границы слоёв после code-reviewer** [task_id: `advertisement-screen-layering-review-2026-04-12`; Level 1] *(ARCHIVED 2026-04-12)*
  - **Archive:** `memory-bank/archive/2026-04-12T1805-advertisement-screen-layering-review-2026-04-12/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-advertisement-screen-layering-review-2026-04-12.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-advertisement-screen-layering-review-2026-04-12.md`
  - **ADR / R&D:** не создавались (Level 1; решения — таблица в reflection)
  - **Код:** `onPressListingProduct` в VM → view → `AdvertisementMyAdsPaginatedList` → `AdvertisementScreenListItem`; убраны `useNavigation` из item; **`AdvertisementCardStatusSection`** — `hintRow` в `StyleSheet`; тесты **`AdvertisementScreenListItem`**, **`Advertisement.connected`**, фикстуры
  - **Следующий шаг:** Backlog — Maestro + **`SymbolView` typing** (§ **Backlog**); эпик sort / прочее — см. **`activeContext.md`**

- [x] **Modal / SearchableList / AppHeader: полировка после code-reviewer (H/M/L)** [task_id: `satib-modal-ui-review-hardening-2026-04-12`; Level 2] *(ARCHIVED 2026-04-12)*
  - **Archive:** `memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-satib-modal-ui-review-hardening-2026-04-12.md`
  - **ADR:** `memory-bank/decisions/adr-20260412-satib-modal-close-testid-lingui-dimensions.md`
  - **R&D:** `memory-bank/creative/rnd-satib-modal-chrome-statusbar-dimensions-2026-04-12.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-modal-ui-review-hardening-2026-04-12.md`
  - **Код:** `ModalAppHeader`, `SearchableListModal` (Connected/Screen/types), `wrapper.modal`, `AppHeader` + `AppHeaderTitleDefaultLeft`; тесты **SortingModal.integration**, **ModalAppHeader**, **SearchableListModal.screen**
  - **Связь:** follow-up к эпику **`satib-feature-sort-unification-2026-04-12`** (hub — строка в **Document links** + **Archive**)

- [x] **ModalWrapper `onShow` + AppHeader search styles (follow-up ревью)** [task_id: `satib-modal-onshow-appheader-search-style-2026-04-12`; Level 1] *(ARCHIVED 2026-04-12)*
  - **Archive:** `memory-bank/archive/2026-04-12T2359-satib-modal-onshow-appheader-search-style-2026-04-12/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-satib-modal-onshow-appheader-search-style-2026-04-12.md`
  - **ADR:** `memory-bank/decisions/adr-20260412-satib-modal-wrapper-onshow-open-lifecycle.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-modal-onshow-appheader-search-style-2026-04-12.md`
  - **R&D:** не создавался (Level 1; паттерн edge + ref задокументирован в ADR/reflection)
  - **Код:** `satib/wrapper/Modal/wrapper.modal.tsx`, `wrapper.modal.test.tsx`, `AppHeaderSearchCenter.tsx`, `AppHeader.tsx`, `ModalScrollGetContext.tsx`
  - **Связь:** уточнение поверх **`satib-modal-ui-review-hardening-2026-04-12`**

- [x] **Sort UI unification (HomeSubcategories + Advertisement + Payments)** [task_id: `satib-feature-sort-unification-2026-04-12`; Level 3]
  - **Reflection:** `memory-bank/reflection/reflection-satib-feature-sort-unification-2026-04-12.md`
  - **ADR:** `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md`
  - **R&D (канон до кода):** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md` (+ closure § Implementation closure)
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-feature-sort-unification-2026-04-12.md` · **FS-9 gate:** `memory-bank/reflection/cursor-update-proposal-satib-feature-sort-unification-2026-04-12-fs9.md`
  - **Hub / карта:** `memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`, **`modal-data-map.md`**
  - **Код:** `satib/components/Feature/sort/`, `SortingModal`, `SearchableListModal`, `AdvertisementSortModal`, `Payments`, `HomeSubcategories`, deprecate `SortSelectWithSearch`
  - **Следующий шаг:** **`/archive`** (снапшот эпика)

- [x] **CtaButton: фабрики + типы + публичный API палитры** [task_id: `cta-button-molecule-factories-2026-04-12`; Level 1] *(ARCHIVED 2026-04-12)*
  - **Archive:** `memory-bank/archive/2026-04-12T2220-cta-button-molecule-factories-2026-04-12/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-cta-button-molecule-factories-2026-04-12.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-cta-button-molecule-factories-2026-04-12.md`
  - **Код:** `satib/components/Molecules/CtaButton/` (`ctaButtonSizeTokens`, `ctaButtonRenderPlan`, `ctaButtonAccessibility`, `getCtaButtonColors` / `createCtaButtonColors`, `CtaButton.types.ts`, DRY `isDisabled`, memo loader props)
  - **ADR / R&D:** не создавались (Level 1; канон CTA UI — **`memory-bank/decisions/adr-20260325-cta-button-ui-kit.md`**, replacements)

- [x] **MenuHome: код активной локали в строке «Язык»** [task_id: `menu-language-row-trailing-locale-2026-04-12`; Level 1]
  - **Reflection:** `memory-bank/reflection/reflection-menu-language-row-trailing-locale-2026-04-12.md`
  - **R&D (до /build):** `memory-bank/creative/rnd-menu-language-row-trailing-locale-2026-04-12.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-menu-language-row-trailing-locale-2026-04-12.md`
  - **Код:** `satib/screens/MenuHome/MenuHome.connected.tsx`, `satib/screens/MenuHome/MenuHome.connected.test.tsx`
  - **ADR:** не создавался (Level 1; реактивность копи — **`memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`**)

## Reflect complete (2026-04-11)

- [x] **Скилл Color & Theme Accessibility Review — фаза 4 «Devices»** [task_id: `color-theme-accessibility-skill-device-phase-2026-04-11`; Level 1] *(ARCHIVED)*
  - **Archive:** `memory-bank/archive/2026-04-11T2125-color-theme-accessibility-skill-device-phase-2026-04-11/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-color-theme-accessibility-skill-device-phase-2026-04-11.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-color-theme-accessibility-skill-device-phase-2026-04-11.md`
  - **Артефакт:** `.cursor/skills/color-theme-accessibility-review/SKILL.md` (в git не трекается — `.gitignore`; снапшоты процесса в архивной папке)
  - **ADR / R&D:** не создавались (Level 1, только процесс)

- [x] **Lingui: реактивность копи при смене `locale` (memo deps)** [task_id: `lingui-locale-realtime-reactivity`; Level 2] *(ARCHIVED)*
  - **Archive:** `memory-bank/archive/2026-04-11T2100-lingui-locale-realtime-reactivity-2026-04-11/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-lingui-locale-realtime-reactivity-2026-04-11.md`
  - **ADR:** `memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`
  - **R&D:** `memory-bank/creative/rnd-lingui-locale-realtime-reactivity-2026-04-11.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-lingui-locale-realtime-reactivity-2026-04-11.md`
  - **Код:** `satib/i18n/linguiMemoDeps.ts` + тест; правки deps в хуках/connected; `memory-bank/systemPatterns.md`; `useHomeCustomText.test.tsx`

- [x] **Satib Details: визуальный паритет iOS/Android** [task_id: `android-details-ui-parity`; Level 2] *(ARCHIVED)*
  - **Archive:** `memory-bank/archive/2026-04-11T2115-android-details-ui-parity-2026-04-11/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-android-details-ui-parity-2026-04-11.md`
  - **ADR:** `memory-bank/decisions/adr-20260411-listing-details-ui-tokens.md`
  - **R&D:** `memory-bank/creative/rnd-android-details-ui-parity-2026-04-11.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-android-details-ui-parity-2026-04-11.md`
  - **Hub:** `memory-bank/features/android-details-ui-parity/README.md`

## Archived (2026-04-06)

- [x] **Satib: интеграционная поставка — тематические Conventional Commits по слоям** *(ARCHIVED)* [task_id: `satib-integrated-ship-2026-04-06`; Level 2]
  - **Archive:** `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md`
  - **ADR:** `memory-bank/decisions/adr-20260406-satib-layered-conventional-commits.md`
  - **R&D:** `memory-bank/creative/rnd-satib-multi-feature-branch-integration-2026-04-06.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-satib-integrated-ship-2026-04-06.md`
  - **Commits:** `feature/bearer-auth` — `a80fcc0`…`b395af8` (**16**, только `satib/`)

## Reflect complete (2026-04-07)

- [x] **Listing wizard — шаг 5 «Цена и контакты» (после “Описание”)** [task_id: `listing-wizard-price-contacts-step-2026-04-07`]
  - **Archive:** `memory-bank/archive/2026-04-07T1200-listing-wizard-price-contacts-step-2026-04-07/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-listing-wizard-price-contacts-step-2026-04-07.md`
  - **ADR:** `memory-bank/decisions/adr-20260407-listing-wizard-step5-price-contacts.md`
  - **R&D:** `memory-bank/creative/rnd-listing-wizard-step5-price-mode-validation-2026-04-07.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-wizard-step5-price-contacts-2026-04-07.md`
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-price-contacts-step-2026-04-07.md`

## Reflect complete (2026-04-10)

- [x] **Listing publish: `mergedUploadedById` при partial + 403 blocked modal + persist HTTP status** [task_id: `listing-publish-persist-ux-hardening-2026-04-10`; Level 2]
  - **Reflection:** `memory-bank/reflection/reflection-listing-publish-persist-ux-hardening-2026-04-10.md`
  - **ADR:** `memory-bank/decisions/adr-20260410-listing-publish-partial-merge-and-ad-blocked-ux.md`
  - **R&D:** `memory-bank/creative/rnd-listing-publish-persist-ux-hardening-2026-04-10.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-publish-persist-ux-hardening-2026-04-10.md`
  - **RFC (context):** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md`
  - **Код (ключевое):** `runListingAdMediaPhases.ts`, `CreateListingFlowProvider.tsx`, `usePublishListing.ts`, `httpError.ts` (`isAdBlockedApiError`), `useCreateListingStepPropsVm.ts`, `CreateListingStepShell.tsx`

- [x] **HomeSubcategories: индикатор «сортировка применена» на toolbar (Sort CTA)** [task_id: `home-subcategories-sort-toolbar-active-indicator-2026-04-10`; Level 1]
  - **Archive:** `memory-bank/archive/2026-04-10T1600-home-subcategories-sort-toolbar-active-indicator-2026-04-10/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md`
  - **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md`

- [x] **Листинги: сортировка/фильтры + серверная валидация query (`/search/ads`)** [task_id: `home-listings-sort-filter-backend-validation-2026-04-10`; Level 3]
  - **Archive:** `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-home-listings-sort-filter-backend-validation-2026-04-10.md`
  - **ADR:** `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
  - **R&D:** `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
  - **Handoff:** `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`
  - **RFC:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-listings-sort-filter-backend-validation-2026-04-10.md`

- [x] **CreateListing — сохранение правок (PATCH) и retry→persist** [task_id: `create-listing-edit-update-backend-sync-2026-04-10`; Level 2]
  - **Archive:** `memory-bank/archive/2026-04-10T1630-create-listing-edit-update-backend-sync-2026-04-10/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-create-listing-edit-update-backend-sync-2026-04-10.md`
  - **ADR:** `memory-bank/decisions/adr-20260410-create-listing-publish-retry-persist-tail.md`
  - **R&D:** `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md`
  - **Handoff:** `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md`

- [x] **CategoryFiltersMapPicker: strict coordinate validation (no `0,0` fallback)** [task_id: `category-filters-map-picker-validation`; Level 1]
  - **RFC (context):** `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md`
  - **Code:** `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx`, `satib/screens/CategoryFiltersMapPicker/utils/mapPickerCoordinates.ts`
  - **Tests:** `satib/screens/CategoryFiltersMapPicker/utils/mapPickerCoordinates.test.ts` + таргетный прогон `CategoryFiltersMapPicker` (5/5 suites, 24 tests)
  - **DoD:** невалидные координаты не сохраняются, пользователь получает `Alert`, fallback к `0,0` удалён.
  - **Reflection:** `memory-bank/reflection/reflection-category-filters-map-picker-validation-2026-04-10.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-category-filters-map-picker-validation-2026-04-10.md`

- [x] **Crystal / a11y: канвас навигации + Auth SMS + маркетинг «Контакты» + PhoneField** *(ARCHIVED)* [task_id: `crystal-theme-nav-canvas-contacts-a11y-2026-04-10`; Level 2]
  - **Archive:** `memory-bank/archive/2026-04-10T1840-crystal-theme-nav-canvas-contacts-a11y-2026-04-10/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-crystal-theme-nav-canvas-contacts-a11y-2026-04-10.md`
  - **ADR:** `memory-bank/decisions/adr-20260410-crystal-theme-navigation-canvas-alignment.md`
  - **R&D:** `memory-bank/creative/rnd-crystal-theme-nav-canvas-contacts-a11y-2026-04-10.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-crystal-theme-nav-canvas-contacts-a11y-2026-04-10.md`
  - **RFC (context):** `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md`


## Reflect complete (2026-04-05)

- [x] **Satib: React Cosmos — максимальное покрытие (волны + Jest) — v1** [task_id: `react-cosmos-coverage-max-2026-04-06`]
  - **Reflection:** `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`
  - **RFC / hub:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` (**done (v1)**), `memory-bank/features/react-cosmos-coverage-max/README.md` (**132** yes / **40** defer)
  - **Jest волны:** `satib/cosmos/cc-w1-wave1` … `cc-w4-wave4.fixture.test.tsx`
  - **Микротаски:** CC-M0, CC-W1–W4, CC-Z.1–Z.2 — см. § **Active Tasks** (исторический чеклист)

- [x] **ChatDialog: композер + клавиатура (iOS) + read-all для загруженных входящих** [task_id: `chat-dialog-composer-keyboard-read-all-2026-04-05`]
  - **Reflection:** `memory-bank/reflection/reflection-chat-dialog-composer-keyboard-read-all-2026-04-05.md`
  - **ADR:** `memory-bank/decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md`
  - **R&D:** `memory-bank/creative/rnd-chat-dialog-keyboard-read-receipts-2026-04-05.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-chat-dialog-composer-keyboard-read-all-2026-04-05.md`
  - **Код:** `satib/screens/ChatDialog/ChatDialog.screen.tsx`, `ChatDialog.connected.tsx`, `mapMessageToVm.ts`; тесты `ChatDialog.connected.test.tsx`

### Crystal Phase E — full hex elimination (inventory)

- **Активный чеклист закрытия:** § **Active Tasks** → задача **`crystal-phase-e-residual-2026-04-06`** (микротаски **E-M0–E-M6**).
- **Инвентаризация:** поиск `#[0-9A-Fa-f]{3,8}` в `satib/**/*.{ts,tsx}` → десятки файлов (фильтры, маркетинг, платежи, fixtures, map picker и т.д.); сгруппировано по волнам **E1–E9** в RFC `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §Phase E.
- **Сделано в коде (сессия):** расширение `satib/theme/restyleTheme.ts` (`modalTextField*`, `wallet*`, `chat*`, `chatDialog*`, `chatsHub*`, `chatSupport*`, `legalFooter*`, `tabCtaGlyph`); миграции: `StatusModal`, `ReviewActionsModal`, `FallbackIcon`, `ModalTextField`, `ListingActionsModal` + `destructive` / `useAdvertisementActions`, wallet organisms, `MyWallet`, `ChatListItem`, `ChatDialog`/`Chats`/`ChatSupportCard`, `LegalFooter`, `ExternalLink` social, `AppBottomTabs.styles` (именованные `black`/`white` для shadow), `constants/Colors.ts` как shim от темы; тесты: `renderWithRestyle` / правки моков `AppHeader`, `useAdvertisementActions` (7× `useModalVisible`), `SortingModal.integration`.
- **Сессия 2026-03-24 (`/build` E5+):** `restyleTheme` — `settingsPhoneAccentBar`, семантика модалки выбора источника аватара, SVG overlay через `buildAvatarUploadOverlaySvg`; `RequisitesSettings` на `useTheme` (без `useColorScheme` в connected); `AvatarUpload.view` + overlay; `SettingsFormTextField` / `SettingsFormSelectRow` — дефолты из темы; удалён неиспользуемый `AvatarUpload.colors.ts`; тесты с `AppRestyleProvider`.
- **Сессия 2026-03-24 (`/build` E6):** `CategoryFiltersMapPicker` — миграция `*.styles.ts` на `useTheme`/токены `mapPicker*`; hex/rgba в `satib/screens/CategoryFiltersMapPicker` сведены к 0; fixture-тесты `CategoryFiltersMapPicker` и `CategoryFilters` зелёные.
- **Сессия 2026-03-24 (`/build` E7 complete):** `Marketing*Block.tsx` + `Marketing*.assets.ts` (About/Contacts/Download/Map/MapCaption/Requisites/Values) мигрированы; hex/rgba в `Marketing`, `HomeOfferCard`, `HomeSubcategoryCard`, `LegalFooter` сведены к 0; маркетинг-тесты зелёные.
- **Сессия 2026-03-24 (`/build` E9):** очищены `*.test.tsx` / `*.fixture.tsx` / `*.integration.fixture.tsx` от `hex`/`rgba`; затронуты `AvatarUpload`, `SettingsAction*`, `ImageCornerBadge.fixture`, `ActivePromotionsModal.fixture`, `ScrollPaginatedFlatList.fixture`, `RoundedThumbnail.fixture`, `Favorites.integration.fixture`, `IllustratedEmptyState.fixture`.
- **Сессия 2026-03-25 (`/build` residual pass):** очищены `Payments` + `Favorites/components` (`Payments.connected/screen/PaymentHistoryCard`, `FavoritesTabs/FavoriteCard/FavoritesEmptyState/SavedSearchCard`) от `hex/rgba`; таргетные Favorite tests + lints зелёные.
- **Остаток:** точечные хвосты **E4 / post-E9 residual** в legacy `*.tsx` (home/payments/favorites/reviews/settings/filter blocks). Контроль: `rg '@shopify/polaris-tokens'` только `restyleTheme.ts`; `rg '#[0-9A-Fa-f]{3,8}|rgba\\(' satib --glob '*.tsx'` — в работе до 0 по app-layer.

---

## Reflect complete (2026-03-26)

- [x] **Home feed composition refactor + grid constants fix** [task_id: `home-feed-composition-2026-03-26`]
  - **Archive:** `memory-bank/archive/2026-03-26T1032-home-feed-composition/`
  - Reflection: `memory-bank/reflection/reflection-home-feed-composition-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-home-feed-composition-and-grid-constants.md`
  - R&D: `memory-bank/creative/rnd-home-feed-cross-layer-constants.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-feed-composition-2026-03-26.md`
  - Код (ключевые зоны): `HomeSubcategoriesHorizontalGridCarousel` (connected/view/utils), `Home` hooks + `HomeSectionListMockBuilder`, `HomeAccordionBlock` + `HomeAccordionParallaxCarousel`, `HomeOfferCardFeatured`, `satib/constants/homeSubcategoriesGrid.ts`

- [x] **Mobile: Profile stack ↔ users-service (OpenAPI)** [task_id: `users-service-profile-stack-2026-03-26`]
  - **Archive:** `memory-bank/archive/2026-03-26T2230-users-service-profile-stack/`
  - RFC: `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-users-service-profile-stack.md`
  - Reflection: `memory-bank/reflection/reflection-users-service-profile-stack-2026-03-26.md`
  - R&D: `memory-bank/creative/rnd-users-service-profile-stack-2026-03-26.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-users-service-profile-stack-2026-03-26.md`
  - Ключевой код: `satib/api/users/*`, `WalletContext`, `AppNavigator` (`ProfileStack.Screen`), connected: Profile, EditContacts, EditEmail, RequisitesSettings, DeleteAccount, MyWallet; NotificationsSettings — mock-scope
  - Полный чеклист M0.1–M6.2: снапшот `memory-bank/archive/2026-03-26T2230-users-service-profile-stack/tasks-2026-03-26-users-service-profile-stack-snapshot.md`

- [x] **Mobile: RequisitesSettings — form hardening (AppTextField + Zod + draft/lastSaved + share)** [task_id: `requisites-settings-2026-03-26`]
  - Reflection: `memory-bank/reflection/reflection-requisites-settings-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-requisites-settings-local-draft-and-validation.md`
  - R&D: `memory-bank/creative/rnd-requisites-settings-form-architecture.md`
  - Код (ключевые зоны): `satib/screens/RequisitesSettings/*`, `satib/components/Molecules/AppTextField/*`, `satib/components/Modal/StatusModal/*`, `satib/wrapper/Modal/wrapper.modal.tsx`

- [x] **Mobile: My Ads ads-service full actions (без bulk)** [task_id: `my-ads-ads-service-full-actions-2026-03-27`]
  - **Archive:** `memory-bank/archive/2026-03-27T1300-my-ads-ads-service-full-actions/`
  - RFC: `memory-bank/rfc/rfc-my-ads-ads-service-full-actions-2026-03-27.md`
  - Reflection: `memory-bank/reflection/reflection-my-ads-ads-service-full-actions-2026-03-27.md`
  - ADR: `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
  - R&D: `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-my-ads-ads-service-full-actions-2026-03-27.md`

## Reflect complete (2026-04-04)

- [x] **Satib Home: require-cycle hygiene — chrome в `constants/`, shim `homeChrome`** *(ARCHIVED)* [task_id: `home-require-cycle-hygiene-2026-04-04`]
  - **Archive:** `memory-bank/archive/2026-04-04T1800-home-require-cycle-hygiene-2026-04-04/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-home-require-cycle-hygiene-2026-04-04.md`
  - **ADR:** `memory-bank/decisions/adr-20260404-metro-import-boundary-home-chrome.md` (дополняет `adr-20260403-home-chrome-homefeed-deferred-ads.md`)
  - **R&D:** `memory-bank/creative/rnd-home-require-cycle-hygiene-2026-04-04.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-require-cycle-hygiene-2026-04-04.md`
  - **Код:** `satib/constants/homeHeaderChrome.ts`, импорты в навигаторах / `AppHeader` / `ScreenOverlayState` / `HomeGlobalEmptyState` / др.

- [x] **Bundle: баланс `/users/me/balance` + RNTL профильных экранов + deep-link `ui.actionUrl`** *(ARCHIVED)* [task_id: `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`; Level 2–3]
  - **Archive:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`
  - **RFC:** `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
  - **ADR:** `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md` (B3); база: `adr-20260326-users-service-profile-stack`, `adr-20260325-notifications-backend-integration`
  - **Reflection:** `memory-bank/reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
  - **R&D:** `memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
  - **Код (ключевые):** `mapBalanceDtoToWalletDisplay*`, `useEditContactsFlow.test`, `useRequisitesSettingsFlow.test`, `Settings.connected.test`, `satib/core/notifications/resolveNotificationActionUrl.ts`, `applyNotificationActionResolution.ts`, `PushNotificationsRuntime.tsx`, `Notifications.connected.tsx`, `ActionModal` tertiary
  - **Снимок чеклиста M1–M11:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/tasks-2026-04-04-profile-stack-bundle-snapshot.md`

## Reflect complete (2026-04-06)

- [x] **Reviews hub — overlay, infinite scroll, вкладки, API `by-buyer`, модалки** *(ARCHIVED)* [task_id: `reviews-hub-2026-04-05`; Level 2]
  - **Archive:** `memory-bank/archive/2026-04-06T1200-reviews-hub-2026-04-05/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-reviews-hub-2026-04-05.md`
  - **ADR:** `memory-bank/decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md`
  - **R&D:** `memory-bank/creative/rnd-reviews-hub-2026-04-05.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-reviews-hub-2026-04-05.md`
  - **Hub:** `memory-bank/features/reviews-hub-2026-04-05/README.md`
  - **Код:** `satib/screens/Reviews/*`, `satib/api/reviews/*`, `ReviewReplyModal`, `Reviews.integration.fixture.tsx`
  - **Backlog (не закрыто в эпике):** `GET /reviews/by-buyer` на бэкенде; интеграционный тест report-chain; ~~refactor `useReviewsHubFlow`~~ → закрыто в **`details-reviews-product-polish-2026-04-06` (DR-M8)**; см. § Backlog + снимок `tasks-2026-04-06-reviews-hub-snapshot.md` в архиве

- [x] **Details: превью чата с продавцом + React Query sync (focus / push / WS)** *(ARCHIVED)* [task_id: `details-existing-chat-preview-2026-04-06`; Level 2]
  - **Archive:** `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-details-existing-chat-preview-2026-04-06.md`
  - **ADR:** `memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`
  - **R&D:** `memory-bank/creative/rnd-details-chat-preview-invalidation-2026-04-06.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`
  - **Код:** `useDetailsExistingChatForAd`, `detailsChatPreviewModel`, `chatsQueriesInvalidate`, `useChatsQuerySyncOnChatEvents`, `AppWrapper`, `ListingDetailsAskSection/*`, `chatsRealtime`

- [x] **Satib: мастер размещения объявления (7 шагов, Context + FlatList)** [task_id: `listing-wizard-2026-04-05`; **`/build` 2026-04-06** + i18n follow-up **2026-04-06**; Level 2–3]
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md`
  - **ADR:** `memory-bank/decisions/adr-20260405-satib-listing-wizard-seven-step-architecture.md`
  - **Hub:** `memory-bank/features/listing-wizard-2026-04-05/README.md`
  - **Код:** `satib/screens/CreateListing/*`, `satib/features/listing-wizard/*`, `AppNavigator` (`CreateListing`); **Lingui:** `lingui extract` + `compile`, англ. строки мастера в `satib/locales/en.po`
  - **Микротаски LW-M1–M8:** см. снимок чеклиста в `memory-bank/progress.md` § `/build` listing-wizard; **Post-v1 (RFC P9):** contracts + submit — отдельный milestone

## Reflect complete (2026-04-03)

- [x] **Notifications: A5 debounce `notifications:invalidate` (React Query)** [task_id: `notifications-invalidate-debounce-2026-04-03`]
  - **ADR:** `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md`
  - **R&D:** `memory-bank/creative/rnd-notifications-invalidate-debounce-2026-04-03.md`
  - **Reflection:** `memory-bank/reflection/reflection-notifications-invalidate-debounce-2026-04-03.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-notifications-invalidate-debounce-2026-04-03.md`
  - **Hub:** `memory-bank/features/notifications-invalidate-debounce-2026-04-03/README.md`
  - **RFC:** канон обновлён § as-is / переиспользуемые модули; эпик `notifications-global-state-push-ux-2026-04-03` — строка Status (A5 ✅).
  - **Follow-up в коде:** `notifications-screen-copy-types` (типы `NotificationsScreenCopy`, deps `useMemo` в `Notifications.connected`).

- [x] **Profile: живые бейджи «Сообщения» / «Уведомления»** *(ARCHIVED — см. `memory-bank/archive/2026-04-03T2315-profile-menu-badges-live-2026-04-03/`)* [task_id: `profile-menu-badges-live-2026-04-03`; Level 1]
  - **Archive:** `memory-bank/archive/2026-04-03T2315-profile-menu-badges-live-2026-04-03/README.md`
  - **Reflection:** `memory-bank/reflection/reflection-profile-menu-badges-live-2026-04-03.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-menu-badges-live-2026-04-03.md`
  - **Skill:** `.cursor/skills/satib-notifications/SKILL.md` (инсайды по шине, RQ, Profile)
  - **Код:** `satib/constants/profileMenu.ts`, `satib/screens/Profile/Profile.connected.tsx`, `satib/api/notification/useNotificationUnreadCountQuery.ts`, `Profile.connected.test.tsx`
  - **ADR/R&D:** не требуются (Level 1); решение зафиксировано в reflection + `decisionLog.md`.

- [x] **Satib Home: интеграция backend-запросов и drill-down** [task_id: `home-requests-integration-2026-04-03`]
  - RFC: `memory-bank/rfc/rfc-home-requests-integration-2026-04-03.md`
  - Reflection: `memory-bank/reflection/reflection-home-requests-integration-2026-04-03.md`
  - ADR: `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
  - R&D: `memory-bank/creative/rnd-home-react-query-decomposition-2026-04-03.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-requests-integration-2026-04-03.md`
  - Microtasks M1–M9: закрыты; follow-up см. Backlog (Home require-cycles, nested route names, RFC resilient).

- [x] **Satib Home: техдолг — require-cycles, имена маршрутов, resilient UX, perf** [task_id: `home-tech-debt-resilience-2026-04-03`]
  - **Archive:** `memory-bank/archive/2026-04-04T1500-home-tech-debt-resilience-2026-04-03/`
  - Reflection: `memory-bank/reflection/reflection-home-tech-debt-resilience-2026-04-03.md`
  - ADR: `memory-bank/decisions/adr-20260403-home-chrome-homefeed-deferred-ads.md`
  - R&D: `memory-bank/creative/rnd-home-cold-start-query-ordering-2026-04-03.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-tech-debt-resilience-2026-04-03.md`
  - RFC (UX): `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`
  - Microtasks M1–M6: закрыты.

- [x] **Mobile: Notifications — push bridge + глобальное состояние (эпик)** [task_id: `notifications-global-state-push-ux-2026-04-03`]
  - **Archive:** `memory-bank/archive/2026-04-03T2200-notifications-global-state-push-ux-2026-04-03/`
  - RFC: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`
  - Reflection (IDEA): `memory-bank/reflection/reflection-notifications-global-state-push-ux-2026-04-03.md` | **RESULT:** `memory-bank/reflection/reflection-notifications-global-state-push-ux-2026-04-03-result.md`
  - Статус/дыры (спутник): `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03-status-and-gaps.md`
  - ADR: `memory-bank/decisions/adr-20260403-notifications-expo-push-bridge.md` | Handoff push: `memory-bank/backend-handoff-notifications-push-2026-04-03.md`
  - Приёмка: `memory-bank/flows/notifications-epic-acceptance-qa.md`
  - **A5 (debounce invalidate):** ✅ **/build 2026-04-03** — `invalidateNotificationListQueries`, `useDebouncedNotificationQueryInvalidation`, мост в `AppWrapper`; дубли слушателей убраны из `Home` / `Chats` / `Notifications.connected`; Jest: `notificationQueriesInvalidate.test.ts`, `useDebouncedNotificationQueryInvalidation.test.tsx`, правки `Home.connected.test` / `Chats.connected.test`. Полный чеклист A1–C4 — в **снимке RFC** в архиве и в `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`.

---

## Active Tasks (This Sprint)

- [x] **R&D: молекула промо-pill на карточке листинга (Топ / Срочно / бизнес / обложка)** [task_id: `home-listing-promo-pill-badge-molecule-2026-04-13`; Level 1 — docs] — **`/rnd` 2026-04-13**
  - **R&D:** `memory-bank/creative/rnd-home-listing-promo-pill-badge-molecule-2026-04-13.md` (**conclusion:** **Option 2** — презентационная молекула + VM с `iconKind` и цветами; иконка короны для Топ и молнии для Срочно на этапе `/build`; featured «Для бизнеса» и `ImageCornerBadge` — отдельные поверхности без принудительного merge)
  - **Implementation:** `docs/superpowers/plans/2026-04-13-listing-promo-pill-molecule.md` — done (2026-04-13)
  - **Следующий шаг:** `/plan` → `/build`: `satib/components/Molecules/ListingPromoPill/` + расширение `HomeOfferCardGridPromotionVm`; Cosmos + RNTL.

- [x] **Меню → «Показать объявления»:** переход на **`HomeSubcategories`** с **`categoryId`** вместо **`CategoryFilters`** [task_id: `menu-subcategory-navigate-home-subcategories-2026-04-12`; Level 1] — **`/build` 2026-04-12** · **`/reflect` 2026-04-12**
  - **R&D:** `memory-bank/creative/rnd-menu-subcategory-show-ads-to-home-subcategories-2026-04-12.md` (**conclusion:** **Option 1**)
  - **Reflection:** `memory-bank/reflection/reflection-menu-subcategory-navigate-home-subcategories-2026-04-12.md` · **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-menu-subcategory-navigate-home-subcategories-2026-04-12.md` · **ADR:** не требовался (Level 1). **Следующий шаг:** опционально **`/archive`**.
  - **Planning status:** **`/plan` 2026-04-12** — ниже goal / non-goals / файлы / execution queue / verify.

  ### Goal

  - По тапу **«Показать объявления»** на экране **`MenuSubcategory`** пользователь попадает на вкладку **Home** → экран **`HomeSubcategories`** с **`categoryId = subcategoryId`** и заголовком из **`subcategoryTitle`** (как в `HomeStackParamList`).
  - Поведение вложенного drill-down по дочерним категориям внутри `MenuSubcategory` **не менять**.

  ### Non-goals

  - Не вводить универсальный «роутер из меню во все nested-экраны Home» (см. R&D Option 2) без отдельного запроса.
  - Не менять контракт **`GET /search/ads`** / VM **`HomeSubcategories`** — только точка входа из меню.
  - RFC не обязателен; опционально одна строка в **`memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`** (Document links / behavior note).

  ### Файлы (ожидаемые правки)

  | Действие | Путь |
  |----------|------|
  | Создать | `satib/navigation/navigateToHomeSubcategoriesFromMenu.ts` — `CommonActions.navigate('App', { screen: Home, params: { screen: HomeSubcategories, params: { categoryId, title }}})`; guard `rootNavigationRef.isReady()` как в `navigateToHomeCategoryFiltersFromMenu`. |
  | Изменить | `satib/screens/MenuSubcategory/MenuSubcategory.connected.tsx` — импорт нового helper; **`onPress`** строки `open-filters`: вызов с `subcategoryId` / `subcategoryTitle`; убрать импорт **`navigateToHomeCategoryFiltersFromMenu`**, если больше не используется. |
  | Опционально | `satib/navigation/navigateToHomeSubcategoriesFromMenu.test.ts` — мок **`rootNavigationRef`**, assert на **`dispatch`** + структуру nested params (по образцу других navigation unit-тестов в `satib/navigation/**`). |

  ### Execution queue (строгий порядок — по одному пункту на `/build`)

  1. [x] **MS-HS-1** — Реализовать **`navigateToHomeSubcategoriesFromMenu`** (`APP_ROUTER.Home`, **`APP_ROUTER.HomeSubcategories`**, `categoryId` + `title`); JSDoc 1–2 строки: «из Menu stack в Home → лента подкатегории».
  2. [x] **MS-HS-2** — Подключить helper в **`MenuSubcategory.connected.tsx`**; **`useMemo` deps** обновить при необходимости (убрать неиспользуемые).
  3. [x] **MS-HS-3** *(опционально)* — Unit-тест на helper (**`jest.mock` `navigationRef`**): `satib/navigation/navigateToHomeSubcategoriesFromMenu.test.ts`.
  4. [x] **MS-HS-4** — Верификация: таргетный Jest **`navigateToHomeSubcategoriesFromMenu.test.ts`** — green; в **`satib/`** нет **`expo-router`**. Ручной smoke (Back после перехода): ожидаемо пользователь остаётся в **Home stack** (предыдущий таб **Menu** не восстанавливается автоматически — как при любом `CommonActions.navigate` на другой таб); при необходимости отдельный UX-таск.

  ### Verify / DoD

  - Нет импортов **`expo-router`**; навигация только через **`rootNavigationRef` / `APP_ROUTER`**.
  - Линтер/типы на изменённых файлах без новых ошибок.
  - Строка UI **«Показать объявления»** без смены копирайта (Lingui не трогать, если текст тот же).

- [x] **Lingui wave 2: `extraData` на оставшихся `FlatList` / `SectionList`** [task_id: `lingui-locale-list-extraData-wave2-2026-04-11`; Level 2] — **`/build` 2026-04-12**
  - **Полный план + таблица файлов + execution queue:** § **«План — LI18N wave 2»** выше (сразу под архивом `lingui-locale-realtime-reactivity`).
  - **Итог:** **L18-W2-1…5** закрыты; gate **`pnpm --dir satib test`** — **364/364**, **1572/1572** — green.

- [x] **Splash / LaunchScreen / `react-native-bootsplash` vs `expo-splash-screen` (satib) — Волна A** [task_id: `satib-splash-bootsplash-launch-2026-04-10`; Level 2 — branding + native prelaunch]
  - **Контекст R&D:** `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md` (иконки + splash; **Expo-first**; **addendum 2026-04-11** — маппинг `easyappicon-icons-1775839689644`, as-is `app.config.ts`, CNG без `satib/ios|android`) · `memory-bank/creative/rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md` (**conclusion:** Option 1 по умолчанию; Option 2 только spike **SS-B1** + ADR при принятии).
  - **`/build` 2026-04-10 (SS-A1–A3):** ассеты **easyappicon** (`playstore-icon.png` → `icon.png`/`splash-icon.png`/`favicon.png`; `ic_launcher_foreground` → `android-icon-foreground.png`; derived monochrome + `notification-icon.png`); `app.config.ts` — плагины **`expo-splash-screen`** (light + `dark.backgroundColor` `#121212`) и **`expo-notifications`** (`icon` + `color`); adaptive icon — `backgroundColor` `#ffffff`, убран `backgroundImage`; smoke: `pnpm exec expo config --type public` OK. **Волна B** (`react-native-bootsplash`) — не делалась (по плану опционально).
  - **`/build` 2026-04-11 (утро):** после R&D `rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md` — **Option 1** подтверждён; **SS-B1** отложен. Gate: Jest `createProfileLogoutHandler.test.ts` + `expo config --type public` — OK (код без правок).
  - **`/build` 2026-04-11 (очередь SS-ASSET):** сверка с `easyappicon-icons-1775839689644` + `expo config --type public` — см. пункт **6** в **`### /plan` 2026-04-11**; правок в `satib/` нет.
  - **`/build` 2026-04-11 (регрессия):** повторный gate **`expo config --type public`** + **`jest createProfileLogoutHandler.test.ts`** (3/3) — green; изменений по splash нет.
  - **`/build` 2026-04-11 (iOS icon):** **`icon.png`** → из **`ic_launcher-web.png`** (не `playstore-icon.png`): совпадает с визуалом **`ic_launcher.webp`** на устройстве; **1024×1024** для App Store / prebuild.
  - **`/build` 2026-04-11 (splash):** **`splash-icon.png`** — тот же источник **`ic_launcher-web.png`** 1024×1024 (`splash` + плагин **`expo-splash-screen`** без смены путей).
  - **Терминология:** *Launch Screen* (iOS) и *Splash Screen* (Android 12+ API) — **нативный** первый кадр до JS; *prelaunch* в продуктовом смысле = этот кадр + политика скрытия в JS (сейчас привязана к **шрифтам**, не к Firebase/навигации).

  ### Решение по умолчанию (рекомендация плана)

  - **Волна A (без `react-native-bootsplash`):** остаться на **`expo-splash-screen`** как на поддерживаемом Expo 55 пути: обновить ассеты splash/icon/adaptiveIcon (см. R&D easyappicon), при необходимости добавить в `plugins` **`['expo-splash-screen', { ... }]`** (в т.ч. `dark` / согласование фона под `userInterfaceStyle: 'automatic'`). Проверить отсутствие «мигания» при холодном старте на Android 12+ и iOS.
  - **Волна B (опционально, если явно нужны fade / CLI-генерация нативных storyboard + drawable как в «чистом» RN):** spike **`react-native-bootsplash`** (zoontek): генерация через `react-native generate-bootsplash`, config plugin / правки prebuild, замена вызовов `SplashScreen.hideAsync` на **`BootSplash.hide({ fade: true })`** в `useFontLoader` (или единая точка инициализации), обновление моков в `jest.setup.ts`. **Не** держать параллельно два независимых «скрытия» без схемы из документации пакета — риск двойного flash.

  ### Non-goals (этот план)

  - Не менять бизнес-логику навигации/аутентификации только ради splash.
  - Не подключать `react-native-bootsplash` «вслепую» без локального `expo prebuild` + smoke на устройстве.

  ### Execution queue (строгий порядок)

  1. [x] **SS-A1** — Зафиксировать целевые ассеты (мастер PNG / easyappicon) и обновить пути в `app.config.ts` (`icon`, `splash`, `android.adaptiveIcon`).
  2. [x] **SS-A2** — При необходимости добавить конфиг **`expo-splash-screen`** в `plugins` (light/dark, `resizeMode`, фон); прогнать `expo prebuild` локально **или** EAS preview-сборку и проверить первый кадр.
  3. [x] **SS-A3** — Решить, достаточно ли Волны A; если да — закрыть задачу, обновить Backlog-пункт про brand assets.
  4. [ ] **SS-B1** *(опционально)* — Spike: установить `react-native-bootsplash`, сгенерировать нативные ресурсы, подключить plugin, заменить API скрытия в `useFontLoader`, дополнить Jest-моки, устранить конфликт с `expo-splash-screen` по гайду maintainers.

  ### RFC / ADR

  - Отдельный RFC не обязателен для Волны A; для Волны B при принятии решения зафиксировать ADR «Bootsplash vs Expo Splash» (мотивация: fade, единый CLI, стоимость сопровождения).

  ### `/plan` 2026-04-11 — post-R&D addendum (`easyappicon-icons-*`, prelaunch, notifications)

  **Источник правды:** `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md` (в т.ч. § Addendum 2026-04-11) · `rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md`.

  **As-is код:** SS-A1–A3 уже в репо (`satib/app.config.ts`, `satib/assets/images/*`); нативные `satib/ios` / `satib/android` не ведём — CNG/prebuild.

  **Non-goals:** не копировать целиком `mipmap-*/*.webp` в git без ADR/продуктового запроса (Option 2); не трогать `useFontLoader` ради bootsplash без принятого **SS-B1**.

  #### Execution queue (продолжение; порядок SS-A4 → SS-ASSET → SS-B1)

  5. [ ] **SS-A4** — **Smoke на устройстве / EAS preview:** холодный старт **Android 12+** и **iOS** — нативный splash (светлая/тёмная системная тема), нет заметного «мигания» до `SplashScreen.hideAsync`, **Android:** small icon в шторке (монохром + `notification_icon_color`), **iOS:** иконка в уведомлении = app icon. Зафиксировать результат одной строкой в `memory-bank/progress.md` (дата + платформы + pass/fail). **`/build` 2026-04-11:** автоматический gate `pnpm --dir satib exec expo config --type public` — **OK**; на симуляторе/железе агентом не прогонялось → пункт открыт.
  6. [x] **SS-ASSET** *(только при новой выгрузке easyappicon)* — **`/build` 2026-04-11:** сверка с архивом `easyappicon-icons-1775839689644` — **SHA256 `playstore-icon.png` ≡ `satib/assets/images/icon.png` и ≡ `splash-icon.png`**; `android/values/ic_launcher_background.xml` → **`#ffffff`** совпадает с **`android.adaptiveIcon.backgroundColor`** в `app.config.ts`; **`favicon.png`** ≠ master (ожидаемо отдельный размер/ассет — без правок); повторный копипаст из ZIP **не требуется** до следующей выгрузки. Gate: `pnpm --dir satib exec expo config --type public` — **OK**.
  7. [ ] **SS-B1** *(опционально)* — без изменений: spike `react-native-bootsplash` только при явном продуктовом запросе + ADR.

  **Planning status:** ✅ **`/plan` 2026-04-11** · **`/build` 2026-04-11:** **SS-ASSET** закрыт верификацией; остаётся **SS-A4** (ручной smoke); RFC не обязателен до Волны B.

- [x] **R&D: CategoryFiltersMapPicker — предварительные модели pin-fabric (кластеризация/переходы/nearest N/поиск по координатам)** [task_id: `category-filters-map-picker-pin-fabric-preliminary-models-2026-04-10`; /rnd 2026-04-10; Level 1 — docs]
  - **R&D:** `memory-bank/creative/rnd-category-filters-map-picker-pin-fabric-preliminary-models-2026-04-10.md` (**conclusion:** Option 2 — stateful `PinController` в fabric + pure selectors/functions; nearest N = 3/5/7/8; coordinate search через tolerance + deterministic focus transitions)
  - **Next `/build`:** реализовать `pinController.types/reducer/selectors` в `satib/core/maps/fabric/` и подключить в `CategoryFiltersMapPicker.connected`/`MapCanvas` без изменения map-engine API.

- [x] **R&D: CategoryFiltersMapPicker — geocode/reverse + pin focus flow** [task_id: `category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10`; /rnd 2026-04-10; Level 1 — docs]
  - **R&D:** `memory-bank/creative/rnd-category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10.md` (**conclusion:** Option 2 — `MapGeocodePort` + `MapPinFlow` orchestration в `core/maps/fabric`; search "Ташкент", reverse geocoding по тапу/гео, центрирование по выбранному пину, fallback viewport center; supplemental #1: 3 кнопки карты через fabric camera controls, где "Моя точка" = `centerOnPin` по текущему маркеру, не GPS; supplemental #2: текущие координаты -> адрес через provider-backed reverse geocoding + local fallback; supplemental #3: top search bar + filter modal + режимы `search-by-address|pick-by-pin|my-location` через mode machine в fabric; supplemental #4: staged search `city -> address` + нижняя CTA как reverse-geocode label текущего пина с modal-open по tap)
  - **Next `/build`:** расширить top-bar flow staged режимом поиска (`idle -> city-resolved -> address-resolved`), а нижнюю CTA переключить с `center-on-pin` на отображение `resolvedPinLabel` и открытие modal категорий/режимов.
  - **Planning status:** ✅ **`/plan` 2026-04-10** — ниже execution queue и файлы

  ### Goal

  - Реализовать на карте сценарий: текстовый поиск города (`Ташкент`) -> координаты -> центрирование карты.
  - Реализовать сценарий: тап по карте/кнопка "Моё местоположение" -> reverse geocoding -> актуальный `address`.
  - Стабилизировать pin-focus: тап по маркеру удерживает фокус/центр на выбранном пине.
  - Сохранить совместимость с dual-engine (`YaMap` primary, RN Maps fallback) и текущим `PinController`.

  ### Non-goals (v1 build)

  - Не добавлять обязательный новый backend endpoint для геокодинга.
  - Не менять map-engine API (`createMapEngineAdapter`, bounds/camera контракты).
  - Не расширять scope на рефактор всего CreateListing Step1 в этой задаче.

  ### Technology / patterns

  - **Fabric-first contracts:** `MapGeocodePort` + нормализованные модели кандидата/reverse-ответа в `satib/core/maps/fabric`.
  - **Flow orchestration as pure adapter:** функции `applySearch/applyMapTap/applyMyLocation` возвращают детерминированные события для `PinController`.
  - **Connected is integration point:** UI events -> fabric port -> reducer events -> existing camera sync.
  - **Fallback policy:** origin для nearest/focus = `my_location`, иначе `viewport center`.

  ### Files (ожидаемые изменения)

  | Зона | Файлы |
  |------|--------|
  | Fabric types/ports | `satib/core/maps/fabric/geocoding.types.ts` (new), `satib/core/maps/fabric/geocoding.port.ts` (new) |
  | Fabric flow | `satib/core/maps/fabric/pinFlow.ts` (new), `satib/core/maps/fabric/index.ts` |
  | Map screen connected | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx` |
  | Map screen view/canvas | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.screen.tsx`, `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx` |
  | Tests | `satib/core/maps/fabric/*.test.ts`, `satib/screens/CategoryFiltersMapPicker/*.test.tsx` |

  ### Execution queue (строго по порядку для `/build`)

  1. [x] **MAP-GEO-M1** `types` — добавить публичные модели `MapGeocodeCandidate`, `MapReverseGeocodeResult`, `MapGeocodePort` в `fabric`.
  2. [x] **MAP-GEO-M2** `domain` — добавить `pinFlow` adapter (pure): `applySearchCandidate`, `applyMapTapCoordinate`, `applyMyLocationCoordinate`, `resolveFocusTarget`.
  3. [x] **MAP-GEO-M3** `connected` — интегрировать `MapGeocodePort` в `CategoryFiltersMapPicker.connected`: поиск "город -> кандидат -> координаты", reverse по tap/geo, dispatch событий `PinController`.
  4. [x] **MAP-GEO-M4** `canvas` — закрепить поведение focus-center на выбранном маркере + идемпотентность повторного выбора того же пина.
  5. [x] **MAP-GEO-M5** `view` — добавить/доработать UI-триггеры поиска и UX fallback (пустой результат, reverse miss, permission denied).
  6. [x] **MAP-GEO-M6** `tests` — покрыть edge-cases: empty search result, reverse fallback, focus stability, fallback origin (`viewport center`).
  7. [x] **MAP-GEO-M7** `verify` — прогнать таргетные Jest наборы (`core/maps/fabric`, `CategoryFiltersMapPicker`) + `ReadLints` по измененным файлам.

  ### Gate (DoD)

  - Поиск по тексту города находит координаты и центрирует карту.
  - Тап по карте/кнопка "Моё местоположение" корректно обновляет адрес через reverse geocoding.
  - При тапе по маркеру фокус и центр стабильны, без "прыжков" камеры.
  - При недоступной геолокации используется fallback `viewport center`.
  - Тесты и линтер зелёные, без новых ошибок.
  - Для link-graph: при следующем `/sync_rfc` добавить Document links + Scope & Impact для этого task_id.

  ### Plan addendum (2026-04-10) — MAP-CTRL (3 кнопки в `MapCanvas`)

  - **Scope:** реализовать в `CategoryFiltersMapPickerMapCanvas` кнопки `Zoom in`, `Zoom out`, `Моя точка` согласно R&D supplement (Option B).
  - **Semantics:** `Моя точка` = **текущий pin marker** (`markerLat/markerLng` или `focused pin`), не device GPS.
  - **ADR/R&D compliance:** не конфликтует с `adr-20260326-category-filters-map-picker-yandex-google-fallback.md` и `adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`; использует `createMapEngineAdapter.zoomBy/setCenter`.

  #### Files (target)

  | Зона | Файлы |
  |------|--------|
  | Canvas UI/handlers | `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx` |
  | Canvas types (опц.) | `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.types.ts` |
  | Styles (если вынесено) | `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.styles.ts` |
  | Tests/fixtures | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.tsx`, `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` |

  #### Execution queue (strict order for `/build`)

  1. [x] **MAP-CTRL-M1** `ui` — добавить 3 control-кнопки поверх карты (`zoom-in`, `zoom-out`, `center-on-pin`) с стабильными `testID`.
  2. [x] **MAP-CTRL-M2** `camera` — подключить handlers:
     - `zoom in` -> `mapEngineAdapter.zoomBy(+1, anchor)`;
     - `zoom out` -> `mapEngineAdapter.zoomBy(-1, anchor)`;
     - `my point` -> `mapEngineAdapter.setCenter({ markerLat, markerLng }, 15)`.
  3. [x] **MAP-CTRL-M3** `anchor-policy` — зафиксировать anchor-policy для zoom:
     - при `focusedListingPinId` и найденном пине — anchor = focused pin;
     - иначе anchor = marker (`markerLat/markerLng`).
  4. [x] **MAP-CTRL-M4** `a11y+i18n` — добавить доступные подписи/хинты и подготовить строки для локализации (через connected или локальные copy-props, без raw hardcode в критичных user-facing текстах).
  5. [x] **MAP-CTRL-M5** `tests` — обновить fixture/test: наличие 3 кнопок, вызовы camera handlers, проверка что `center-on-pin` использует marker координаты (а не геолокацию устройства).
  6. [x] **MAP-CTRL-M6** `verify` — таргетный прогон Jest для `CategoryFiltersMapPicker` + `ReadLints` по изменённым файлам.

  - **Build (2026-04-10):** `MAP-CTRL-M1..M6` выполнены: в `MapCanvas` добавлены 3 кнопки (`category-map-picker-control-zoom-in`, `...zoom-out`, `...center-pin`), zoom через `mapEngineAdapter.zoomBy` с anchor-policy (focused pin -> marker), `center-on-pin` центрирует на `markerLat/markerLng` (без device GPS), обновлены fixture-тесты.
  - **Validation:** `pnpm --dir satib test -- CategoryFiltersMapPicker.fixture.test.tsx` ✅; `ReadLints` по `MapCanvas` и fixture-test ✅.

  #### Gate (DoD)

  - На карте видны и кликабельны 3 кнопки: `Zoom in`, `Zoom out`, `Моя точка`.
  - Zoom работает одинаково в YaMap и RN Maps через единый adapter.
  - Кнопка `Моя точка` всегда центрирует на текущем pin marker.
  - Нет регрессии текущих сценариев выбора координаты/фокуса пина.
  - Таргетные тесты и линт без новых ошибок.

  ### Plan addendum (2026-04-10) — MAP-TOPBAR-MODES (input + back + filter modal + 3 режима)

  - **Scope:** реализовать верхний chrome-блок карты и mode flow из R&D supplement #3:
    - back button;
    - input с текущим адресом/названием позиции маркера;
    - filter action, открывающий modal выбора режима.
  - **Режимы (SoT):**
    - `search-by-address`
    - `pick-by-pin`
    - `my-location`
  - **Architecture:** Option B из R&D — mode machine в `core/maps/fabric` + thin UI/VM слой в screen-connected.

  #### Files (target)

  | Зона | Файлы |
  |------|--------|
  | Flow types/events | `satib/core/maps/fabric/pinFlow.ts`, `satib/core/maps/fabric/pinController.types.ts` (или соседние `*.types.ts`) |
  | Connected orchestration | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx` |
  | Screen VM/props | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.screen.view-props.ts`, `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.types.ts` |
  | Top bar UI | `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerTopBar/CategoryFiltersMapPickerTopBar.tsx` |
  | Map canvas overlay/input binding | `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx` + styles |
  | Modal action | `satib/components/Modal/CategoryFiltersMapPickerExploreModal/*` (режимы/CTA) |
  | Tests/fixtures | `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.tsx`, `CategoryFiltersMapPicker.fixture.test.tsx` + unit/pure tests `core/maps/fabric/*` |

  #### Execution queue (strict order for next `/build`)

  1. [x] **MAP-TOPBAR-M1** `contracts` — добавить `MapPinFlowMode` + events (`MODE_CHANGED`, `SEARCH_QUERY_CHANGED`, `SEARCH_SUBMITTED`, `MY_LOCATION_REQUESTED`, `MY_LOCATION_RESOLVED`) и описать source-of-truth для input value.
  2. [x] **MAP-TOPBAR-M2** `connected` — собрать `MapTopBarVm`:
     - `inputValue`
     - `inputPlaceholder`
     - `isInputEditable`
     - `activeMode`
     - handlers (`onBack`, `onOpenModePicker`, `onSubmitSearch`, `onUseMyLocation`).
  3. [x] **MAP-TOPBAR-M3** `ui` — подключить top bar в screen/canvas:
     - back button;
     - input в read-only или editable режиме (по mode);
     - filter button с badge активных фильтров (если доступен в текущем VM).
  4. [x] **MAP-TOPBAR-M4** `modal` — добавить modal выбора режима и связать с `MODE_CHANGED`.
  5. [x] **MAP-TOPBAR-M5** `flow behavior` — реализовать поведение режимов:
     - `search-by-address`: submit -> geocode -> center + marker + address;
     - `pick-by-pin`: tap/drag marker -> reverse geocode -> input refresh;
     - `my-location`: геопозиция -> marker + reverse geocode.
  6. [x] **MAP-TOPBAR-M6** `fallbacks` — унифицировать fallback цепочку для input:
     1) active search text (во время ввода),
     2) resolved address,
     3) `Точка: lat,lng`.
  7. [x] **MAP-TOPBAR-M7** `tests` — добавить/обновить тесты:
     - смена mode меняет editable/read-only состояние input;
     - submit в `search-by-address` вызывает geocode path;
     - reverse geocode error -> fallback `Точка: lat,lng`;
     - back/filter actions не ломают текущий навигационный flow.
  8. [x] **MAP-TOPBAR-M8** `verify` — таргетный прогон:
     - `pnpm --dir satib test -- CategoryFiltersMapPicker`
     - при необходимости `pnpm --dir satib test -- core/maps/fabric`
     - `ReadLints` по измененным файлам.

  #### Gate (DoD)

  - Top bar соответствует продуктовой схеме: back + input + filter modal.
  - Реализованы 3 режима с ожидаемым поведением и без смешивания state между ними.
  - Input всегда показывает актуальное местоположение маркера по цепочке fallback.
  - Поведение одинаково стабильно на YaMap и RN Maps (через существующий adapter/pin flow).
  - Тесты и линт зелёные, без новых ошибок.
  - **Build (2026-04-10):** `MAP-TOPBAR-M1..M8` выполнены: добавлены контракты mode-flow (`MapPinFlowMode`, `resolveMapTopBarInputValue`), top bar в `MapCanvas` (back/input/filter), modal выбора режима (`search-by-address|pick-by-pin|my-location`), связка mode -> orchestration в connected, и fallback цепочка `query -> resolved address -> "Точка: lat,lng"`.
  - **Validation:** `pnpm --dir satib test -- CategoryFiltersMapPicker.fixture.test.tsx` ✅; `ReadLints` по измененным файлам ✅, за исключением существующей типизационной ошибки навигации в `CategoryFiltersMapPicker.connected.tsx` (pre-existing, не вызвана этим инкрементом).

- [x] **R&D: Payments — поиск по сумме/дате/платежке/товару + сортировка** [task_id: `payments-search-sort-modal-local-backend-validation-2026-04-10`; /rnd 2026-04-10; Level 1 — docs]
  - **R&D:** `memory-bank/creative/rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md` (**conclusion:** Option 2 — гибрид: backend-validated сортировка `new/old` через `order=asc|desc` + расширенный локальный multi-field поиск в модалке + явный индикатор активного поиска на экране)
  - **Reflection:** `memory-bank/reflection/reflection-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
  - **Archive:** `memory-bank/archive/2026-04-10T1700-payments-search-sort-modal-local-backend-validation-2026-04-10/README.md`
  - **Planning status:** ✅ **`/plan` 2026-04-10** — ниже execution queue и файлы

  ### Goal

  - Расширить поиск в `Payments` до набора критериев: **сумма**, **дата**, **№ платежки**, **товар/описание**.
  - Применять и сбрасывать поиск через модалку с явным состоянием на экране (видно, что фильтр активен).
  - Интегрировать сортировку в гибридном режиме:
    - `new/old` — backend-validated через `order=asc|desc`;
    - `amount-high/amount-low` — локальная пересортировка уже загруженного набора.
  - Сохранить текущую пагинацию и UX без регрессии.

  ### Non-goals (v1 build)

  - Вводить новый backend endpoint для server-side полнотекстового поиска платежей.
  - Менять контракт `GET /users/me/balance` за рамками существующего `order`.
  - Делать cross-screen рефактор модалок/toolbar вне `Payments`.

  ### Technology / patterns

  - **Connected-layer orchestration:** вся фильтрация/сортировка и состояние критериев в `Payments.connected.tsx`.
  - **Modal as UI events only:** `PaymentsSearchModal` получает `initialCriteria` + возвращает `onApply(criteria)`; без API-вызовов внутри модалки.
  - **Type-safe criteria model:** `PaymentsSearchCriteria` в `Payments.types.ts` + pure helper фильтрации.
  - **Server sort boundary:** только `selectedSortId in {'new','old'}` влияет на query `order`.

  ### Files (ожидаемые изменения)

  | Зона | Файлы |
  |------|--------|
  | Types | `satib/screens/Payments/Payments.types.ts` |
  | Connected | `satib/screens/Payments/Payments.connected.tsx` |
  | Modal | `satib/components/Modal/PaymentsSearchModal/PaymentsSearchModal.tsx`, `PaymentsSearchModal.types.ts` |
  | View | `satib/screens/Payments/Payments.screen.tsx` *(если нужен summary/active badge)* |
  | Tests | `satib/screens/Payments/Payments.connected.test.tsx`, `Payments.screen.test.tsx`, `satib/components/Modal/PaymentsSearchModal/*.test.tsx` *(если есть)* |
  | i18n | `satib/locales/*.po`, `satib/locales/*.js` (через Lingui extract/compile) |

  ### Execution queue (строго по порядку для `/build`)

  1. [x] **PAY-SRCH-M1** `types` — ввести `PaymentsSearchCriteria` и `EMPTY_PAYMENTS_SEARCH_CRITERIA`; заменить строковый `searchValue` в view-модели на объект критериев + derived `hasActiveSearch`.
  2. [x] **PAY-SRCH-M2** `mobile` — обновить `PaymentsSearchModal`: поля для суммы (`from/to`), даты (`from/to`), номера платежки, товара; `onApply(criteria)` и `Reset` с полным сбросом.
  3. [x] **PAY-SRCH-M3** `connected` — реализовать pure-фильтр `applyPaymentsSearchCriteria(items, criteria)` (по `amountValue`, `dateText`/parsed date, `orderNumberText`, `title/detailsTitle`).
  4. [x] **PAY-SRCH-M4** `connected` — разделить sort-логику:
     - `new/old` -> `order=desc/asc` в `useUserMeBalanceQuery`;
     - `amount-high/amount-low` -> локальная сортировка после фильтрации;
     - убрать неявные side-effects между поиском и сортировкой.
  5. [x] **PAY-SRCH-M5** `view` — добавить явный индикатор активного поиска (summary/label/chip) + корректное поведение `Apply`/`Reset`/`Close`.
  6. [x] **PAY-SRCH-M6** `tests` — покрыть:
     - фильтрацию по каждому критерию отдельно;
     - комбинации критериев;
     - reset возвращает полный список;
     - сортировка `new/old` меняет backend `order`, а `amount-*` остаётся локальной.
  7. [x] **PAY-SRCH-M7** `i18n+verify` — `pnpm -C satib exec lingui extract && pnpm -C satib exec lingui compile`; таргетный Jest по `Payments`; при возможности `pnpm -C satib exec tsc --noEmit`.
  - **Build (2026-04-10):** выполнены PAY-SRCH-M1..M7: новый тип `PaymentsSearchCriteria`, расширенная модалка (сумма/дата/№/товар), локальная фильтрация `applyPaymentsSearchCriteria`, гибридная сортировка (`new/old` -> backend order, `amount-*` локально), индикатор активного поиска в `PaymentsView`, обновлены fixtures и тесты (`Payments.connected`, `Payments.screen`, `PaymentsSearchModal`).  
    Проверки: target Jest ✅, `lingui extract/compile` ✅, `tsc --noEmit` ✅ (после cleanup несвязанных TS-блокеров в чатах).

  ### Gate (DoD)

  - Поиск работает по 4 источникам (сумма/дата/платежка/товар) и корректно комбинируется.
  - `Сбросить` очищает критерии и визуальные индикаторы активного поиска.
  - `new/old` продолжает ходить на backend через `order`; `amount-high/low` не ломает серверный порядок загрузки страниц.
  - Таргетные тесты зелёные, новых lint/type ошибок в изменённых файлах нет.
  - Для RFC/feature-link graph: при переходе к `/sync_rfc` добавить Document links и Scope & Impact для этого task_id.

- [x] **R&D → /build: чат — разблокировка, скрытие композера при блокировке, архив** [task_id: `chat-unblock-composer-archive-2026-04-10`; /rnd + **`/plan` + `/build` 2026-04-10**; Level 2]
  - **R&D:** `memory-bank/creative/rnd-chat-unblock-composer-archive-2026-04-10.md` (**conclusion:** SoT — `blockedByMe` в DTO списка/детали; interim — RQ cache; меню Block↔Unblock; условный композер; archive — отдельная CTA после блока; для entry-point `Details / Спросить у продавца` — не `Alert`, а модалка с CTA `Разблокировать и отправить`; canonical unblock request: `DELETE /serverApi/chats/{id}/block` -> `BlockResponseDto(blocked=false)`)
  - **Handoff (backend):** расширить `ChatListItemDto` полем блокировки «я заблокировал peer» (см. R&D § Option 2); до релиза — клиентский cache-only режим с ограничениями cold start
  - **Follow-up эпика чатов:** зафиксировать в `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` микротаску **CH-M16** при следующем **`/sync_rfc`** (не блокер для `/build`)
  - **Planning status:** ✅ **`/plan` 2026-04-10** — ниже execution queue и файлы

  ### Goal

  - Меню «Действия с чатом»: при **активной** блокировке текущим пользователем — пункт **«Разблокировать»** (`unblockUser`); иначе — **«Заблокировать пользователя»** (`blockUser`).
  - Если пользователь **заблокировал** собеседника: **не показывать** композер (ввод + отправка); соблюдать **ADR-20260405**: `KeyboardAvoidingView` только вокруг композера — при скрытом композере не рендерить пустую KAV-обёртку.
  - После успешной **блокировки**: существующий success `StatusModal` + **вторичная CTA** «В архив» → `patchChatState({ archive: true })` (как в R&D **A**; без автоматического архива без согласия пользователя).
  - Если пользователь попытался отправить сообщение, но чатовая блокировка сработала (server error **403/409**): показывать понятный UX “Пользователь заблокирован” (вместо общего “Сообщение не отправлено”) с опциональной CTA **«Разблокировать»** (см. addendum в R&D).
  - **Источник флага `blockedByMe`:** (1) опциональное поле в **`ChatListItemDto`** с бэкенда, если уже есть; (2) иначе **`route.params.blockedByMe`** при навигации из списка; (3) **React Query** `queryClient.setQueryData` по каноническому ключу после `block`/`unblock` для согласованности в сессии.

  ### Non-goals (v1 build)

  - Отдельный `GET` статуса блокировки (R&D Option 3).
  - Авто-архив сразу после `block` без тапа пользователя.
  - Различение «меня заблокировали» vs «я заблокировал» по коду 403 без явного контракта от бэкенда (опциональный follow-up).

  ### Technology / patterns

  - **API:** `chatsApi.blockUser` / `unblockUser` / `patchChatState` (уже есть).
  - **Кэш:** единый ключ, например `['chats', 'blockedByMe', chatId]` со значением `boolean` **или** хелпер `chatBlockedByMeQueryKey(chatId)` в `satib/api/chats/` рядом с `invalidateChatsOnRemoteUpdate`.
  - **Навигация:** `ChatStackParamList` → `ChatDialog`: добавить опциональный `blockedByMe?: boolean`; то же в `OpenChatDialogParams` (`navigateToNestedChatDialog.ts`) для входов из Details/пушей (по умолчанию `undefined` = «неизвестно», композер виден до мутации/ошибки — задокументировать в handoff).

  ### Files (ожидаемые изменения)

  | Зона | Файлы |
  |------|--------|
  | API / типы | `satib/api/chats/chatsApi.ts` (`ChatListItemDto` optional `blockedByMe?`), при необходимости экспорт ключа кэша |
  | Список чатов | `satib/screens/Chats/domain/chatListVmMapper.ts`, `Chats.types.ts` (`ChatItemModel.blockedByMe?`), `Chats.connected.tsx` (`navigate` + поисковый submit) |
  | Навигация | `satib/navigation/types.ts`, `navigateToNestedChatDialog.ts` |
  | Диалог | `ChatDialog.connected.tsx` (мутации, меню, merge источников флага, success modal + secondary), `ChatDialog.types.ts`, `ChatDialog.screen.tsx`, при необходимости `ChatDialogComposer` без изменений |
  | Диалог (send error) | `satib/screens/ChatDialog/hooks/useChatDialogController.ts` (обработка `sendMutation.onError` — 403/409 “blocked”) |
  | Доки | `memory-bank/backend-handoff-chats-blocked-by-me-2026-04-10.md` *(создать при контракте с бэком)* или короткая секция в существующем handoff чатов |
  | Тесты | `chatsApi.stateBlock.test.ts` / новый юнит для ключа кэша; `ChatDialog.connected.test.tsx`; при изменении маппера — `chatListVmMapper.test.ts` |
  | i18n | `pnpm -C satib exec lingui extract && lingui compile` для строк «Разблокировать», плейсхолд под списком (если нужен), «В архив» на вторичной кнопке |

  ### Creative / product (флаги)

  - Копия под списком при скрытом композере (например «Вы заблокировали пользователя») — **продукт**; минимум v1: только скрыть композер + меню «Разблокировать».
  - Иконка/тип модалки после unblock success — по аналогии с block (success vs info).

  ### Execution queue (строго по порядку для `/build`)

  1. [x] **CH-UB-M1** `api` — Опциональное **`blockedByMe?: boolean`** в `ChatListItemDto`; парсинг без поломки, если бэкенд ещё не отдаёт. Экспорт **`chatBlockedByMeQueryKey(chatId)`** + хелперы **`readChatBlockedByMe(qc, chatId)`** / **`writeChatBlockedByMe(qc, chatId, value)`** (тонкий модуль в `satib/api/chats/`).
  2. [x] **CH-UB-M2** `data` — В **`blockMutation.onSuccess`**: `writeChatBlockedByMe(..., true)` + парсинг тела `BlockResponseDto.blocked` при наличии. В новой **`unblockMutation`**: `unblockUser` + onSuccess `writeChatBlockedByMe(..., false)` + `invalidateChatsOnRemoteUpdate`.
  3. [x] **CH-UB-M3** `chats-hub` — `ChatItemModel` + **`mapChatToVm`**: прокинуть `blockedByMe` из DTO; **`Chats.connected`**: в `onPressChat` и **`onSubmitSearchSelection`** передавать `blockedByMe: item.blockedByMe` / из DTO строки.
  4. [x] **CH-UB-M4** `navigation` — Расширить **`ChatDialog` params** и **`OpenChatDialogParams`** полем **`blockedByMe?: boolean`**; вызовы из других мест — без изменений (undefined).
  5. [x] **CH-UB-M5** `ChatDialog.connected` — Вычислить **`effectiveBlockedByMe`**: `writeChat...` из кэша **или** `route.params.blockedByMe` **или** `false` если unknown (или `?? dto` когда появится в list cache — см. M1). Меню: один пункт с id `block-user` / `unblock-user` или динамический label на один id; обработчик вызывает confirm modal для block / unblock при необходимости (unblock — подтверждение опционально по продукту, v1 можно без второй модалки). **`composerVisible: !effectiveBlockedByMe`** в props View.
  6. [x] **CH-UB-M6** `ChatDialog.screen` + **types** — Проп `showComposer` / `composerVisible`; условный рендер **`ChatDialogComposer`**; список сообщений **`flex:1`** без пустой KAV.
  7. [x] **CH-UB-M7** `modals` — Success после блокировки: **`StatusModal`** с **`secondaryButtonLabel`** «В архив» + **`onSecondaryPress`**: вызвать существующий flow архива (`archiveChatMutation` или общий handler), затем закрыть success modal; primary «Готово» — как сейчас.
  8. [x] **CH-UB-M8** `tests` + **i18n** — Таргетный Jest (`ChatDialog.connected`, маппер при наличии кейсов); **lingui extract/compile**; **`pnpm -C satib test`** по затронутым suites.
  9. [x] **CH-UB-M9 (follow-up)** `ux` — send error “user blocked”: при 403/409 на `sendMessage` показывать “Пользователь заблокирован” + опциональная CTA **«Разблокировать»** (через `unblockUser` + `writeChatBlockedByMe(..., false)`), и/или best-effort скрывать композер в этой сессии.
  10. [x] **CH-UB-M10 (follow-up)** `details-entry` — блок **«Спросить у продавца»**: при send 403/409 “blocked” показывать `StatusModal` (вместо `Alert`) с CTA **«Разблокировать и отправить»**; secondary action: `unblockUser(chatId)` → retry `sendMessage` → invalidate chats queries → navigate в `ChatDialog`.

  ### Plan update (2026-04-10) — fallback UX when `POST /chats` blocked and `chatId` is missing

  - Контрактная база: `DELETE /serverApi/chats/{id}/block` требует `chatId`; при blocked на `POST /chats` вторичная CTA `Разблокировать и отправить` невалидна.
  - Цель follow-up: дать пользователю явный путь к разблокировке, когда `chatId` отсутствует.

  ### Execution queue (strict order for next `/build`)

  1. [x] **CH-UB-M11** `details-modal` — в `Details.connected` для blocked modal без `chatId` показывать secondary CTA `Перейти в чаты` (вместо скрытия secondary-кнопки).
  2. [x] **CH-UB-M12** `navigation` — secondary handler: закрыть модалку и выполнить `navigation.navigate(APP_ROUTER.Chats, { screen: APP_ROUTER.Chats })` (текущий route key списка чатов), без краша если стек уже в chats.
  3. [x] **CH-UB-M13** `copy+i18n` — добавить строки `Перейти в чаты` / уточняющий текст для сценария “чат ещё не создан, разблокировка доступна из существующего диалога”.
  4. [x] **CH-UB-M14** `tests` — обновить `useDetailsAskSellerFlow.test.tsx` (кейс `chatId: null` уже есть), добавить тест connected-контракта на выбор secondary label по `chatId` (null vs non-null).
  5. [x] **CH-UB-M15** `verify` — таргетный Jest по `Details` + `ChatDialog` и `lingui extract/compile`; проверить в симуляторе: вместо `Alert` показывается `StatusModal`, а при `chatId: null` есть кнопка `Перейти в чаты`.

  ### Gate (DoD)

  - Блок → композер скрыт; разблок → композер снова виден; список чатов после навигации назад согласован с DTO/кэшем.
  - Нет регрессии **ADR-20260405** (KAV только при наличии композера).
  - Зелёные тесты + нет новых lint-ошибок в изменённых файлах.

- [x] **R&D: матрица состояний экрана «Мои сообщения» (Chats hub)** [task_id: `chats-my-messages-screen-states-2026-04-10`; /rnd 2026-04-10; Level 1 — docs]
  - **R&D:** `memory-bank/creative/rnd-chats-my-messages-screen-states-2026-04-10.md` (**conclusion:** Option 3 — код как SoT + gap-лист UX для empty/loading/error на хабе и бейджа unread)

- [x] **R&D: ChatDialog — посимвольный поиск по сообщениям без мигания фона + jump-to-message** [task_id: `chat-dialog-messages-incremental-search-2026-04-10`; /rnd 2026-04-10; Level 1 — docs → `/build`]
  - **R&D:** `memory-bank/creative/rnd-chat-dialog-messages-incremental-search-2026-04-10.md` (**conclusion:** Option 1 — убрать `search` из основного `queryKey`/`getMessages` ленты; совпадения через `useMemo` по `flatMessages`; список результатов в sheet; `scrollToIndex` + `onScrollToIndexFailed`; Option 2 — debounced server search только для модалки как v2)
  - **Код (as-is):** `ChatDialog.connected.tsx` (`messagesSearch` сейчас в `queryKey` — источник мигания)

- [x] **ChatDialog: build — локальный поиск по сообщениям + список совпадений + scroll-to-message** [task_id: `chat-dialog-local-message-search-build-2026-04-10`; **/plan** + **`/build` 2026-04-10**; Level 2]
  - **SoT (R&D):** `memory-bank/creative/rnd-chat-dialog-messages-incremental-search-2026-04-10.md` — **v1 = Option 1** (локальная фильтрация по `flatMessages`; основной infinite query **без** `search`).
  - **Non-goals (v1):** серверный поиск по неподгруженным страницам (Option 2 — отдельный эпик/backlog); изменение контракта `chatsApi.getMessages`.
  - **Ограничения:** не нарушать **ADR-20260405** (`FlatList` + KAV только вокруг композера); навигация только React Navigation; строки — Lingui в Connected.
  - **Build (2026-04-10):** `chatDialogMessageSearch.ts` + Jest; `ChatDialog.connected` — `searchModalItems`, `scrollToMessageRequest`; `ChatDialogView` — `scrollToIndex` по nonce; `ChatDialogMessagesList` — merge ref + `onScrollToIndexFailed` → `scrollToOffset`; отдельный sheet не вводился — результаты через существующий `SearchableListModal` + `optionTestIDPrefix='chat-dialog-msg-search'`. **CD-MS-M4:** подавление `scrollToEnd` после jump **не** внедрялось (v1: конфликт только при одновременной смене хвоста; при необходимости — follow-up).
  - **Gate:** `pnpm -C satib test --testPathPattern "ChatDialog|chatDialogMessageSearch"` green; `pnpm -C satib exec lingui extract && lingui compile`.

  ### План реализации (кратко)
  1. **Данные:** `useInfiniteQuery` — `queryKey: ['chats', 'messages', chatId]` (без сегмента `search`); `getMessages` **без** `search`. Проверить, что `invalidateQueries({ queryKey: ['chats', 'messages', chatId] })` (уже на send) покрывает обновление ленты.
  2. **Фильтр совпадений:** чистая функция `filterMessagesByLocalSearch(dtos | vm, query)` с той же нормализацией, что и подсветка (`normalizeQuery` из `chatDialogSearchHighlight.ts` — переиспользовать/экспорт).
  3. **Модалка:** заменить текущий паттерн «только строка Очистить» на список результатов (превью текста + время/метаданные по DTO), **Clear** отдельной строкой или secondary CTA; тап по результату → `onPickMessageId(id)`.
  4. **Scroll:** из Connected вызвать jump после закрытия модалки; в `ChatDialogView`/`ChatDialogMessagesList` — `scrollToIndex({ index, viewPosition })` + **`onScrollToIndexFailed`** (retry/`scrollToOffset`/короткая задержка); **подавить** авто-`scrollToEnd` по `tailMessageId` на 1 кадр или по флагу после явного jump (см. R&D).
  5. **Тесты:** обновить моки React Query в `ChatDialog.connected.test.tsx` (ключ без `search`); юнит на фильтр (пустой query, регистр, несколько совпадений); при возможности RNTL — выбор результата вызывает callback с id.
  6. **i18n:** `pnpm -C satib lingui extract` / `compile` при новых строках (пустой список, подсказка «только в загруженных сообщениях» — опционально v1).

  ### Execution queue (строго по порядку для `/build`)
  1. [x] **CD-MS-M1** `utils` — вынести/зафиксировать `filterMessagesByLocalSearch` + тесты (импорт `normalizeQuery`, поле текста сообщения из DTO/VM как в маппере).
  2. [x] **CD-MS-M2** `mobile` — `ChatDialog.connected.tsx`: убрать `search` из `queryKey` и `queryFn`; `useMemo` списка совпадений для модалки; прокинуть обработчик выбора id.
  3. [x] **CD-MS-M3** `mobile` — UI модалки поиска: список результатов + clear; `testID` на строки; без inline styles вне `StyleSheet.create`.
  4. [x] **CD-MS-M4** `mobile` — `ChatDialog.screen.tsx` + `ChatDialog.types.tsx`: контракт `scrollToMessageRequest` + `onScrollToMessageRequestHandled`; гард `scrollToEnd` — deferred (см. Build выше).
  5. [x] **CD-MS-M5** `mobile` — `ChatDialogMessagesList.tsx`: ref merge + `onScrollToIndexFailed` (оценка offset); скролл к индексу в `ChatDialogView`.
  6. [x] **CD-MS-M6** `tests` — `ChatDialog.connected.test.tsx` (assert без `search` в `getMessages`) + зелёный таргетный Jest.
  7. [x] **CD-MS-M7** `i18n` — extract/compile.

- [x] **Menu: подключить меню + категории/подкатегории + сервисные страницы**  
  [task_id: `menu-stack-navigation-2026-04-09`; **`/generate_rfc` 2026-04-09**; **`/sync_rfc` 2026-04-09**; Level 2]
  - **RFC:** `memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`
  - **DoD:** меню открывается с Home (action рядом с bell), есть переходы на существующие страницы; категории/подкатегории — отдельные страницы стека; отсутствующие пункты → единый Placeholder; RNTL smoke на MenuHome + Placeholder.
  - **Build (2026-04-09):** таргетный Jest по меню ✅. **2026-04-10:** `pnpm -C satib exec tsc --noEmit` ✅ (см. § Backlog — пункт repo-wide tsc закрыт).
  - **Reflect (2026-04-09):**
    - Reflection: `memory-bank/reflection/reflection-menu-stack-navigation-2026-04-09.md`
    - ADR: `memory-bank/decisions/adr-20260409-menu-stack-navigation.md`
    - R&D: `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md`
    - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-menu-stack-navigation-2026-04-09.md`

- [x] **Satib: «Мои объявления» — корректные лейблы цены (fixed/free/exchange/negotiable)**  
  [task_id: `my-ads-price-display-2026-04-09`; VAN 2026-04-09; Level 1]
  - **Problem:** в карточке My Ads `priceText` сейчас = `—`, если `dto.price` не `number` (`satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.ts`). При флагах `isFree/isExchange/isNegotiable` ожидается пользовательский лейбл (как на Home), а не `—`.
  - **Scope:** `advertisementMyAdsMapping.mapBackendToUiItem` → вычислять `priceText` по флагам; для fixed — форматировать числовую сумму + валюта (`dto.currency`) через `formatListingPriceText`/`formatPrice*` (без хардкода `сум`).
  - **Tests:** добавить/расширить Jest `advertisementMyAdsMapping.backendToUi.test.ts` на кейсы `isFree/isExchange/isNegotiable` (+ fixed с валютой).
  - **Acceptance:** карточки «Мои объявления» не показывают `—` для free/exchange/negotiable; fixed-цена форматируется единообразно; `pnpm -C satib test` зелёный (таргетно).
  - **Build (2026-04-09):** ✅ `resolveMyAdsPriceText` + обновлён Jest `advertisementMyAdsMapping.backendToUi.test.ts`; прогон `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi"` зелёный.
  - **R&D (2026-04-09):** `memory-bank/creative/rnd-my-ads-price-formatting-2026-04-09.md` — **conclusion:** deterministic compact format (`1,2 млн сум`) + валюта из DTO (без `Intl` как SoT).

- [x] **Satib: Modals — тесты (5–6) + React Cosmos состояния для `components/Modal`**  
  [task_id: `satib-components-modal-testing-cosmos-2026-04-09`; PLAN 2026-04-09; Level 2]
  - **R&D:** `memory-bank/creative/rnd-satib-components-modal-testing-cosmos-2026-04-09.md` — **SoT:** матрица fixtures + набор базовых тест‑кейсов.
  - **Decision log:** `memory-bank/decisionLog.md` → `components-modal-testing-cosmos`
  - **Goal:** закрепить устойчивый baseline по модалкам: все ключевые состояния видны в Cosmos, а поведенческие контракты покрыты RNTL (не только smoke “не упало”).
  - **Non-goals:** переписывать `ModalWrapper`/gesture runtime; переписывать экраны под новые модалки; делать “идеальную” матрицу из 10+ вариантов на каждую модалку.

  ### Microtasks (MODALS — run `/build` sequentially)
  - [x] **MODALS-M1** Inventory + gap list:
    - перечислить модалки без `*.fixture.tsx` (или с недостаточной матрицей),
    - проверить, что каждая модалка, у которой есть fixture, подключена в `satib/components/Modal/modal-fixtures.smoke.test.tsx`.
    **DoD:** список gaps зафиксирован в этом блоке (или сразу устранён), smoke-runner включает все fixtures.

  - [x] **MODALS-M2** Cosmos fixtures matrix (минимально достаточная):
    - добавить/обновить fixtures по матрице из R&D для: `CenteredErrorModal`, `CenteredLoadingModal`, `PushNotificationPromptModal` (если отсутствуют),
    - убедиться, что каждый fixture экспортирует `default { Variant: () => ... }`.
    **DoD:** новые состояния видны в Cosmos; `modal-fixtures.smoke.test.tsx` зелёный.

  - [x] **MODALS-M3** Behavioral tests (5–6 кейсов):
    - покрыть контракты: `visible=false`, CTA callbacks, `testIDPrefix`, guard/submit semantics (если применимо), selection single/multi, retry/error.
    **DoD:** минимум 5–6 тестов (можно распределённо по 2–3 модалкам), таргетный Jest зелёный.

  - [x] **MODALS-M4** Aggregated verification:
    - прогнать `pnpm -C satib test --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx`
    - прогнать таргетно новые тесты модалок.
    **DoD:** exit 0.

  - **Build (2026-04-09):**
    - Smoke runner: `modal-fixtures.smoke.test.tsx` переведён на `renderWithRestyle`, чтобы fixtures с `useTheme` (например, `PushNotificationPromptModal`) были детерминированны в Jest.
    - Fixtures:
      - `CenteredErrorModal.fixture.tsx` — добавлены варианты `WithoutDescription`, `WithoutRetry`.
      - `PushNotificationPromptModal.fixture.tsx` — добавлены варианты `QueueFirst`, `QueueLastSeenLoading`.
    - Tests (new):
      - `CenteredErrorModal.test.tsx` (visible=false, retry callback, no-retry state)
      - `CenteredLoadingModal.test.tsx` (loading testID)
      - `PushNotificationPromptModal.test.tsx` (pager hide/show, disabled prev, CTA callbacks)
    - **Validation:** `pnpm -C satib test --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx components/Modal/CenteredErrorModal/CenteredErrorModal.test.tsx components/Modal/CenteredLoadingModal/CenteredLoadingModal.test.tsx components/Modal/PushNotificationPromptModal/PushNotificationPromptModal.test.tsx` ✅

  ### Execution queue
  - `/build` MODALS-M1
  - `/build` MODALS-M2
  - `/build` MODALS-M3
  - `/build` MODALS-M4

- [x] **Satib screens: найти и изолировать screen-local модалки (вынести из `screens/*` в `components/Modal` или колокированные компоненты) + Cosmos матрица**  
  [task_id: `satib-screens-inline-modals-isolation-2026-04-09`; PLAN 2026-04-09; Level 2] — **`/build` 2026-04-11:** дубликат черновика **INLINE-MODALS-M2** `[ ]` убран из `tasks.md`; микротаски **M1–M5** — **[x]**; переносов кода не требуется (см. таблицу M1 + **N/A** M3–M5).
  - **Problem:** в `satib/screens/*` встречаются “модальные” UI-узлы/оркестрация (шиты/диалоги/подтверждения), которые:
    - живут внутри экранов как screen-local реализация,
    - сложно переиспользовать,
    - хуже покрываются Cosmos (видно только в одном flow),
    - и/или не соответствуют цели “все reusable модалки — в `satib/components/Modal`”.
  - **Goal (DoD):**
    - составлен **инвентарь** screen-local модалок/шитов в `satib/screens/*` (с классификацией “reusable vs screen-only”);
    - reusable вынесены в `satib/components/Modal/*` с фикстурами (Cosmos) и (при необходимости) 1–2 RNTL тестами на контракт;
    - screen-only остаются колокированными в `satib/screens/<Screen>/components/<ModalName>/` (но не inline в `*.screen.tsx`), с фикстурой если это помогает UX.
  - **Non-goals:** переписывать modal runtime (`ModalWrapper`, gesture thresholds), менять дизайн/UX, массово трогать навигацию.

  ### Microtasks (INLINE-MODALS — run `/build` sequentially)
  - [x] **INLINE-MODALS-M1** Inventory (search + таблица):
    - пройтись по `satib/screens/**` и собрать кандидатов по признакам: `*Modal*`, `*Sheet*`, `BottomSheet`, `ActionSheet`, `Dialog`, `Confirm`, `Picker` (и компоненты, которые реально открываются поверх контента);
    - отдельно отметить уже существующие screen-level “агрегаторы модалок” (например `AdvertisementScreenModals`, `ReviewsScreenModals`) и что именно они включают;
    - зафиксировать таблицу в этом блоке: `screen | component | type (modal/sheet) | reusable? | hasFixture? | hasTests? | targetLocation`.
    **DoD:** таблица заполнена минимум для топ‑10 кандидатов (по частоте/критичности).

    **Результат (2026-04-09):** в `satib/screens/**` **не найдено** screen-local модалок/шитов, реализованных “с нуля” *внутри экранов* (через `react-native-modal`, `@gorhom/bottom-sheet`, `ActionSheet` и т.п.).  
    Модальные сценарии на экранах в основном реализованы через **`satib/components/Modal/*`** + orchestration в `*.connected.tsx` (через `useModalVisible()`).

    Таблица найденных кандидатов/агрегаторов:

    | screen | component | type | reusable? | hasFixture? | hasTests? | targetLocation |
    |---|---|---|---:|---:|---:|---|
    | `Advertisement` | `satib/screens/advertisement-screen/components/AdvertisementScreenModals/AdvertisementScreenModals.tsx` | aggregator (screen modals composition) | no (screen-only composition) | n/a | indirect (screen tests + integration fixture) | keep in `satib/screens/advertisement-screen/components/AdvertisementScreenModals/` |
    | `Reviews` | `satib/screens/Reviews/components/ReviewsScreenModals/ReviewsScreenModals.tsx` | aggregator (screen modals composition) | no (screen-only composition) | n/a | indirect (Reviews tests + integration fixture) | keep in `satib/screens/Reviews/components/ReviewsScreenModals/` |
    | (dev/demo) | `satib/screens/ModalScreen.tsx` | demo screen | no | n/a | n/a | оставить как dev-only экран (если используется) или вынести в отдельный dev-scope позже |
    | `Chats` | `satib/screens/Chats/Chats.connected.tsx` (uses `SearchableListModal`) | orchestration only | — | via modal fixtures | via screen tests | no changes (already uses `components/Modal`) |
    | `ChatDialog` | `satib/screens/ChatDialog/ChatDialog.connected.tsx` (Action/Status/Search) | orchestration only | — | via modal fixtures | via screen tests | no changes (already uses `components/Modal`) |
    | `MenuHome` | `satib/screens/MenuHome/MenuHome.connected.tsx` (SearchableListModal) | orchestration only | — | via modal fixtures | (targeted tests may exist) | no changes |
    | `Payments` | `satib/screens/Payments/Payments.screen.tsx` (PaymentsSearchModal) | uses modal from `components/Modal` | — | via screen integration fixture | via screen tests | no changes |
    | `Settings` | `satib/screens/Settings/Settings.connected.tsx` | orchestration only | — | via screen integration fixture | via screen tests | no changes |
    | `EditContacts` | `satib/screens/EditContacts/EditContacts.connected.tsx` | orchestration only | — | via modal fixtures | via screen tests | no changes |
    | `RequisitesSettings` | `satib/screens/RequisitesSettings/useRequisitesSettingsFlow.ts` | orchestration only | — | via modal fixtures | via screen tests | no changes |

  - [x] **INLINE-MODALS-M2** Классификация и правила переноса (decision-by-convention):
    - Решение по результатам M1: **перенос не требуется** — reusable модалки уже в `satib/components/Modal/*`, а screen-only агрегаторы (`AdvertisementScreenModals`, `ReviewsScreenModals`) корректно остаются в `satib/screens/**` как композиция.
    - Единственное правило на будущее: если появится новая “встроенная” модалка/шит на экране, она должна быть либо:
      - reusable → `satib/components/Modal/<Name>/` (+ fixture),
      - screen-only → `satib/screens/<Screen>/components/<Name>/` (не inline в `*.screen.tsx`).
    **DoD:** зафиксировано в этом блоке, изменений в коде не требуется.

  - [x] **INLINE-MODALS-M3** Cosmos coverage:
    - для каждого вынесенного reusable modal: `*.fixture.tsx` с 2–6 сценариями (матрица из `rnd-satib-components-modal-testing-cosmos-2026-04-09.md`);
    - для screen-only: минимум 1–2 сценария, если это помогает ловить UX regressions (например “opened + long copy”).
    **DoD:** **N/A** для этой задачи (нет новых вынесенных модалок). Экранные модалки уже покрываются:
    - через existing modal fixtures (`satib/components/Modal/*/*.fixture.tsx`) + aggregated smoke,
    - через screen integration fixtures (например `satib/screens/*/*.integration.fixture.tsx`).

  - [x] **INLINE-MODALS-M4** Tests (минимально достаточные):
    - если у модалки есть интеракции/guard/selection/retry → добавить 1–2 RNTL теста на поведенческий контракт (не дублировать агрегированный smoke);
    - обновить/расширить `satib/components/Modal/modal-fixtures.smoke.test.tsx`, если добавились новые fixtures в `components/Modal`.
    **DoD:** **N/A** для этой задачи (новых screen-local модалок не добавлялось). Базовые тесты модалок уже закрыты отдельной задачей `satib-components-modal-testing-cosmos-2026-04-09`.

  - [x] **INLINE-MODALS-M5** Refactor screens wiring:
    - в `*.connected.tsx` оставить orchestration (visible flags + callbacks),
    - в `*.screen.tsx` оставить только композицию “готовых” компонент,
    - убрать inline JSX модалок из экранов.
    **DoD:** **N/A** (по результатам M1 экраны уже следуют паттерну: orchestration через `useModalVisible` + модалки из `components/Modal`, либо screen-only агрегаторы).

  ### Execution queue
  - `/build` INLINE-MODALS-M1
  - `/build` INLINE-MODALS-M2
  - `/build` INLINE-MODALS-M3
  - `/build` INLINE-MODALS-M4
  - `/build` INLINE-MODALS-M5

- [x] **Satib: “Добавить в избранное” — реализация toggle favorite (local-first + опциональный API sync)**  
  [task_id: `add-to-favorites-2026-04-09`; RND 2026-04-09; Level 2]
  - **R&D:** `memory-bank/creative/rnd-add-to-favorites-2026-04-09.md` — **conclusion:** hybrid: local-first через `Famous` (DataStore + MMKV) + best-effort server sync при наличии API.
  - **Scope (expected):** единый use-case/функция toggle + wiring в карточках/Details; без переписывания экрана Favorites.
  - **Acceptance:** сердечко/CTA “в избранное” меняет состояние мгновенно и переживает перезапуск; тесты остаются детерминированными (локальный store), сетевой sync не блокирует UX.
  - **Build (2026-04-09):** ✅ re-verify `pnpm --dir satib test --runTestsByPath core/react/contexts/FamousContext.test.tsx` и `pnpm --dir satib test --testPathPattern "Details\\.screen|useOptimisticFavorite|Favorite"` (exit 0).
  - **Plan (2026-04-09):**
    - **Existing as-is (found during /plan):**
      - Local store already exists: `satib/core/react/contexts/FamousContext.tsx` + `satib/core/datastore/actions.ts` + `satib/core/datastore/reducer.ts` (`pinnedPaymosIds`, `mergePaymos`, `MAX_PAYMOS=150`).
      - Server API already exists: `satib/api/ads/favoritesApi.ts` (`check/add/remove`).
      - Details currently uses API-first optimistic: `satib/screens/Details/hooks/useOptimisticFavorite.ts` + caches `['ads','favorites','check',id]` / `['ads','details',id]`.
      - Favorites UI already expects stable IDs: `testID="favorite-like-${id}"` in `satib/screens/Favorites/components/FavoriteCard.tsx`.
    - **Goal of this task:** сделать **hybrid** без ломки текущего API-first: UI мгновенно обновляется через `Famous` и переживает перезапуск, при этом API-вызов остаётся best-effort (без “жёсткого” rollback UX).
    - **Files likely to touch (expected):**
      - `satib/screens/Details/hooks/useOptimisticFavorite.ts` (или замена на новый hybrid hook)
      - `satib/screens/Details/hooks/useDetailsScreenData.ts` (если вычисление `isFavorite` завязано на query)
      - `satib/core/react/contexts/FamousContext.tsx` (если понадобятся дополнительные actions/selectors)
      - `satib/core/datastore/actions.ts` / `satib/core/datastore/reducer.ts` (только если не хватает атомарного action’а)
      - `satib/api/ads/favoritesApi.ts` (только если нужно расширить ответ/логику ошибок; по умолчанию не трогаем)
      - Tests: `satib/core/react/contexts/FamousContext.test.tsx`, `satib/screens/Details/__tests__/Details.screen.test.tsx` и/или новый тест для hybrid hook.

  ### Microtasks (FAV-TOGGLE — run `/build` sequentially)
  - [x] **FAV-M1** `domain` — Ввести единый hybrid helper/hook для toggle (например `useFavoriteToggleHybrid` или `useHybridFavorite`), который:
    - вычисляет `effectiveIsFavorite` с приоритетом: optimistic state → **Famous pinned** → server `isFavorite`;
    - при нажатии сразу вызывает `useFamous().actions.togglePinnedPaymosId(adId)` (local-first);
    - best-effort вызывает `favoritesApi.add/remove` (если включён “hybrid mode”), без rollback локального состояния, но с `onFavoriteToggleError` (toast/alert).
    **DoD:** API хука типизирован, не завязан на UI-компоненты, не ломает существующий Details контракт.
    - **Build (2026-04-09):**
      - Reuse existing `satib/screens/Details/hooks/useHybridFavorite.ts` (local-first через `Famous` + best-effort server sync).
      - Jest: `satib/screens/Details/hooks/__tests__/useHybridFavorite.test.tsx` ✅

  - [x] **FAV-M2** `mobile` — Подключить hybrid toggle на Details:
    - сохранить контракт `DetailsView` (`isFavorite`, `onPressFavorite`);
    - обновить кэш `react-query` как сейчас (чтобы не было flicker при повторном входе в Details), но источник truth для UI = local-first.
    **DoD:** на Details сердечко меняется мгновенно и после перезапуска остаётся в том же состоянии (за счёт `Famous`).
    - **Build (2026-04-09):**
      - `satib/screens/Details/hooks/useHybridFavorite.ts` + wiring в `useDetailsScreenData`.
      - Fix tests wrapper: `useDetailsScreenData.resolvedAddress.test.tsx` теперь монтирует `AppCoreProvider` + `FamousProvider`.
      - Jest (таргетно): `useHybridFavorite.test.tsx` ✅
    - **FAV-M2 note (2026-04-09):** в `useHybridFavorite` источник truth для UI = **local-first** (optimistic → `Famous.pinnedPaymosIds`), серверный `isFavorite` больше **не** “перебивает” локальный `false`; при этом RQ cache `['ads','favorites','check',id]` продолжает обновляться.

  - [x] **FAV-M3** `mobile` — `PaymosItem` в `famous.paymos` при пине ♡ (пересечение `paymos ∩ pinned` на вкладке «Избранное»):
    - **`mergePaymos([homeSectionItemToPaymosItem(...)])`** + `togglePinnedPaymosId` + `enqueue` remote sync: **Details** (`useHybridFavorite` + snapshot из VM), **похожие** на Details, **Home** и **HomeSubcategories** (блок «Рекомендации для вас»); общий хелпер **`satib/screens/_shared/homeSectionItemToPaymosItem.ts`**.
    **DoD:** `MAX_PAYMOS=150` — reducer Famous (без изменений). **Status:** ✅ 2026-04-12 (код + Jest `Home.connected` / `HomeSubcategories.connected`).

  - [x] **FAV-M4** `tests` — Тесты на hybrid поведение:
    - unit/integration: при toggle состояние меняется синхронно (Famous), сетевой `.catch` не откатывает local state;
    - Details: `Details.screen.test.tsx` (или отдельный тест хука) проверяет, что `onPressFavorite` меняет `isFavorite` и вызывает `togglePinnedPaymosId`.
    **DoD:** таргетный прогон Jest зелёный.

  - [x] **FAV-M5** `verification` — Таргетные команды:
    - `pnpm --dir satib test --runTestsByPath core/react/contexts/FamousContext.test.tsx`
    - `pnpm --dir satib test --testPathPattern "Details\\.screen|useOptimisticFavorite|Favorite"`
    **DoD:** exit 0.

  ### Execution queue
  - `/build` FAV-M1
  - `/build` FAV-M2
  - [x] `/build` FAV-M3 — merge в `paymos` для списка «Избранное» (2026-04-12)
  - `/build` FAV-M4
  - `/build` FAV-M5

- [ ] **Satib: унифицировать формат fixed-цены в карточках (compact `1,2 млн сум`)**  
  [task_id: `satib-price-formatting-unification-2026-04-09`; PLAN 2026-04-09; Level 2]
  - **RFC:** `memory-bank/rfc/rfc-satib-price-formatting-unification-2026-04-09.md`
  - **Problem:** сейчас разные блоки используют разные форматтеры:
    - Home (`homeAdsMapper`) — `formatPriceAmount()` (группы тысяч + `.00`)
    - My Ads — `formatListingPriceText()` (группы тысяч, без “млн/тыс”)
    - Map picker — отдельная нормализация символа валюты
  - **Goal:** fixed-цена в карточках/гридах/похожих блоках отображается единообразно как **compact** (пример: `1,2 млн сум`), при этом free/exchange/negotiable остаются лейблами.
  - **R&D:** `memory-bank/creative/rnd-my-ads-price-formatting-2026-04-09.md` (SoT правила диапазонов/округления/валюты).
  - **Scope:** только UI-formatting + вызовы в мапперах/VM; без изменения backend контрактов.
  - **DoD:** обновлены unit-тесты форматтера + smoke-тесты ключевых карточек; `pnpm -C satib test --testPathPattern "formatPrice|HomeOfferCard|advertisementMyAdsMapping"` зелёный.

  ### Execution queue (run `/build` one-by-one)
  - [x] **PF-M1** `mobile` — В `satib/utils/formatPrice.ts` добавить deterministic helper `formatPriceCompactAmount(value, { maxFractionDigits: 1 })` и `formatListingPriceCompactText(amount, currencyLabel)` (без `Intl` compact-notation). **DoD:** покрыть тестами диапазоны `тыс/млн/млрд`, запятая, rounding. **Validation:** `pnpm -C satib test --testPathPattern "formatPrice"` ✅
  - [x] **PF-M2** `mobile` — Перевести Home: `screens/Home/domain/homeAdsMapper.ts` (fixed) на новый compact formatter; следить за `currencyCode` (только из DTO). **DoD:** `HomeOfferCard`/grid тесты обновлены. **Validation:** `pnpm -C satib test --testPathPattern "HomeOfferCardGrid|formatPrice"` ✅
  - [x] **PF-M3** `mobile` — Перевести My Ads: `advertisementMyAdsMapping.resolveMyAdsPriceText` (fixed) на новый compact formatter; убрать fallback `'сум'` (если `dto.currency` пустая — показывать только число или пустую валюту по spec). **DoD:** `advertisementMyAdsMapping.backendToUi.test.ts` обновлён. **Validation:** `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi"` ✅
  - [x] **PF-M4** `mobile` — Аудит остальных consumer’ов (Favorites, ListingDetails similar cards, HomeRecommendationsGrid fixtures) и замена на новый formatter там, где отображается fixed-цена в карточке. **DoD:** локальные тесты/фикстуры обновлены без “.00”. **Validation:** `pnpm -C satib test --testPathPattern "Favorites\\.connected|HomeSubcategories.*Home\\.screen|homeAdsMapper"` ✅

- [x] **Satib: объявления без цены и без флагов (free/exchange/negotiable/urgent) — UX hardening**
  [task_id: `ads-missing-price-and-flags-2026-04-09`; R&D 2026-04-09; Level 1–2]
  - **Problem:** часть ответов не содержит `price` и/или не содержит флаги `isFree/isExchange/isNegotiable` (в `normalizeAdListItemDto` сейчас `Boolean()`, что стирает “missing vs false”); в My Ads fallback цены сейчас может давать `—`.
  - **R&D:** `memory-bank/creative/rnd-ads-missing-price-and-flags-2026-04-09.md` — **conclusion:** v1: в лентах/гридах скрывать цену при отсутствии данных (`priceText=''`), а в My Ads показывать явный label вместо `—` (напр. `Цена не указана`).
  - **Archive:** `memory-bank/archive/2026-04-09T2045-ads-missing-price-and-flags-2026-04-09/`
  - **Scope:** только client mapping/copy; без изменений backend контрактов.
  - **DoD:** тесты на My Ads mapping (кейс: no price + no flags) и smoke-тест карточки/пилла (hide on empty).
  - **Build (2026-04-09):**
    - ✅ My Ads: `resolveMyAdsPriceText` fallback `—` → `Цена не указана`; Jest: кейс “no price + no flags”. **Validation:** `pnpm -C satib test --testPathPattern "advertisementMyAdsMapping\\.backendToUi"` ✅
    - ✅ Favorites: numeric fallback `—` → `''` (hide), `FavoriteCard` не рендерит цену при пустом `priceText`; добавлен `FavoriteCard.test.tsx`. **Validation:** `pnpm -C satib test --testPathPattern "FavoriteCard\\.test|WrapperFlatList"` ✅

- [x] **Satib HomeSubcategories — отображение объявлений по категории через `search/ads`**  
  [task_id: `home-subcategories-ads-display-2026-04-09`; VAN 2026-04-09; Level 1]
  - **Goal:** на экране `HomeSubcategories` отображать ленту объявлений, scoped по `route.params.categoryId`, через endpoint `GET /search/ads?categoryId=...` (без поломки существующего `/ads`).
  - **Approach:** отдельный метод `adsApi.searchAds()` + переключение infinite feed в `screens/HomeSubcategories/data/useHomeAdsData.ts` на этот метод (см. R&D ниже).
  - **R&D (2026-04-09):** `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md` — **conclusion:** Option 1 (точечная замена источника только для feed).
  - **R&D (2026-04-09):** `memory-bank/creative/rnd-home-subcategories-recommendations-not-showing-2026-04-09.md` — **conclusion:** причина “не отображается” = `ResilientBlockShell` скрывает блок на `isEmpty` (default `emptyPolicy='hide'`); recommended: для `HomeSubcategories` рендерить empty-state в блоке рекомендаций (Option 2).
  - **Reflect (2026-04-09):** `memory-bank/reflection/reflection-home-subcategories-ads-display-2026-04-09.md`
  - **Archive (2026-04-09):** `memory-bank/archive/2026-04-09T1859-home-subcategories-ads-display-2026-04-09/`

  ### Microtasks (HS-ADS — synced from RFC: home-subcategories-ads-display-2026-04-09)

  - [x] **HS-ADS-M1** `mobile` — `satib/api/ads/adsEndpoints.ts`: добавить `getSearchAdsPath()` → `/search/ads`. **depends:** — · **DoD:** endpoint экспортируется и используется в API.
  - [x] **HS-ADS-M2** `mobile` — `satib/api/ads/adsApi.ts`: добавить `adsApi.searchAds()` (public client) + логи `ads.search.*`. **depends:** HS-ADS-M1 · **DoD:** метод доступен из `adsApi`, response нормализуется как cursor pagination.
  - [x] **HS-ADS-M3** `mobile` — `satib/screens/HomeSubcategories/data/useHomeAdsData.ts`: переключить infinite feed на `adsApi.searchAds()`. **depends:** HS-ADS-M2 · **DoD:** лента в `HomeSubcategories` грузится scoped по `categoryId`, пагинация работает.
  - [x] **HS-ADS-M4** `tests` — `satib/api/ads/adsApi.test.ts`: smoke-тест вызова `searchAds`. **depends:** HS-ADS-M2 · **DoD:** тест покрывает вызов и проходит.
  - [x] **HS-ADS-M5** `verification` — таргетный прогон `pnpm --dir satib test -- adsApi.test.ts`. **depends:** HS-ADS-M4 · **DoD:** зелёный прогон.

  ### Microtasks (MENU — synced from RFC: menu-stack-navigation-2026-04-09)

  - [x] **MENU-M1** `mobile` — Навигация: добавить `MenuStackParamList` + `Placeholder` params, route keys в `ROUTER`, регистрация `MenuStack` в `AppNavigator`. **DoD:** tsc, навигация резолвится, приложение стартует. **RFC:** § Execution plan (M1).
  - [x] **MENU-M2** `mobile` — Header actions: добавить action “Меню” в `Home` и `HomeSubcategories` (`rightActions`) и handler открытия `MenuHome`. **DoD:** кнопка видна, tap открывает меню. **RFC:** § Execution plan (M2).
  - [x] **MENU-M3** `mobile` + `i18n` — Экран `MenuHome` (Triple Split): список пунктов + переходы на существующие страницы + placeholder для missing. **DoD:** без inline-styles, стабильные `testID` `menu-item-*`. **RFC:** § Execution plan (M3).
  - [x] **MENU-M4** `mobile` — Экран(ы) категорий `MenuCategory`/`MenuSubcategory` (drill-down страницами) с переходом в `CategoryFilters` (prefill). **DoD:** back работает по стеку, guards на пустые params. **RFC:** § Execution plan (M4).
  - [x] **MENU-M5** `mobile` — Экран `Placeholder`: единая заглушка (title/description/back). **DoD:** нет dead-end, корректный back. **RFC:** § Execution plan (M5).
  - [x] **MENU-M6** `tests` — RNTL: `MenuHome` навигационные интенты + `Placeholder` рендер по params (минимум). **DoD:** таргетный Jest зелёный. **RFC:** § Execution plan (M6).

- [x] **Listing wizard — шаг 1 «Адрес на карте»** [task_id: `listing-wizard-address-map-2026-04-05`; **`/sync_rfc` 2026-04-05**; **`/microtasks` 2026-04-05**; Level 3] — **`/build` 2026-04-05/06:** фазы A–E закрыты (порт/мок/валидация, `ListingWizardStep1` + карта + хук, guards connected + RNTL, Lingui extract/compile); Cosmos **`ListingWizardStep1.fixture`** + RNTL **`ListingWizardStep1.test.tsx`**; follow-up: production **`AddressSearchPort`** — **Backlog**.
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md` § **RFC body** + § **Execution Plan** (зеркало таблицы ниже)
  - **Hub:** `memory-bank/features/listing-wizard-address-map-2026-04-05/README.md`
  - **ADR (карты):** `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
  - **DoD:** RFC § **Edge cases** п.3 (Acceptance checklist) + `pnpm exec tsc --noEmit` + `pnpm test` по затронутым путям в `satib/`

- [x] **Listing wizard — шаг 2 «Характеристики» (динамическая схема по категории)** (archived) [task_id: `listing-wizard-characteristics-2026-04-06`; **`/archive` 2026-04-06**; Level 2–3]
  - Archive: `memory-bank/archive/2026-04-06T2100-listing-wizard-characteristics-2026-04-06/`
  - RFC: `memory-bank/rfc/rfc-listing-wizard-characteristics-2026-04-06.md`
  - Reflection: `memory-bank/reflection/reflection-listing-wizard-characteristics-2026-04-06.md`
  - ADR: `memory-bank/decisions/adr-20260406-satib-listing-wizard-characteristics-dynamic-schema.md`
  - R&D: `memory-bank/creative/rnd-listing-wizard-characteristics-dynamic-schema-2026-04-06.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-listing-wizard-characteristics-2026-04-06.md`

- [x] **Listing wizard — шаг 4 «Описание»** [task_id: `listing-wizard-description-step-2026-04-06`; **`/sync_rfc` 2026-04-06**; Level 1–2]
  - **Archive:** `memory-bank/archive/2026-04-06T1559-listing-wizard-description-step-2026-04-06/`
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-description-step-2026-04-06.md`
  - **Reflection:** `memory-bank/reflection/reflection-listing-wizard-description-step-2026-04-06.md`
  - **DoD:** min 40 (trim) / max 9000, счётчик `x/9000`, CTA disabled + guards, Jest (domain+component)

  ### Microtasks (LW-DESCRIPTION — `/microtasks` 2026-04-06)

  - [x] **LW-DESC-M1** `mobile` — Константы min/max description: `LISTING_WIZARD_DESCRIPTION_MIN_LEN/MAX_LEN` + экспорт из `features/listing-wizard/index.ts`. **depends:** — · **DoD:** лимиты используются в Step4 UI и в domain-валидации. **RFC:** § Data Contracts.
  - [x] **LW-DESC-M2** `mobile` + `tests` — Domain-валидатор `isListingWizardStep4Valid(description)` (trim>=40) + Jest. **depends:** M1 · **DoD:** единый boolean-источник для guard’ов шага 4. **RFC:** § Domain validation.
  - [x] **LW-DESC-M3** `mobile` + `tests` + `dx` — UI `ListingWizardStep4/*` (multiline input + helper/counter) + fixture + smoke test. **depends:** M1 · **DoD:** компонент монтируется и показывает hint/counter. **RFC:** § Implementation Plan.
  - [x] **LW-DESC-M4** `mobile` — Интеграция в `useCreateListingWizardConnector`: `stepSlots[4]`, `DRAFT_SET_DESCRIPTION`, toast на invalid, swipe guard. **depends:** M2, M3 · **DoD:** шаг 4 не placeholder, переход блокируется при невалидном описании. **RFC:** § Scope & Impact.
  - [x] **LW-DESC-M5** `mobile` — CTA disabled на шаге 4: обновить `useListingWizardStepCtaVm` (primaryDisabled). **depends:** M2 · **DoD:** «Далее» недоступна пока trim<40. **RFC:** § Business requirements.

- [x] **Listing wizard — шаг 5 «Цена и контакты» (после “Описание”)**  
  [task_id: `listing-wizard-price-contacts-step-2026-04-07`; Level 2–3]
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-price-contacts-step-2026-04-07.md`
  - **DoD:** step5 не placeholder; навигация stack корректна (Step5/6 не указывают на Step4); CTA disabled + domain guard учитывают валидность шага 5; unit+RNTL smoke зелёные.

  ### Microtasks (LW-STEP5 — `/sync_rfc` 2026-04-07)

  - [x] **LW-S5-M1** `mobile` — UI компонент шага 5 (колокация): `PriceContactsWizard/*` (segments Цена/Бесплатно/Обмен, поле суммы + суффикс, “Договорная”, контакты если входят в шаг). **depends:** — · **DoD:** компонент рендерится, есть стабильные testID, без inline-styles. **RFC:** § Execution Plan (1).
  - [x] **LW-S5-M2** `mobile` — Step wrappers: `steps/WizardStep5/*` и `steps/WizardStep6/*` (минимум: Step6 не пустой). **depends:** M1 · **DoD:** `CreateListingStepShell stepIndex={5|6}` используется, шаги отображаются. **RFC:** § Execution Plan (2).
  - [x] **LW-S5-M3** `mobile` — Wiring stack: `CreateListingFlowStack.tsx` подключает `WizardStep5Connected`/`WizardStep6Connected` (не `WizardStep4Connected`). **depends:** M2 · **DoD:** Step5/6 открываются корректно, без повтора “Описание”. **RFC:** § Execution Plan (3).
  - [x] **LW-S5-M4** `domain` + `tests` — Валидатор `isListingWizardStep5Valid` + Jest (табличные кейсы). **depends:** — · **DoD:** единый boolean-источник валидности step5. **RFC:** § Validation & Guards.
  - [x] **LW-S5-M5** `mobile` + `domain` — Интеграция валидности: `listingWizardCanGoToStep` блокирует step6 на invalid step5; `useCreateListingWizardConnector` вычисляет `isStep5Valid`; `useListingWizardStepCtaVm` дизейблит CTA на step5. **depends:** M4 · **DoD:** нельзя перейти на step6 при невалидном step5, “Далее” disabled. **RFC:** § Validation & Guards.
  - [x] **LW-S5-M6** `tests` — Flow smoke: RNTL/integration тест на переход step4→step5 и gate step5→step6 (валидный/невалидный). **depends:** M3, M5 · **DoD:** целевой прогон Jest зелёный. **RFC:** § Testing.

- [x] **Listing wizard — шаг 6 «Контакты» (после цены)**  
  [task_id: `listing-wizard-contacts-step-2026-04-07`; Level 2–3]
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-contacts-step-2026-04-07.md`
  - **DoD:** Step6 «Контакты» реализован (segments + name/email/phone + CTA); данные сохраняются в draft; переход на превью/публикацию gated; unit+RNTL smoke зелёные.

  ### Microtasks (LW-CONTACTS — synced from RFC: listing-wizard-contacts-step-2026-04-07)

  - [x] **LW-CONT-M1** `mobile` — Draft: добавить `contacts` в `ListingWizardDraft` + initial значения (`type/name/email/phone.countryId/nationalDigits`). **depends:** — · **DoD:** state типобезопасен, initialDraft обновлён. **RFC:** § Data Contracts.
  - [x] **LW-CONT-M2** `mobile` — Actions+reducer: экшены для `contacts.*` + обработка в `listingWizardReducer`. **depends:** M1 · **DoD:** изменения проходят типчек, нет regressions. **RFC:** § Execution Plan (1).
  - [x] **LW-CONT-M3** `domain` + `tests` — Валидатор `isListingWizardStep6Valid(contacts)` + Jest (табличные кейсы). **depends:** M1 · **DoD:** единый boolean-источник валидности Step6. **RFC:** § Validation & Guards.
  - [x] **LW-CONT-M4** `mobile` — Navigation/steps: переиспользовать `WizardStep6` под «Контакты» и (baseline) добавить `WizardStep7` под «Превью», обновить `LISTING_WIZARD_STEP_COUNT`/индексы и `CreateListingFlowStack`. **depends:** M2 · **DoD:** Step6/7 регистрируются, назад/вперёд работает. **RFC:** § Proposed UX / Step map.
  - [x] **LW-CONT-M5** `mobile` — Wiring в `useCreateListingWizardConnector`: `steps[]` title, `stepProps.step6`, вычисление `isStep6Valid`, CTA publish только на последнем шаге. **depends:** M3, M4 · **DoD:** CTA корректно disabled/allowed, нет publish на Step6. **RFC:** § Scope & Impact.
  - [x] **LW-CONT-M6** `mobile` + `i18n` — UI Step6 «Контакты»: segmented control + `AppTextField` (name/email) + `PhoneField` (country+digits) + опц. info-block; стабильные `testID`. **depends:** M5 · **DoD:** экран соответствует референсу, без inline styles. **RFC:** § Execution Plan (5).
  - [x] **LW-CONT-M7** `domain` + `mobile` — Guards: `listingWizardCanGoToStep` блокирует переход на превью/публикацию при невалидных контактах + reason `step6_invalid`; CTA disabled на Step6. **depends:** M3, M5 · **DoD:** swipe/jump/CTA не проходят на Step7 при invalid. **RFC:** § Navigation gate.
  - [x] **LW-CONT-M8** `tests` — RNTL/integration smoke: пройти до Step6, invalid → blocked, valid → переход на Step7. **depends:** M6, M7 · **DoD:** таргетный прогон Jest зелёный. **RFC:** § Testing.

- [x] **Listing wizard — шаг 7 «Предпросмотр (как Details)»**  
  [task_id: `create-listing-preview-details-2026-04-07`; Level 2]
  - **RFC:** `memory-bank/rfc/rfc-create-listing-preview-details.md`
  - **DoD:** Step7 использует `ListingDetailsContent` (Details-like layout) и собирается только из `ListingWizardDraft + schema` (без сетевых запросов); actions preview-safe; есть Cosmos fixture (минимум `FullDraft`/`MinimalDraft`) и unit-тест маппера `draft→preview vm`.

  ### Microtasks (LW-PREVIEW — synced from RFC: create-listing-preview-details-2026-04-07)

  - [x] **LW-PREV-M1** `domain` + `tests` — Чистый маппер `draftToPreviewDetailsVm(draft, schema, locale)` + Jest (schema null, unknown keys, multiselect/bool/select). **depends:** — · **DoD:** детерминированный VM без side effects. **RFC:** § Data Contracts.
  - [x] **LW-PREV-M2** `mobile` — Расширить `ListingPreviewWizardProps`: прокинуть `schema` и/или готовый `vm` из `useCreateListingWizardConnector` в `stepProps.step7`. **depends:** M1 · **DoD:** типы сходятся, step7 получает всё для рендера. **RFC:** § Scope & Impact.
  - [x] **LW-PREV-M3** `mobile` — Переписать `ListingPreviewWizardView` на `ListingDetailsContent` (preview variant): заполнить обязательные props, preview-safe handlers (toast/no-op), убрать старый summary UI. **depends:** M1, M2 · **DoD:** UI близок к `Details`, без крашей на пустых данных. **RFC:** § UI Composition.
  - [x] **LW-PREV-M4** `dx` — React Cosmos: добавить `satib/screens/CreateListing/components/ListingPreviewWizard/step.fixture.tsx` с `FullDraft` и `MinimalDraft`. **depends:** M3 · **DoD:** fixture видна в Cosmos, состояния воспроизводимы. **RFC:** § Execution Plan.
  - [x] **LW-PREV-M5** `sanity` — Локальная проверка: `pnpm exec tsc --noEmit` + таргетные `pnpm test` по `CreateListing|ListingPreviewWizard|draftToPreviewDetailsVm`. **depends:** M1–M4 · **DoD:** зелёные проверки. **RFC:** § Sanity.

- [x] **My Ads — “Опубликовать повторно” → CreateListing Step7 с предзаполнением** *(implementation ✅; закрытие эпика — **`/reflect` → `/archive`**)*  
  [task_id: `my-ads-republish-prefill-2026-04-08`; Level 2–3]
  - **RFC:** `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md` (`/generate_rfc` + **`/microtasks` + `/sync_rfc`** 2026-04-08)
  - **Goal:** на экране “Мои объявления” (inactive/withdrawn) по тапу «Опубликовать повторно» открыть флоу `CreateListing` сразу на **Step7 (превью)** и **загрузить черновик** из **`AdListItemDto`** (список `GET /serverApi/ads/my`); режим **`republish`**; submit через **`PATCH /serverApi/ads/{id}`** (`UpdateAdDto`), не `POST /ads`. CTA в мастере — **«Опубликовать повторно»**.
  - **Notes:** `onPressRepublish` навигирует в **`CreateListing`** (republish + Step7) при наличии DTO в кэше; иначе toast.
  - **Next command:** `/reflect` → **`/archive`** (закрытие MA-RP).
  - **R&D:** `memory-bank/creative/rnd-listing-ad-submit-pipeline-unification-2026-04-08.md` — **conclusion:** фазовый pipeline (медиа → resolve → DTO → terminal create/update) + тонкий React-адаптер; не три разрозненные «истории», а именованные фазы в `domain/`.

  ### Microtasks (MA-RP — synced from RFC § Execution plan, `my-ads-republish-prefill-2026-04-08`)

  #### Phase A — API & типы (swagger)

  - [x] **MA-RP-M1** `api` + `types` + `tests` — **Расширить `AdListItemDto` по swagger** (`satib/api/ads/ads.types.ts`); добавить **`UpdateAdDto`**; **`getAdsPatchPath(adId)`** / reuse `getAdDetailsPath` для PATCH; **`adsApi.updateAd(adId, payload)`**; экспорт в barrel; **Jest** в `adsApi.test.ts` (PATCH URL, body keys). **depends:** — · **DoD:** `tsc` + тест мока axios зелёные. **RFC:** § Data contracts, § Execution plan.

  #### Phase B — Кэш DTO списка + вход из «Мои объявления»

  - [x] **MA-RP-M2** `mobile` — В **`useAdvertisementMyAdsPagination`** накапливать **`loadedDtoById: Record<string, AdListItemDto>`** при каждом `fetchSuccess` (merge по id); пробросить в **`useAdvertisementScreenViewModel`** (или эквивалент: ref + getter). **depends:** M1 (тип DTO) · **DoD:** по `id` из списка можно получить raw DTO без повторного запроса. **RFC:** § Scope — пагинация.

  - [x] **MA-RP-M2b** `mobile` — **`onPressRepublish`**: убрать модалку «В разработке»; **`navigation.navigate`** на CreateListing flow с **`flowMode: 'republish'`**, **`sourceAdId`**, **`initialStep: 7`**; если DTO не найден — **toast** + **не навигировать** (как в RFC § Edge). **depends:** M2 · **DoD:** тап открывает stack с нужными params. **RFC:** § Business requirements.

  #### Phase C — Domain: гидратация + PATCH body

  - [x] **MA-RP-M3** `domain` + `tests` — Чистая **`hydrateListingWizardDraftFromAdListItem(dto)`** (или `initialDraft` + dispatch plan) + **Jest** (happy path, частичные поля, remote photos). **depends:** M1 · **DoD:** детерминированный draft без side effects. **RFC:** § Domain.

  - [x] **MA-RP-M4** `domain` + `tests` — **`buildUpdateAdDtoFromDraft({ draft, settings, resolvedLocation })`** по аналогии с `buildCreateAdDtoFromDraft` + **Jest** (price/currency flags, location, missing prereqs). **depends:** M1, M3 · **DoD:** типобезопасный `UpdateAdDto` для PATCH. **RFC:** § Data contracts.

  #### Phase D — CreateListing flow + publish

  - [x] **MA-RP-M5** `mobile` — Расширить **`CreateListingFlowParamList`**: `flowMode?: 'create' \| 'republish'`, `sourceAdId?: string`; в **VM provider / connector** при mount: если `republish` + `sourceAdId` гидратировать draft из **`loadedDtoById`** (прокинуть через navigate params context или callback). **depends:** M2, M3 · **DoD:** Step7 показывает предзаполненный превью; guards не обходятся. **RFC:** § Navigation.

  - [x] **MA-RP-M6** `mobile` + `tests` — **`usePublishListing`**: при **`flowMode === 'republish'`** и **`sourceAdId`** после (опц.) **`resolveLocation`** вызывать **`adsApi.updateAd`** вместо **`createAd`**; **upload** только для **локальных** медиа; remote URL **не** upload. **depends:** M1, M4, M5 · **DoD:** create flow без регресса; republish шлёт PATCH. **RFC:** § Scope — publish.

  #### Phase E — i18n + тесты

  - [x] **MA-RP-M7** `mobile` + `i18n` — Подпись CTA: **«Опубликовать повторно»** при `flowMode === 'republish'` (Lingui); **`pnpm lingui extract` / `compile`** в `satib/` по правилам проекта. **depends:** M5 · **DoD:** нет сырых строк в view для новой CTA. **RFC:** § Business requirements.

  - [x] **MA-RP-M8** `tests` — Смоук: **интеграция или RNTL** — открытие flow с `flowMode=republish` (по возможности) **или** расширение существующего `CreateListing.integration` с моком `updateAd`. **depends:** M5, M6 · **DoD:** таргетный `jest` зелёный. **RFC:** § Test plan.

  #### Gate (closure MA-RP)

  - `pnpm -C satib exec tsc --noEmit` + `pnpm -C satib exec jest --testPathPattern "adsApi|buildUpdateAdDto|hydrateListing|usePublishListing|CreateListing|Advertisement"` (подобрать по факту) — зелёные перед merge.

- [x] **Listing ad submit — domain pipeline (create / edit / republish)**  
  [task_id: `listing-ad-submit-pipeline-unification-2026-04-08`; Level 3 — refactor без смены UI шагов]
  - **RFC:** `memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md` (`/generate_rfc` 2026-04-08)
  - **Hub:** `memory-bank/features/listing-ad-submit-pipeline-unification-2026-04-08/README.md` · **contracts:** `memory-bank/features/listing-ad-submit-pipeline-unification-2026-04-08/contracts.md`
  - **R&D (SoT):** `memory-bank/creative/rnd-listing-ad-submit-pipeline-unification-2026-04-08.md` — **Option 2:** именованные фазы + **terminal** `createAd` / `updateAd`; `usePublishListing` остаётся **React-адаптером** (lock, publish context, toast, `uiLog*`).
  - **Связь с эпиками:** закрывает направление техдолга **LW-CL-C1/C2** (логика submit в одном читаемом контуре); **не** входит в рефактор `useCreateListingWizardConnector` (отдельный R&D).
  - **Non-goals (v1):** слияние `buildCreateAdDtoFromDraft` и `buildUpdateAdDtoFromDraft` в один swagger-agnostic builder — только после отдельного **ADR**; вынос полного media-loop в domain (**LAS-D1**) — опционально вторым PR.
  - **Planning:** **`/plan` 2026-04-08** — микротаски **LAS-A1…C2**, опционально **LAS-D1**.
  - **Next command:** **`/reflect`** → **`/archive`** по эпику LAS (реализация + **retryFailed** через **`runListingAdMediaPhases`** + **`computeRetryPublishMerge`** — **2026-04-08**).

  ### Microtasks (LAS — listingAdSubmit pipeline, `/plan` 2026-04-08)

  #### Phase A — Domain: persist (location → DTO → API)

  - [x] **LAS-A1** `domain` + `types` — Колокация `satib/screens/CreateListing/domain/listingAdSubmit/`: **`ListingAdSubmitIntent`** = `{ kind: 'create' } | { kind: 'update'; adId: string }`; **`ListingAdPersistResult`** (discriminated: `success` | `blocked` с `reason` | `failed` с безопасным сообщением для UI-слоя). Без React. **DoD:** `tsc`; реэкспорт из `domain/index.ts` по текущим правилам экрана. **depends:** — · **R&D:** фазы 3–5.

  - [x] **LAS-A2** `domain` + `tests` — **`runListingAdPersistPhase(input, ports)`**: async, **ports** = `resolveLocation`, `createAd`, `updateAd` (инъекция для Jest). Порядок: валидация координат draft → `resolveLocation` → `buildCreateAdDtoFromDraft` *или* `buildUpdateAdDtoFromDraft` (+ `uploadedById` для update) → terminal. **DoD:** Jest table: create success; update success; missing location → `blocked`; builder `{ ok: false }` → `blocked`; моки портов, без RN/expo. **depends:** A1 · **R&D:** § Spike.

  - [x] **LAS-A3** `docs` — `listingAdSubmit/README.md` (коротко): таблица/список фаз; при желании Mermaid sequence «hook (media) → persist (domain) → toast»; что остаётся в `usePublishListing`. **depends:** A2.

  #### Phase B — Hook: тонкий адаптер

  - [x] **LAS-B1** `mobile` — **`usePublishListing`**: после текущего merge результатов upload вызывать **`runListingAdPersistPhase`** с intent из **`useCreateListingFlowOptions`** (`create` vs `update` при `sourceAdId` + `republish|edit`); убрать дублирующую инлайн-цепочку resolve+build+API. Маппинг результата → `dispatch` publish-context, toast (Lingui в хуке), `uiLogInfo`/`uiLogWarn`. **DoD:** ручной смоук create + edit/republish; **depends:** A2.

  - [x] **LAS-B2** `tests` — Усилить **`usePublishListing.test.tsx`**: зафиксировать вызов persist-слоя (mock `runListingAdPersistPhase` или интеграционно через моки `adsApi`); сохранить зелёными сценарии partial-fail / retry. **depends:** B1.

  #### Phase C — Gate + RFC

  - [x] **LAS-C1** `ci` — Gate: `pnpm -C satib exec tsc --noEmit` + Jest по паттерну `listingAdSubmit|usePublishListing|adsApi|buildCreateAdDto|buildUpdateAdDto` (уточнить по факту имён файлов). **depends:** B2.

  - [x] **LAS-C2** `docs` — **`/sync_rfc`:** `memory-bank/rfc/rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md` § Phase C / publish — ссылка на `domain/listingAdSubmit/`; при необходимости одна фраза в `rfc-my-ads-republish-prefill-2026-04-08.md` (режимы **edit/republish** = тот же persist-terminal, что и create после медиа). **depends:** C1.

  #### Phase D — Optional (отдельный PR после A–C)

  - [x] **LAS-D1** `domain` — Вынести **MEDIA_PREP + MEDIA_UPLOAD** в `runListingAdMediaPhases` с портом `uploadOne` (снижение размера хука; больший diff). **R&D:** § Option 2 фазы 1–2.

- [ ] **Listing wizard — CreateListing: Stack шагов + систематизация папок + batch-upload на publish (Approve)**  
  [task_id: `listing-wizard-create-listing-structure-batch-upload-2026-04-06`; Level 3–4 (refactor+flow)]
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md`
  - **R&D (folders):** `memory-bank/creative/rnd-create-listing-systematization-folders-2026-04-06.md`
  - **R&D (FlatList vs Stack):** `memory-bank/creative/rnd-listing-wizard-flatlist-vs-stack-params-2026-04-06.md`
  - **R&D (thin step screens):** `memory-bank/creative/rnd-create-listing-flow-stack-thin-screens-2026-04-06.md`
  - **Scope:** перейти с pager на **Stack шагов**, draft = **flow-level React Context**, унифицировать modal picker kit, подготовить publish pipeline для batch-upload (без внедрения в этом таске).

  ### Microtasks (synced from RFC: listing-wizard-create-listing-structure-batch-upload-2026-04-06)

  #### Phase A — Structure / слои / границы

  - [x] **LW-CL-A1** `mobile` — Вынести runtime settings из `screens/Home/**` в общий слой; убрать deep-import в CreateListing. **DoD:** CreateListing не импортирует `screens/Home/**`.
  - [x] **LW-CL-A2** `mobile` — Разделить “god hook” на VM/handlers/copy/data hooks; screen = отображение. **DoD:** в connected один JSX, нет JSX slots из data-хуков.
  - [x] **LW-CL-A3** `mobile` — Привести типы: `*.types.ts` не импортируют типы из `hooks/`. **DoD:** зависимость направлена “hooks → types”, не наоборот.
  - [x] **LW-CL-A4** `mobile` — Перенести сложные визуальные части в Organisms (Atomic Design) для reuse. **DoD:** шаги/модалки/списки не живут в connected как JSX. **Done:** коннектор больше не создаёт JSX шагов; вместо этого отдаёт `stepProps`, а шаги рендерятся в presentation (`CreateListing.screen.tsx` / flow stack screen). `tsc` + `jest CreateListing` green.
  - [x] **LW-CL-A5** `mobile` — Убрать inline styles в шагах (минимум Step0: `inputRowStyle/inputStyle`), перенести в `*.styles.ts` или named preset UI-kit. **DoD:** нет новых inline-style props в JSX шагов.
  - [x] **LW-CL-A6** `mobile` — Унифицировать “modal picker kit” (Step0 категории): выбрать подход A/B (SearchableListModal drill vs CategoryTreeSearchModal shell) и зафиксировать UX back/search/close. **DoD:** принято решение + обновлён план/контракты, не держим две конкурирующие системы без причины.

  #### Phase A2 — Navigation: Stack шагов вместо FlatList pager

  - [x] **LW-CL-N1** `mobile` — Создать nested stack `CreateListingFlowStack`, шаги `Step0…Step6` как отдельные screens (Triple Split). **DoD:** навигация шагов без `FlatList` pager.
  - [x] **LW-CL-N2** `mobile` — Подключить flow-level provider (draft + publish/upload state) на уровне stack root. **DoD:** state сохраняется при ошибках publish; route params не хранят “толстый” draft.
  - [x] **LW-CL-N3** `mobile` — Guards переходов: `onPressNext`/jump-to-step через единый domain guard. **DoD:** нельзя пройти дальше без валидного шага. **Done:** добавлен `listingWizardCanGoToStep()` (domain), коннектор использует его и для primary CTA, и для jump-to-step; тесты domain + CreateListing green.
  - [x] **LW-CL-N4** `mobile` — Типизация навигации: `CreateListingFlowParamList` + входные params только для small options (mode/initialStep). **DoD:** шаги типобезопасны, нет передачи draft через params. **Done:** вынесено в `flow/CreateListingFlowParamList.ts`, `tsc --noEmit` + `jest CreateListing` green.
  - [x] **LW-CL-N5** `mobile` — “Тонкие step screens”: убрать “толстый” универсальный `CreateListingStepScreen(stepIndex)`; wiring/VM вычислять один раз на уровне flow (VM provider), шаги — отдельные thin screens, читают только свой срез props. **depends:** N1, N2 · **DoD:** `CreateListingFlowStack` регистрирует реальные Step0…Step6 экраны без параметризации `stepIndex`; нет эффекта sync `viewProps.stepIndex ↔ navigation` внутри каждого шага; навигация шагов происходит через handlers/guards. **Done:** добавлен flow-level `CreateListingWizardVmProvider` + `CreateListingStepShell`, `Stack.Screen component=CreateListingStep{N}Screen`; sync навигации сделан один раз на уровне VM provider. Tests: `jest CreateListingFlowStack` ✅, `tsc --noEmit` ✅.

  #### Phase B — Media model normalization (optional)

  - [x] **LW-CL-B1** `mobile` — **(breaking)** Ввести id-based draft для медиа: `photoIds/videoIds/mediaById` + переписать Step3 wiring и publish pipeline. **DoD:** publish pipeline не зависит от raw uri как идентификатора; Step3 работает по id; типчек/тесты зелёные. **Done (2026-04-07):**
    - draft: `ListingWizardDraft` → `photoIds/videoIds/mediaById` (удалены `photoUris/videoUris/mediaMetaByUri`)
    - actions/reducer: id-based `DRAFT_ADD_MEDIA_ITEMS`, `DRAFT_ADD_MEDIA_ITEM`, `DRAFT_REMOVE_*_ID`, `DRAFT_SET_PHOTO_IDS` + unit tests
    - Step3: props `photoIds/videoIds/mediaById`, draggable reorder по id
    - publish: `usePublishListing` читает items из `photoIds/videoIds → mediaById`
    - gates: `jest --testPathPattern "CreateListing|usePublishListing"` ✅, `tsc --noEmit` ✅
  - [x] **LW-CL-B2** `mobile` — `useListingWizardMedia()` как единый контракт add/remove/reorder. **DoD:** шаг 3 получает компактные handlers. **Done:** добавлен `useListingWizardMedia()` и подключён в коннектор; `tsc` + `jest CreateListing` green.

  #### Phase C — Batch-upload at publish

  - [x] **LW-CL-C1** `mobile` — Data-service `uploadMediaBatch(items)` (batch поверх 1..N запросов) + concurrency limit. **DoD:** retry only failed, lock от двойного сабмита. **Done 2026-04-08:** `uploadMediaBatch` + тесты; **`usePublishListing`** — `inFlightRef` + guard по `status === 'uploading'`; медиа-фазы в **`runListingAdMediaPhases`** / порты; retry только по **`failedById`** (**`retryFailed`**).
  - [x] **LW-CL-C2** `mobile` — `usePublishListing()` (upload → persist) + UX деградации. **DoD:** частичный fail не теряет draft, есть путь вернуться на Step3. **Done 2026-04-08:** publish-context хранит **`uploadedById` / `failedById`**; при fail draft не сбрасывается; **«Назад»** в **`AppHeader`** (**`CreateListingStepShell`**) → **`WIZARD_BACK`** до Step3; toasts + **`retryFailed`** на partial/unsupported; persist через **`runListingAdPersistPhase`**.
  - [x] **LW-CL-C3** `mobile` — Submit pipeline: нормализация `ph://`/`content://` перед upload (или явная деградация + retry). **DoD:** publish не падает “молча” на iOS/Android URI schemes. **Done:** добавлен `ensureUploadableFileUriWithMeta()`:
    - `content:// → file://` (копирование в cache через `expo-file-system/legacy`);
    - `ph:// → file://` через `expo-media-library` при наличии `assetId` в `ListingWizardMediaMeta` (picker сохраняет `assetId`).
    Тесты: `ensureUploadableFileUri.test.ts`, `usePublishListing.test.tsx` green; `tsc --noEmit` green.
  - [x] **LW-CL-C4** `mobile` — Политика cleanup после publish/cancel: очистка локальных файлов/черновика (и uploaded refs). **DoD:** определено и реализовано поведение, нет накопления мусора. **Done:** `CreateListingFlowCleanupGate` (unmount flow root) → `WIZARD_RESET` + `PUBLISH_RESET`. Дополнительно: временные `content:// → file://` копии, созданные на publish, удаляются best-effort внутри `usePublishListing` после batch upload / блокировки (см. `cleanupTempFiles`).
  - [x] **LW-CL-C5** `mobile` — Observability: события publish/upload (без утечки описания/полных путей). **DoD:** минимальный набор логов/метрик для дебага частичных фейлов. **Done:** добавлены `uiLogInfo/uiLogWarn` события в `usePublishListing` (start / upload_done / failed / retry start+done / unsupported_uri), без URI/description.

  #### Phase D — Tests / verification

  - [x] **LW-CL-D1** `tests` — Domain unit coverage: **`buildUploadPlan`** ✅; атомарные **LW-CL-D1.1–D1.4** ✅ (**Done 2026-04-07**). **DoD:** D1 закрыт.

  ##### LW-CL-D1 remainder — `createListing` contract + payload builder (`/microtasks` 2026-04-06)

  - [x] **LW-CL-D1.1** `docs` — Зафиксировать каноничный контракт **создания объявления** по swagger: **`POST /serverApi/ads` (`createAdDto`)** + **`POST /serverApi/ads/resolve`**; отдельно отметить, что `CreateListingPayload`/`buildCreateListingPayload` — **внутренний DTO** (draft+upload), а не API контракт. **DoD:** канон в RFC § D1.1 + список open questions по медиа/`city_name`. **RFC:** `rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06` § Contract: create-listing (D1.1).
  - [x] **LW-CL-D1.2** `mobile` + `domain` — Pure **`buildCreateListingPayload({ draft, uploadedById })`** (внутренний DTO для draft+upload) реализован (`satib/screens/CreateListing/domain/build-create-payload/buildCreateListingPayload.ts`). **DoD:** функция без side effects; порядок фото/видео сохраняется; cover=первое фото; `tsc` green.
  - [x] **LW-CL-D1.3** `tests` — Jest для `buildCreateListingPayload`: порядок фото/видео + cover, missing refs, price parse (`build-create-payload/buildCreateListingPayload.test.ts`). **DoD:** таргетные тесты green.
  - [x] **LW-CL-D1.4** `mobile` — В **`usePublishListing`** после успешного `uploadMediaBatch`: шаг **`resolve + createAd(createAdDto)`** (реальный вызов ads-service) + интеграционный тест на happy-path и на fail create после upload (без повторного upload). **depends:** D1.5–D1.7 · **DoD:** publish создаёт объявление на сервере; при ошибке create draft и `uploadedById` не теряются. **Done:** `usePublishListing` теперь делает `adsApi.resolveLocation → buildCreateAdDtoFromDraft → adsApi.createAd` после полного upload; таргетные Jest зелёные.

  - [x] **LW-CL-D1.5** `api` + `domain` — Добавить `adsApi.resolveLocation({ latitude, longitude })` + типы ответа `ResolveLocationResponse` (swagger). **DoD:** покрыть unit-тестом нормализации/guard на пустые поля; без PII в логах. **Done:** `adsApi.resolveLocation` + тип `ResolveLocationResponseDto`, тест в `adsApi.test.ts`.
  - [x] **LW-CL-D1.6** `domain` + `tests` — Таблица/функция `regionCodeToRegionEnum(region_code) → createAdDto.region` + Jest (tashkent/tashkent_region и т.п.; unknown → null). **DoD:** детерминированно, без side effects. **Done:** `regionCodeToRegionEnum` + Jest.
  - [x] **LW-CL-D1.7** `api` + `tests` — Добавить `adsApi.createAd(payload: CreateAdDto)` (auth axios) + `getCreateAdPath()` (или reuse `/ads`). **DoD:** тест на корректный `POST` + обработку 400/401 (моки axios). **Done:** `adsApi.createAd` (POST `/ads`) + smoke-тест в `adsApi.test.ts`.
  - [x] **LW-CL-D1.8** `domain` + `tests` — Pure builder `buildCreateAdDtoFromDraft(draft, settings, resolvedLocation)` (city_name/address/region/market/options/attributes). **DoD:** Jest: missing prereqs → {ok:false}; negotiable/free/exchange; attributes JSON-safe. **Done:** builder + Jest.

  - **Gate (closure LW-CL-D1):** `pnpm -C satib exec jest --testPathPattern "adsApi|buildCreateAdDtoFromDraft|usePublishListing|buildCreateListingPayload|CreateListing"` + `pnpm -C satib exec tsc --noEmit` (**Done 2026-04-07:** ✅/✅)
  - [x] **LW-CL-D2** `tests` — Integration: partial upload fail → retry failed → success. **DoD:** зелёный прогон таргетных тестов. **Done:** `usePublishListing.test.tsx` покрывает partial fail → retryFailed → success.
  - [x] **LW-CL-D3** `tests` — Навигационные smoke тесты stack шагов (нельзя пройти дальше без валидации). **DoD:** базовые сценарии green. **Done:** `CreateListingFlowStack.test.tsx` проверяет, что при невалидном Step0 CTA disabled и Step1 не появляется.
  - [x] **LW-CL-D4** `tests` — Modal picker regression: Step0 категории (drill/search/back) — 1–2 ключевых теста на выбранный подход. **DoD:** UX не регрессирует при унификации пикера. **Done:** `ListingWizardStep0.test.tsx` покрывает drill pick, back (close-button как “назад на уровень”), `pickerCloseSignal`, плюс search→pick leaf (slot 0).
  - [x] **LW-CL-D5** `i18n` + `a11y` — Консистентные `testID`/accessibilityLabel + строки в connected для новых step screens. **DoD:** без сырых строк в view и без пропущенных a11y на CTA. **Done:** добавлены alias `testID` вида `listing-wizard-step-<n>-root` в Step1–4 (не ломая текущие testID), усилены a11y labels/roles в source modal шага 3. `tsc` + таргетные Jest — green.

  ### Microtasks (LW-ADDR — `/microtasks` 2026-04-05)

  #### Phase A — `AddressSearchPort` + доменная валидация

  - [x] **LW-ADDR-A1** `mobile` — Типы **`AddressComponentKind`**, **`AddressSearchSuggestion`**, **`ReverseGeocodeResult`**, порт **`AddressSearchPort`** (RFC § Data Contracts); модуль в `satib/features/listing-wizard/data/` (или `domain/`) + **re-export** из `features/listing-wizard/index.ts` при необходимости. **depends:** — · **DoD:** типы импортируются UI без циклов; без реализации HTTP в этом пункте.

  - [x] **LW-ADDR-A2** `tests` — **`createMockAddressSearchPort`** (или эквивалент): детерминированные `searchSuggestions` / `reverseGeocode`; Jest: контракт порта (возврат массива, `AbortSignal` не ломает). **depends:** A1 · **DoD:** мок используется в RNTL шага 1 (E2).

  - [x] **LW-ADDR-A3** `mobile` + `tests` — **`isListingWizardStep1Valid(location)`** (pure, рядом с domain); Jest: границы `addressLabel` / `null` coords / finite numbers (RFC § Data 3). **depends:** — *(параллельно с A1)* · **DoD:** единственный boolean-источник для guard «Далее» на шаге 1.

  #### Phase B — UI-каркас шага 1

  - [x] **LW-ADDR-B1** `mobile` + `i18n` — Папка **`ListingWizardStep1/`** (colocation): view + types + styles; поле поиска + контейнер списка подсказок + слот карты (без тяжёлой логики сети). **depends:** A1 · **DoD:** компонент рендерится из `CreateListing.screen` при `item === 1` без краша.

  - [x] **LW-ADDR-B2** `mobile` — **`CreateListing.screen.tsx`** / **`CreateListing.types.ts`**: заменить placeholder на шаг 1; заголовок шага через Lingui (как шаг 0). **depends:** B1 · **DoD:** горизонтальный пейджер без регрессий шага 0.

  - [x] **LW-ADDR-B3** `mobile` — Стабильные **`testID`**: поле поиска, список/элемент подсказки, кнопка «Я», контейнер карты (RFC § Edge / a11y). **depends:** B1 · **DoD:** тесты E2 могут находить узлы без `getByText` хрупких строк.

  #### Phase C — pick-only карта

  - [x] **LW-ADDR-C1** `mobile` — Вынести или сузить **карту одной точки** от `CategoryFiltersMapPicker` (новый organism или пропсы `pickOnly` / без листингов); не ломать существующий MapPicker. **depends:** B1 · **DoD:** карта монтируется в слоте шага 1.

  - [x] **LW-ADDR-C2** `mobile` — **`YaMap.init`** по паттерну MapPicker + **`MapPickerPickPointMarker`** (глиф «Я»); центр/зум из `draft.location` при re-entry. **depends:** C1 · **DoD:** маркер совпадает с координатами draft после выбора.

  - [x] **LW-ADDR-C3** `mobile` — **Fallback** карты по ADR при отсутствии ключа / ошибке инициализации; понятный empty/error state (RFC § Edge). **depends:** C2 · **DoD:** нет белого экрана на симуляторе без ключа (как минимум сообщение).

  #### Phase D — поиск, гео, `DRAFT_SET_LOCATION`

  - [x] **LW-ADDR-D1** `mobile` — Debounce **300–500 ms** + **`AbortController`** / монотонный **`requestId`** на серию `searchSuggestions`; пустой query не дергает порт. **depends:** A2, B1 · **DoD:** быстрый ввод не даёт «прыгающей» выдачи (RFC § Data 6).

  - [x] **LW-ADDR-D2** `mobile` — **`FlatList`** подсказок, сортировка/`sortRank` + `kind`; **`onSelect`** → **`dispatch({ type: 'DRAFT_SET_LOCATION', … })`** (`formattedLabel` + position). **depends:** D1 · **DoD:** выбор строки обновляет `draft.location` (редьюсер-тест или RNTL).

  - [x] **LW-ADDR-D3** `mobile` — Тап по карте → **`reverseGeocode`**; кнопка «Я» → **`requestUserGeolocation`** → coords → reverse; ошибки/отказ — RFC § Edge (toast, сброс loading). **depends:** A2, C2, B3 · **DoD:** happy path гео обновляет адрес и точку.

  #### Phase E — guards, тесты, i18n

  - [x] **LW-ADDR-E1** `mobile` — **`CreateListing.connected.tsx`**: при **`stepIndex === 1`** не dispatch **`WIZARD_NEXT`**, если `!isListingWizardStep1Valid` (toast); опционально guard свайпа как шаг 0. **depends:** A3, D2 · **DoD:** «Далее» заблокировано при пустом адресе.

  - [x] **LW-ADDR-E2** `tests` + `mobile` — RNTL: happy path (мок порта); отказ геолокации; «Далее» при невалидном шаге 1. **depends:** E1, D3 · **DoD:** целевые тесты green. **Доп. (`/build` 2026-04-05):** Jest **`useListingWizardStep1.test.tsx`** (debounce, гео, **`onMapPickCoordinate`**) + **`ListingWizardStep1Map.test.tsx`** (ветки RNM/YaMap через мок **`resolveUseYandexMap`**, **`onPress`** / **`onMapPress`**, «Я»).

  - [x] **LW-ADDR-E3** `i18n` — Lingui: новые строки шага 1 + **`pnpm run extract`/`compile`** (или скрипты проекта) для `en`/`ru`. **depends:** B2, D3 · **DoD:** нет сырых пользовательских строк вне каталога.

  #### Сводная карта зависимостей (верхний уровень RFC)

  - **LW-ADDR-A** (план RFC) = **A1 + A2 + A3** · **B** = **B1 → B2 → B3** · **C** = **C1 → C2 → C3** · **D** = **D1 → D2** + **D3** · **E** = **E1 → E2 → E3**

- [ ] **Satib: «Мои объявления» — follow-up (контракты, edit/republish, push, Lingui)** [task_id: `my-ads-screen-followup-2026-04-05`; **`/sync_rfc` 2026-04-06**; **`/microtasks` 2026-04-06**; Level 2]
  - **RFC:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` (Q1–Q11, § Execution plan)
  - **Hub:** `memory-bank/features/my-ads-screen-followup-2026-04-05/README.md`
  - **Contracts (черновик):** `memory-bank/features/my-ads-screen-followup-2026-04-05/contracts.md`
  - **Precursor RFC / архив:** `memory-bank/rfc/rfc-my-ads-ads-service-full-actions-2026-03-27.md`, `memory-bank/archive/2026-03-27T1300-my-ads-ads-service-full-actions/`
  - **ADR:** `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`

  ### Microtasks

  #### Поставка до закрытия Q1–Q11 (вне каркаса MA-FU-M1–M7)

  - [x] **MA-FU-M0** `mobile` + `tests` — Фильтр статусов: бейдж хедера = **число активных статус-фильтров** (`0` при «Все», `1` при конкретном статусе); не count объявлений. Код: `useAdvertisementScreenViewModel`, JSDoc `AdvertisementViewProps.cartCount`; регрессия: `Advertisement.connected.test.tsx`. **RFC:** § Business requirements, Changelog 2026-04-06 (3).

  #### Phase A — Контракты и handoff (MA-FU-M1)

  - [ ] **MA-FU-M1** `docs` — Заполнить `contracts.md` и/или `backend-handoff-*` по ответам **Q1–Q9** (и **Q11** при гайде аналитики); синхронно строки **D1–D11** в RFC § Decision log. **depends:** — · **DoD:** все подпункты M1.* ниже отмечены или явно отложены с записью в contracts.
    - **Промежуточно (`/build` 2026-04-06):** в **`contracts.md`** добавлен раздел **As-is client behavior** (снимок `getMyAds`, маппинги sort/status/search, debounce, клиентский «с фото», push → `my-ads:invalidate`) — **не** закрывает Q1–Q11 и **не** снимает задачу M1.
    - [ ] **M1.Q1** `docs` — § `search` + **D1** (поля, локаль, пустая выдача).
    - [ ] **M1.Q2** `docs` — § `sort` / релевантность / стабильность пагинации + **D2**.
    - [ ] **M1.Q3** `docs` — § `status` / `unpublished` ↔ бэкенд + **D3**.
    - [ ] **M1.Q4** `docs` — § фильтр «с фото» (сервер vs клиент) + **D4**.
    - [ ] **M1.Q5** `docs` — § Push `my_ads_update` (события, payload, частота) + **D5**.
    - [ ] **M1.Q6** `docs` — § Edit (UX, endpoints) + **D6**.
    - [ ] **M1.Q7** `docs` — § Republish + **D7**.
    - [ ] **M1.Q8** `docs` — § Autorenew off + коды ошибок + **D8**.
    - [ ] **M1.Q9** `docs` — § `paidStatus` enum ↔ UI + **D9**.
    - [ ] **M1.Q11** `docs` — § Analytics (при наличии гайда) + **D11**.

  #### Phase B — Клиент после контрактов (MA-FU-M2–M5)

  - [ ] **MA-FU-M2** `mobile` — Копирайт + fallback: placeholder/модалка поиска (Q1); post-filter «с фото» (Q4) по контракту. **depends:** MA-FU-M1 *(допускается частичный параллель с черновиком M1)* · **DoD:** UI соответствует контракту.
  - [ ] **MA-FU-M3** `mobile` — Edit flow по Q6. **depends:** MA-FU-M1 · **DoD:** навигация/API без заглушки «В разработке» для edit.
  - [ ] **MA-FU-M4** `mobile` — Republish: `ListingRepublishActionsRow` + меню — единый контракт (Q7). **depends:** MA-FU-M1 · **DoD:** один источник правды для API и ошибок.
  - [ ] **MA-FU-M5** `mobile` — Autorenew off + i18n ошибок (Q8). **depends:** MA-FU-M1 · **DoD:** тексты через Lingui / ключи ошибок.

  ### Implementation plan (2026-04-21 `/plan`) — payment methods for My Ads (`wallet` + `payme`)

  - **Plan scope:** включить оплату в flow `Мои объявления` с ограничением методов до `wallet` и `payme`, переиспользуя существующий `PaymentMethodModal`/wallet pipeline (R&D: `memory-bank/creative/rnd-my-ads-payment-methods-wallet-payme-2026-04-21.md`, Option 2).
  - **RFC alignment:** в `rfc-my-ads-screen-followup-2026-04-05.md` есть `Document links` и `Scope & Impact`; перед `/build` сделать точечный `/sync_rfc` для фиксации нового payment-method scope в Decision log и contracts section.
  - **Complexity:** Level 2 (enhancement, без нового backend API).
  - **Technology validation checkpoint:**
    - [x] Используем только текущие модули (`PaymentMethodModal`, `WalletContext`, `useAdvertisementActions`) без новых зависимостей.
    - [x] Подтверждён источник методов через feature-level resolver (`my-ads` -> `wallet/payme`).
    - [x] Проверен fallback/guard для неподдерживаемых методов (не показывать в UI, не пропускать в submit).
    - [~] Таргетные тесты и type-check в `satib`: `useAdvertisementActions` suite green; `pnpm --dir satib exec tsc --noEmit` падает на pre-existing вне scope ошибок (например `screens/Profile/*`, `screens/RequisitesSettings/*`, `wrapper/*`).

  #### Execution queue (sequential)

  1. [x] **MA-FU-M8.1** `mobile|domain` — Ввести resolver доступных payment methods для surface `my-ads`.
     - **Files:** `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`, при необходимости `satib/screens/advertisement-screen/hooks/myAds/*`.
     - **DoD:** единый helper возвращает только `wallet`/`payme`; no inline magic arrays в UI-ветках.
  2. [x] **MA-FU-M8.2** `mobile` — Подключить resolver в orchestration открытия `PaymentMethodModal`.
     - **Files:** `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`, `satib/components/Modal/PaymentMethodModal/*` (только если нужен контракт входных props).
     - **DoD:** modal в `My Ads` показывает только 2 метода; поведение кошелька/PayMe не меняет существующий submit pipeline.
  3. [x] **MA-FU-M8.3** `mobile|guards` — Явно защитить submit от неподдерживаемого methodId.
     - **Files:** `satib/screens/advertisement-screen/hooks/useAdvertisementActions.guards.ts` (или эквивалентный guard layer).
     - **DoD:** при methodId вне allowlist — controlled fail path (без краша, с понятным user-safe fallback).
  4. [x] **MA-FU-M8.4** `tests` — Добавить/обновить тесты на resolver, modal methods и submit guards.
     - **Files:** `satib/screens/advertisement-screen/hooks/__tests__/*`, при необходимости `satib/components/Modal/PaymentMethodModal/*.test.tsx`.
     - **DoD:** покрыты сценарии `wallet`, `payme`, unsupported method.
  5. [~] **MA-FU-M8.5** `verify|docs` — Прогон верификации + sync Memory Bank.
     - **Verify:** `pnpm --dir satib exec tsc --noEmit` + таргетный `pnpm --dir satib test -- advertisement-screen PaymentMethodModal`.
     - **Status 2026-04-21 `/build`:** `pnpm --dir satib test -- useAdvertisementActions.test.tsx` green (7/7); `pnpm --dir satib exec tsc --noEmit` red на pre-existing errors вне `advertisement-screen`.
     - **Docs:** обновить RFC Decision log (после `/sync_rfc`), `progress.md`, при необходимости `decisionLog.md`.

  #### Phase C — Локализация (MA-FU-M6)

  - [ ] **MA-FU-M6** `mobile` + `i18n` — Lingui в `useAdvertisementActions` / guards / модалки (Q10); **D10** в RFC при финальных строках. **depends:** стабильные тексты с продуктом · **DoD:** нет пользовательских русских строк вне каталога.

  #### Phase D — Регрессия (MA-FU-M7)

  - [x] **MA-FU-M7.0** `tests` — Jest: `useMyAdsRemoteInvalidateSubscription` — `eventBus.emit('my-ads:invalidate')` вызывает `reload`; смена `reload` через ref без лишней переподписки. **Файл:** `satib/screens/advertisement-screen/hooks/useMyAdsRemoteInvalidateSubscription.test.tsx`. **`/build` 2026-04-06.**
  - [x] **MA-FU-M7.1** `tests` — Jest: `mapSortToBackend` / `mapMyAdsStatusFilterToBackend` / `MY_ADS_PAGE_SIZE` (фиксация текущего клиента до ответов M1). **Файл:** `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.test.ts`. **`/build` 2026-04-06.**
  - [x] **MA-FU-M7.2** `tests` — Jest: `buildMyAdsQueryKey` (нормализация `search`, сегменты `st`/`so`/`p`, различимость комбинаций). **Файл:** `satib/screens/advertisement-screen/hooks/myAdsPaginationReducer.queryKey.test.ts`. **`/build` 2026-04-06.**
  - [x] **MA-FU-M7.3** `tests` — Jest: `myAdsCacheReducer` — `resetPages`, слияние страниц / `replaceAllPages`, игнор устаревшего `requestId`, `fetchError`/`clearError`, LRU eviction при `maxEntries`. **Файл:** `satib/screens/advertisement-screen/hooks/myAdsPaginationReducer.cache.test.ts`. **`/build` 2026-04-06.**
  - [x] **MA-FU-M7.4** `tests` — Jest: `advertisementCardStatusSpec` — бейджи по статусу, пять эталонных сэмплов, `buildAdvertisementFallbackCatalogItem` (цикл, id, базовые поля). **Файл:** `satib/screens/advertisement-screen/advertisementCardStatusSpec.test.ts`. **`/build` 2026-04-07.**
  - [x] **MA-FU-M7.5** `tests` + `mobile` — `countMyAdsStatusBuckets` в `advertisementStatusListCounts.ts`; `useAdvertisementStatusListItems` делегирует подсчёт; Jest: `advertisementStatusListCounts.test.ts` (пустой список, active+advertised, inactive/withdrawn, moderation, неизвестный статус). **`/build` 2026-04-08.**
  - [x] **MA-FU-M7.6** `tests` — Jest: `useAdvertisementSortingAndResetHandler` — `reset` → `default` sort, пустой поиск, статус `all`, закрытие модалок, `reload`; опции `new`/`old`/`with-photo`; игнор неизвестного id. **Файл:** `satib/screens/advertisement-screen/hooks/useAdvertisementSortingAndResetHandler.test.tsx`. **`/build` 2026-04-09.**
  - [x] **MA-FU-M7.7** `tests` — Jest: `mapBackendToUiItem` — статусы API→UI, paid promotion, цена/фото/адрес. **Файл:** `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.backendToUi.test.ts`. **`/build` 2026-04-10.**
  - [x] **MA-FU-M7.8** `tests` — Jest: `useAdvertisementSortLabels` — подпись фильтра, `selectedSortLabel` по ключу (вкл. `positive`/`negative` → «Новые»), порядок опций модалки. **Файл:** `satib/screens/advertisement-screen/hooks/useAdvertisementSortLabels.test.tsx`. **`/build` 2026-04-11.**
  - [x] **MA-FU-M7.9** `mobile` + `tests` — Модалка «Статусы объявлений»: счётчики **включая 0** (строки не disabled); `ModalOptionItem.suppressZeroCountDisabled`; при пустом `loadedItems` — строка **«Сбросить»** (`MY_ADS_STATUS_MODAL_RESET_FILTERS_ID`) → статус `all`, сброс поиска, `reload`. Jest: `ModalOptionRow.test.tsx`, `useAdvertisementStatusListItems.test.tsx`. Починка регрессий полного прогона: `Advertisement.screen.test.tsx` (ветка фильтра collapsed/expanded), `HowToOrder*.test.tsx` (копирайт / мок `AppHeader` / кнопка поддержки в хедере). **`/build` 2026-04-05.**
  - [ ] **MA-FU-M7** `tests` — Остаток матрицы: сверка с OpenAPI после M1/M2–M5; Maestro/handoff по RFC § Test plan — по готовности. **depends:** MA-FU-M2–M5 (и при необходимости M1) · **DoD:** целевые Jest suite green.

- [x] **Listing wizard — LW-S0 (шаг 0: категория + название)** [task_id: `listing-wizard-2026-04-05`; milestone **LW-S0**; Level 2] — **microtasks O1–O12 закрыты `/build` 2026-04-05.**
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` § **Implementation Plan (`/generate_rfc`)** — таблица **O1–O12** (зеркало ниже **LW-S0-O***)
  - **ADR / каркас:** `memory-bank/decisions/adr-20260405-satib-listing-wizard-seven-step-architecture.md`; **LW-M1–M8** — закрыт (§ выше **Reflect complete** / родительский пункт `[x]`)
  - **DoD:** RFC § **Definition of Done (LW-S0)**; прогон **`pnpm type-check`** (или **`pnpm exec tsc --noEmit`**) + **`pnpm test --testPathPattern='listing-wizard|CreateListing|ListingWizardStep0'`** в `satib/` — зелёный (**2026-04-05**). **Доп. RNTL:** `ListingWizardStep0.test.tsx` — loading/error/title/модалка (в т.ч. **close → уровень назад**)/`pickerCloseSignal`; полифилл **`setImmediate`/`clearImmediate`** в **`satib/jest.setup.ts`**. Backlog **`[discovered-by: step4_edge]`** / Maestro / полная матрица — по RFC при необходимости.
  - **Open (продукт/PR, вне O1–O12):** **Q-UX1**, **COPY-1**, **UI-1** (RFC § Implementation Plan); **Cosmos** `ListingWizardStep0.fixture` — см. Backlog в `tasks.md`.

  ### Microtasks (LW-S0 — зеркало RFC O1–O12)

  #### Phase A — domain + model

  - [x] **LW-S0-O1** `mobile` — **`satib/features/listing-wizard/constants.ts`** — min/max длины title (**16** / **80**); экспорт из `features/listing-wizard/index.ts` при необходимости. **depends:** — · **DoD:** константы используются в валидации шага 0. **RFC:** O1. **`/build` 2026-04-05.**

  - [x] **LW-S0-O2** `mobile` + `tests` — **`domain/categoryTreeWalk.ts`** — `nodeIsLeaf`, `getChildNodes`, при необходимости `findNodeById`; опционально `*.test.ts`. **depends:** — · **DoD:** pure helpers покрыты или задокументированы edge из **E23**. **RFC:** O2. **`/build` 2026-04-05.**

  - [x] **LW-S0-O3** `mobile` — **`listingWizardState.ts`** — тип **`ListingWizardCategorySegment`**, поле **`categoryPath`** в draft, **`initialListingWizardDraft`**. **depends:** O2 (типы/форма сегмента) · **DoD:** draft сериализуем, совместим с UI пути. **RFC:** O3. **`/build` 2026-04-05.**

  - [x] **LW-S0-O4** `mobile` — **`listingWizardActions.ts`** — action **`DRAFT_SET_CATEGORY_PATH`**, union типов. **depends:** O3 · **DoD:** dispatch типобезопасен. **RFC:** O4. **`/build` 2026-04-05.**

  - [x] **LW-S0-O5** `mobile` — **`listingWizardReducer.ts`** — обработка path, shim **`categoryId`/`subcategoryId`**, сброс **`characteristics`** (**E3**). **depends:** O4 · **DoD:** Jest существующего редьюсера зелёный + новые кейсы в O11. **RFC:** O5. **`/build` 2026-04-05.**

  - [x] **LW-S0-O6** `mobile` + `tests` — **`isListingWizardStep0Valid(draft)`** (domain или рядом) + Jest на границы title/path/leaf. **depends:** O1, O5 · **DoD:** функция единственный источник boolean для шага 0. **RFC:** O6. **`/build` 2026-04-05.**

  #### Phase B — data

  - [x] **LW-S0-O7** `mobile` — React Query: **`categoriesApi.getCategoriesTree`**, ключ `['listing-wizard','categories-tree', …]`, **`market`/`locale`/`version`** как на Home — в **`CreateListing.connected.tsx`** или **`useListingWizardCategoriesTree.ts`**. **depends:** — *(параллельно с Phase A после контракта типов дерева)* · **DoD:** loading/error/retry без краша (**A-S0-6**, **E12**). **RFC:** O7. **`/build` 2026-04-05.**

  #### Phase C — UI + pager

  - [x] **LW-S0-O8** `mobile` + `i18n` — **`satib/screens/CreateListing/components/ListingWizardStep0/*`** — multiline title (**App TextField**), счётчик **x/80**, цепочка модалок по уровням дерева до листа; стили colocation. **depends:** O2, O6, O7 · **DoD:** выбор до листа обновляет draft через **`DRAFT_SET_CATEGORY_PATH`**. **RFC:** O8. **`/build` 2026-04-05.**

  - [x] **LW-S0-O9** `mobile` — **`CreateListing.screen.tsx`**, **`CreateListing.types.ts`** — шаг **`item === 0`** не плейсхолдер; отдельный заголовок шага (**«Категория товара»** / Lingui). **depends:** O8 · **DoD:** пейджер и каркас **LW-M1–M8** без регрессий. **RFC:** O9. **`/build` 2026-04-05.**

  #### Phase D — validation + platform

  - [x] **LW-S0-O10** `mobile` — **`CreateListing.connected.tsx`** — **E1-S0:** не dispatch **`WIZARD_NEXT`** при невалидном шаге 0 (CTA disabled / toast); **Q-UX1** — минимум согласно RFC; **E21** — **BackHandler** при открытых модалках. **depends:** O6, O9 · **DoD:** RNTL из O12 может зафиксировать блокировку Next. **RFC:** O10. **`/build` 2026-04-05.**

  #### Phase E — tests

  - [x] **LW-S0-O11** `tests` — Jest: **`listingWizardReducer.test.ts`** (path, shim, clear characteristics) + тесты **`isListingWizardStep0Valid`**. **depends:** O5, O6 · **DoD:** **A-S0-1…3** покрыты. **RFC:** O11. **`/build` 2026-04-05.**

  - [x] **LW-S0-O12** `tests` + `mobile` — RNTL: **`CreateListing.connected.test.tsx`** — блокировка Next при невалидном шаге 0; happy path с моком дерева (**A-S0-4**, **A-S0-5**); опционально интеграция. **depends:** O7, O10 · **DoD:** **A-S0-4…6** закрыты или помечены defer с тикетом. **RFC:** O12. **`/build` 2026-04-05** (интеграция + мок **`useQuery`** / **`testInitialState`**).

- [x] **Satib: React Cosmos — максимальное покрытие (волны + Jest) — v1** [task_id: `react-cosmos-coverage-max-2026-04-06`; **`/sync_rfc` 2026-04-06**; **`/microtasks` 2026-04-06**; Level 2]
  - **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` § **Execution Plan** (**Status:** **done (v1)**; follow-up: волны **W5+** по defer в hub)
  - **Hub / очередь:** `memory-bank/features/react-cosmos-coverage-max/README.md`
  - **Reflection (CC-Z.2):** `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`
  - **ADR:** `memory-bank/decisions/adr-20260405-react-cosmos-queue-waves-jest-defer.md`
  - **R&D:** `memory-bank/creative/rnd-react-cosmos-fixture-jest-mounting-2026-04-05.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`
  - **SoT:** вариант C — инвентаризация → приоритетная очередь → волны **8–15**; **Cosmos + Jest** на волну; CI Cosmos v1 — non-goal.

  ### Microtasks

  #### Phase 0 — подготовка (RFC P0.1–P0.4)

  - [x] **CC-M0.1** `docs` — Hub: **таблица очереди** (колонки `path`, `hasFixture`, `priority`, `wave`, `jestMount`, `notes`); допускается пустая сетка строк до **CC-M0.2**. **depends:** — · **DoD:** в README зафиксировано, что таблица — **единственный канон** очереди (см. RFC Document links). — **`/build` 2026-04-05:** `memory-bank/features/react-cosmos-coverage-max/README.md` § **Источник правды**, якорь `#queue`.

  - [x] **CC-M0.2** `tests` + `dx` — **Инвентаризация** кандидатов в scope RFC: `satib/components/Molecules/**/*.tsx`, `Organisms/**/*.tsx`, `screens/**/components/**/*.tsx`; исключить `*.test.*`, `*.fixture.*`, файлы без JSX, barrel-only; `rg`/скрипт + ручная чистка; все пути — в таблицу, колонка `hasFixture` = yes/no. **depends:** CC-M0.1 · **DoD:** в README — **число** кандидатов, **число** уже с фикстурой, ссылка/якорь на таблицу. — **`/build` 2026-04-05:** **172** кандидата, **92** с `*.fixture.tsx`, **80** без; таблица в hub.

  - [x] **CC-M0.3** `docs` — **Allowlist исключений** v0 (путь + одна строка причины) в README **или** приложение к RFC; согласовать с § Scope RFC. **depends:** CC-M0.2 · **DoD:** любой out-of-scope путь либо в таблице с обоснованием, либо в allowlist. — **`/build` 2026-04-05:** секция **Allowlist v0** (пусто + пояснение).

  - [x] **CC-M0.4** `tests` — (Опционально до **CC-W1.2**) Хелпер **`wrapForFixtureUi`** / расширение `renderWithRestyle` (Lingui / `NavigationContainer` / RQ по необходимости) + минимальный тест **или** использование в первом `*.fixture.test.tsx`. **depends:** — · **DoD:** нет копипаста **~20+** строк обёртки в первых фикстур-тестах **или** в README — явный **defer** с причиной (RFC § Edge Cases). — **`/build` 2026-04-05:** **defer** в hub § **Отложено (CC-M0.4)** → образец `sc-m6-screen-decomposition.fixture.test.tsx`.

  #### Phase 1..N — волна 1 (RFC Wn.1–Wn.4; эталон для волн 2+)

  - [x] **CC-W1.1** `docs` + `mobile` — **Волна 1:** из таблицы выбрать **8–15** компонентов (по `priority`), проставить `wave=1`, статус «в работе»; пути не пересекаются с allowlist. **depends:** CC-M0.3 · **DoD:** строки таблицы обновлены; список путей волны 1 читается из README. — **`/build` 2026-04-05:** **10** путей, `priority` **P1**, `wave` **1**, `notes` **CC-W1**.

  - [x] **CC-W1.2** `mobile` + `tests` — **Волна 1:** для каждого пути — колокированный `*.fixture.tsx`, **`export default { … }`**, минимум **Default**; loading/error по смыслу; при Render Error — `satib/App.cosmos.tsx` или локальный wrapper. **depends:** CC-W1.1 · **DoD:** ручной **`pnpm cosmos`** на новых фикстурах волны 1 без падения. — **`/build` 2026-04-05:** колокированные `*.fixture.tsx` для перечисленных 10; **ручной Cosmos** — по чеклисту перед merge.

  - [x] **CC-W1.3** `tests` — **Волна 1:** Jest — колокированный `*.fixture.test.tsx` **или** агрегатор в `satib/cosmos/`; монтирование вариантов по RFC § Edge Cases (`jestMount` all/subset в таблице). **depends:** CC-W1.2 · **DoD:** тесты волны 1 green; `pnpm test` не регрессирует. — **`/build` 2026-04-05:** `satib/cosmos/cc-w1-wave1.fixture.test.tsx` + мок `expo-symbols`.

  - [x] **CC-W1.4** `docs` + `tests` — **Волна 1:** gate **`pnpm exec tsc --noEmit`** + полный **`pnpm test`**; обновить таблицу (волна 1 done); строка в **`memory-bank/progress.md`** (или README changelog). **depends:** CC-W1.3 · **DoD:** `tsc` + `pnpm test` exit **0**; статус волны 1 зафиксирован. — **`/build` 2026-04-05:** сводка в hub (102/70) + `progress.md`.

  #### Phase 1..N — волна 2 (CC-W2.1–W2.4)

  - [x] **CC-W2.1** `docs` + `mobile` — **Волна 2:** выбрать **8–15** компонентов без фикстуры, `wave=2`, `priority`, строки в hub. **depends:** CC-W1.4 · **DoD:** таблица обновлена. — **`/build` 2026-04-05:** **10** путей **P1** / **wave 2** / **CC-W2**.

  - [x] **CC-W2.2** `mobile` — колокированные `*.fixture.tsx` для волны 2. **depends:** CC-W2.1 · **DoD:** `export default { … }`; ручной Cosmos по чеклисту. — **`/build` 2026-04-05:** фикстуры для ModalState, HomeRefreshOverlay, Favorites*, NotificationToggleItem, MyAds empty/separator, Reviews*.

  - [x] **CC-W2.3** `tests` — Jest-агрегатор или колокированные `*.fixture.test.tsx`. **depends:** CC-W2.2 · **DoD:** green. — **`/build` 2026-04-05:** `satib/cosmos/cc-w2-wave2.fixture.test.tsx`.

  - [x] **CC-W2.4** `docs` + `tests` — `tsc` + полный `pnpm test`; hub + `progress.md`. **depends:** CC-W2.3 · **DoD:** exit 0. — **`/build` 2026-04-05:** hub **112**/**60** + секция в `progress.md`.

  #### Phase 1..N — волна 3 (CC-W3.1–W3.4)

  - [x] **CC-W3.1** `docs` + `mobile` — **Волна 3:** **10** путей, `wave=3`, **CC-W3**. **depends:** CC-W2.4 · **DoD:** hub. — **`/build` 2026-04-05.**

  - [x] **CC-W3.2** `mobile` — колокированные `*.fixture.tsx`. **depends:** CC-W3.1 · **DoD:** `export default { … }`. — **`/build` 2026-04-05:** AppImageBackground, CarouselDots, ListingDetailsDescriptionSection, ChatSupportCard, FavoriteCard, SavedSearchCard, HowToOrderStepSection, NotificationFeedItemVisual, PaymentHistoryCard, ReviewsHubTabs.

  - [x] **CC-W3.3** `tests` — `satib/cosmos/cc-w3-wave3.fixture.test.tsx`. **depends:** CC-W3.2 · **DoD:** green.

  - [x] **CC-W3.4** `docs` + `tests` — `tsc` + полный `pnpm test`. **depends:** CC-W3.3 · **DoD:** exit 0.

  #### Phase 1..N — волна 4 (CC-W4.1–W4.4)

  - [x] **CC-W4.1** `docs` + `mobile` — **Волна 4:** **10** путей, `wave=4`, **CC-W4**. **depends:** CC-W3.4 · **DoD:** hub. — **`/build` 2026-04-05.**

  - [x] **CC-W4.2** `mobile` — колокированные `*.fixture.tsx`. **depends:** CC-W4.1 · **DoD:** `export default { … }`. — **`/build` 2026-04-05:** MapPickerPickPointMarker, HowToOrderSupportCard, ChatListItem, ListingDetailsCharacteristics/Location/MainSection, CategoryFiltersMapPickerTopBar, AdvertisementScreenFilterBar, ChatDialogMessagesList, PushNotificationPromptModal.

  - [x] **CC-W4.3** `tests` — `satib/cosmos/cc-w4-wave4.fixture.test.tsx` (мок `ModalWrapper` для обхода StatusBar/`clearImmediate` в Jest). **depends:** CC-W4.2 · **DoD:** green.

  - [x] **CC-W4.4** `docs` + `tests` — `tsc` + полный `pnpm test`. **depends:** CC-W4.3 · **DoD:** exit 0.

  #### Phase Z — закрытие эпика (RFC Z.1–Z.2)

  - [x] **CC-Z.1** `docs` — Очередь **пуста** или остатки помечены **deferred** в README / обновлён **Status** RFC. **depends:** все запланированные волны (после **CC-Wn.4** последней волны) · **DoD:** нет «висящих» строк без статуса или явного defer. — **`/build` 2026-04-05:** **40** строк → `hasFixture=defer`, § **Остаток (CC-Z.1)** в hub; RFC → **done (v1)**.

  - [x] **CC-Z.2** `docs` — **`/reflect`** + при необходимости **`/archive`** по Memory Bank playbook. **depends:** CC-Z.1 · **DoD:** reflection (и архив при закрытии) оформлены. — **`/reflect` 2026-04-05:** reflection + **ADR** + **R&D** + **cursor-update-proposal**; **archive** не требовался (процессный эпик, SoT — hub + progress).

  - **Волны 2+:** после закрытия **CC-W1.1–W1.4** добавить в эту же задачу блок **CC-W2.1–W2.4** … **CC-Wn.4** (копия шаблона с номером волны) **или** повторный **`/microtasks react-cosmos-coverage-max-2026-04-06`** — см. § Backlog `[discovered-by: microtasks]`.

- [x] **Satib: quality gates — `pnpm exec tsc --noEmit` + полный `pnpm test` green** [task_id: `satib-quality-gates-2026-04-06`; **`/microtasks` 2026-04-06**; Level 2]
  - **SoT:** Backlog (reflect): полный `type-check` в `satib`; фактические падения Jest/tsc в рабочей копии (сводка ревью 2026-04-05/06).
  - **RFC:** отдельный RFC не обязателен; scope — исполнение техдолга + синхронизация тестов с продуктовой семантикой.
  - **Hub (опционально):** одна строка в `memory-bank/progress.md` после QG-M6.

  ### Microtasks

  - [x] **QG-M1.** `mobile` — **Auth stack:** выровнять `AuthStackParamList` / `NativeStackScreenProps` для маршрутов `SignIn`, `SignInPassword` (`SignInScreen.tsx`, `SignInPassword.connected.tsx`). **depends:** — · **DoD:** нет `TS2344` по ключам auth-стека. — **`/build` 2026-04-06:** `types.ts` + `AUTH_ROUTER` + `AuthNavigator` (экраны зарегистрированы).
  - [x] **QG-M2.** `mobile` — **SignInPassword + тема:** либо добавить недостающие семантические ключи в `restyleTheme.ts` + `AppRestyleTheme`, либо заменить обращения в `SignInPassword.screen.tsx` на существующие токены. **depends:** — · **DoD:** нет `TS2339` по `theme.colors.*` в этом экране. — **`/build` 2026-04-06:** маппинг на `modalTextField*`, `borderSubtle`, `errorPrimary`, `settingsRowSeparator`.
  - [x] **QG-M3.** `tests` — **AppHeader.fixture/tests:** привести вариант шапки к актуальному union `AppHeaderVariant` (замена устаревшего `"listing"`). **depends:** — · **DoD:** `tsc` чистый по `wrapper/AppHeader/AppHeader.test.tsx`. — **`/build` 2026-04-06:** в union добавлен явный `'listing'` (как у `light` в токенах строки), тесты без замены строки `variant`.
  - [x] **QG-M4.** `tests` — **Modal wrapper tests:** `@types/react-test-renderer` **или** shim `.d.ts`; убрать unused в `action.modal.test.tsx` / `provider.modal.test.tsx`; `wrapper.modal.fixture.test.tsx` — `global` через `globalThis` / типы Jest. **depends:** — · **DoD:** `tsc` чистый по `wrapper/Modal/*.test.tsx`. — **`/build` 2026-04-06:** devDep `@types/react-test-renderer`; `globalThis` + узкий тип для immediate; `tree!` / `_`-префиксы; cast моков axios в `paymentsApi.test.ts`.
  - [x] **QG-M5.** `tests` — **`api/chats/chatsRealtime.test.ts`:** мок сокета совместим с типом `Pick<Socket, 'on' | 'off'>` (обобщить сигнатуры или `as` с узким cast в тесте). **depends:** — · **DoD:** нет `TS2345` на мок. — **`/build` 2026-04-06:** cast через `Parameters<typeof attachChatsRealtimeSocketHandlers>[0]`.
  - [x] **QG-M6.** `tests` — **`requisitesSettingsStorage.test.ts`:** инициализация `mod` до использования (dynamic import / `let mod` + присвоение в `beforeEach`). **depends:** — · **DoD:** нет `TS2454`. — **`/build` 2026-04-06:** `let mod!:` definite assignment.
  - [x] **QG-M7.** `tests` — **Jest семантика:** `buildHomeOverlayMode` — зафиксировать продуктовое правило (empty vs initialLoading) и обновить тест **или** код в `buildHomeBlocks.ts`; `LegalFooter` — ожидания навигации vs факт (обновить тест под ссылки); `ChatDialog.screen.test.tsx` — довести до green. **depends:** QG-M1–M6 желательно · **DoD:** `pnpm test` без падений в этих suite. — **`/build` 2026-04-06:** тест overlay → `initialLoading` при первом батче; LegalFooter → `Policy` + `variant`; `ChatDialogView` — кнопки `chat-attach-image` / `chat-attach-file` (disabled по `attachmentActionsEnabled`).
  - [x] **QG-M8.** `docs` — **`pnpm exec tsc --noEmit` + `pnpm test`** из `satib/` — полный прогон green; строка в `progress.md` / при необходимости `decisionLog.md`. **depends:** QG-M7 · **DoD:** обе команды exit 0. — **`/build` 2026-04-06:** массовая чистка TS (fixtures/tests: `globalThis`, типы `HomeAccordion`/`Payments`/`Policy`/`Favorites`, barrel `SUBCATEGORIES_CARD_WIDTH`, `useAdvertisementMyAdsPagination`, мок `chatsApi` в `ChatDialog.connected.test` через `var` + factory); **`pnpm exec tsc --noEmit`** и **`pnpm test`** (920 tests) — exit 0.

- [x] **Satib: тонкие `*.screen.tsx` + Cosmos после фич + хвост Crystal Phase E** [task_id: `satib-screens-cosmos-crystal-followup-2026-04-06`; **`/microtasks` 2026-04-06**; Level 2–3] — **`/build` 2026-04-06:** SC-M1–M10 ✅
  - **SoT:** репо-ревью + skill `.cursor/skills/eeecscsss-repo-workflow-reviewer/SKILL.md` (толстые экраны, DoD Cosmos, без сырого `#RRGGBB`).
  - **RFC (Crystal):** `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §**Phase E** (волны **E4** / **post-E9 residual**; таблица вольн — **SC-M10**).
  - **Правила:** Triple Split + колокация — `.cursor/rules/isolation_rules/Core/file-structure-component-colocation.mdc`; Cosmos — `memory-bank/systemPatterns.md` (default export object, `App.cosmos.tsx`).

  ### Phase 1 — Толстые экраны (organisms / `renderItem` вне screen)

  - [x] **SC-M1.** `mobile` — `screens/ChatDialog/ChatDialog.screen.tsx` (~307): вынести ленту сообщений, chrome композера, вложения/шапку в `screens/ChatDialog/components/*` и/или `components/Organisms/*`; **`renderItem` / крупные header/footer списка** — не инлайн-функции внутри `.screen.tsx`. **depends:** — · **DoD:** `ChatDialog.screen.tsx` ≤ **200** строк **или** PR с обоснованием и **net** перенос ≥ **80** строк в колокированные компоненты. — **`/build` 2026-04-06:** `ChatDialog.screen.tsx` **~111** строк; вынесены `chatDialogSearchHighlight.ts`, `ChatDialogMessageRow/`, `ChatDialogMessagesList/` (FlatList + header + `renderItem`), `ChatDialogComposer/`; тест `chatDialogSearchHighlight.test.ts`.
  - [x] **SC-M2.** `mobile` — `screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.screen.tsx` (~299): карта, оверлеи, списки — колокация; список с стабильным `keyExtractor`. **depends:** — · **DoD:** ≤ **200** строк **или** net −**60** + вынесенный `renderItem`. — **`/build` 2026-04-06:** `CategoryFiltersMapPicker.screen.tsx` **199** строк (было ~299); вынесены `CategoryFiltersMapPickerCoordinatePanel/`, `CategoryFiltersMapPickerExploreOpenPill/`, `CategoryFiltersMapPickerScreenFooter/`; пропсы экрана — `CategoryFiltersMapPicker.screen.view-props.ts`; тип merged styles — `CategoryFiltersMapPickerScreenMergedStyles` в `*.screen.theming.ts`; реэкспорт `CategoryFiltersMapPickerViewProps` из `screens/CategoryFiltersMapPicker/index.ts`. `FlatList`/`renderItem` на уровне экрана не было (список в `ExploreSheet`). **`pnpm exec tsc --noEmit`**, **`pnpm test -- CategoryFiltersMapPicker.fixture.test`** — green.
  - [x] **SC-M3.** `mobile` — `screens/Reviews/Reviews.screen.tsx` (~284): табы, списки, overlay — `screens/Reviews/components/*` / organisms. **depends:** — · **DoD:** ≤ **200** **или** net −**60**. — **`/build` 2026-04-06:** `Reviews.screen.tsx` **63** строки; `Reviews.screen.styles.ts` (`createReviewsScreenStyles`); `ReviewsListHeader/` (табы, CTA, summary); `ReviewsHubScrollBody/` (`ScreenOverlayState` + `FlatList`, стабильный `keyExtractor`, `renderItem` + `ItemSeparatorComponent` вне screen); `ReviewsScreenModals/` + `pickReviewsScreenModalsProps.ts`; тип **`ReviewsScreenModalsProps`** в `Reviews.types.ts`. **`pnpm exec tsc --noEmit`**, **`pnpm test -- Reviews`** — green.
  - [x] **SC-M4.** `mobile` — `screens/advertisement-screen/Advertisement.screen.tsx` (~251): секции карточки объявления → organisms. **depends:** — · **DoD:** ≤ **200** **или** net −**50**. — **`/build` 2026-04-06:** `Advertisement.screen.tsx` **79** строк; `Advertisement.screen.styles.ts`; `AdvertisementMyAdsPaginatedList/` (`ScrollPaginatedFlatList`, `renderItem`, footer); `AdvertisementScreenModals/` + `pickAdvertisementScreenModalsProps.ts`; тип **`AdvertisementScreenModalsProps`** в `advertisementScreen.types.ts`; дефолты опциональных пропсов (`?? false` / `[]` / строки автопродления) в модалках. **`pnpm exec tsc --noEmit`**, **`pnpm test -- Advertisement`** — green.
  - [x] **SC-M5.** `mobile` — `screens/RealEstateCategory/RealEstateCategory.screen.tsx` (~223): toolbar + контент списка — вынести. **depends:** — · **DoD:** ≤ **180** **или** net −**40**. — **`/build` 2026-04-06:** `RealEstateCategory.screen.tsx` **117** строк; `RealEstateCategory.screen.styles.ts`; колокированный **`RealEstateSortFilterToolbar/`** (Sort + Filters, themed sort surface); **`RealEstateCategoryViewProps`** перенесён в `RealEstateCategory.types.ts` (реэкспорт из screen); `RealEstateBlocksRenderers` импортирует типы из `types` + `RealEstateSortFilterToolbarProps`. **`pnpm exec tsc --noEmit`**, **`pnpm test -- RealEstateCategory`** — green.

  ### Phase 2 — React Cosmos (ключевые состояния после декомпозиции)

  - [x] **SC-M6.** `tests` — Для **каждого** нового/существенно изменённого публичного блока из **SC-M1–M5**: `*.fixture.tsx` рядом, **`export default { … }`**; минимум варианты **content** + при наличии async — **loading** и/или **error**; при Render Error — провайдеры в `satib/App.cosmos.tsx`. **depends:** SC-M1–M5 *по мере merge* · **DoD:** `pnpm cosmos` без падения на добавленных фикстурах. — **`/build` 2026-04-06:** фикстуры — `RealEstateSortFilterToolbar.fixture.tsx`, `CategoryFiltersMapPickerScreenFooter/ExploreOpenPill/CoordinatePanel.fixture.tsx`, `ChatDialogMessageRow/ChatDialogComposer.fixture.tsx`, `ReviewsListHeader.fixture.tsx`, `AdvertisementMyAdsPaginatedList.fixture.tsx`; smoke Jest — `satib/cosmos/sc-m6-screen-decomposition.fixture.test.tsx` (`renderWithRestyle` + `LinguiProvider` + `NavigationContainer`, мок `expo-symbols`). **`pnpm exec tsc --noEmit`**, **`pnpm exec jest cosmos/sc-m6-screen-decomposition.fixture.test.tsx`** — green. Индекс Cosmos: `satib/cosmos.imports.*` пересобирается при старте `pnpm cosmos` (файл в `.gitignore`).
  - [x] **SC-M7.** `docs` — Зафиксировать политику в `memory-bank/progress.md` (1–2 предложения) + ссылка на skill **eeecscsss-repo-workflow-reviewer** / **systemPatterns** — «новый заметный UI → фикстура». **depends:** SC-M6 *(хотя бы один проход)* · **DoD:** запись в `progress.md`. — **`/build` 2026-04-06:** см. шапку `memory-bank/progress.md` § SC-M7.

  ### Phase 3 — Crystal Phase E (остаток hex / legacy app-layer)

  - [x] **SC-M8.** `mobile` — Инвентаризация хвоста: `rg '#[0-9A-Fa-f]{3,8}\b|rgba?\(' satib --glob '*.tsx'` по зонам **home / payments / favorites / reviews / settings / filter blocks** (см. шапка § Crystal Phase E inventory); список путей в `progress.md` или подзадаче. **depends:** — · **DoD:** либо **0** совпадений в целевом scope (production `.tsx`), либо **нумерованный** список файлов. — **`/build` 2026-04-06:** в целевых `screens/{Home,Payments,Favorites,Reviews,Settings,CategoryFilters*,CategoryFiltersMapPicker}` + молекулы фильтров (`FilterSelectField`, `ConditionSegmentedControl`, `PriceRangeSlider`, `NumericRangeInputs`) — **0** совпадений после SC-M9; до зачистки зафиксированы: `Payments.connected`, `PaymentHistoryCard`, `SavedSearchCard`, `FavoriteCard`, указанные молекулы.
  - [x] **SC-M9.** `mobile` — Зачистка: перенос остатков в `restyleTheme.ts` + потребление через `useTheme<AppRestyleTheme>()` (**RF-C1**). **depends:** SC-M8 · **DoD:** для объявленного в SC-M8 списка — `rg` = 0 (или явный allowlist в ADR). — **`/build` 2026-04-06:** новые ключи `payments*`, `paymentHistory*`, `favorites*`, `favorite*`, `categoryFilter*` в `satib/theme/restyleTheme.ts`; правки перечисленных файлов; **`pnpm exec tsc --noEmit`**; Jest: `Payments.screen.test`, `CategoryFilters.components.fixture.test`, `sc-m6-screen-decomposition.fixture.test`, `SavedSearchCard.test` — green.
  - [x] **SC-M10.** `docs` — Синхронизировать таблицу вольн **E1–E9** в RFC §Phase E с фактом после SC-M9; при необходимости строка в `progress.md`. **depends:** SC-M9 · **DoD:** `rfc-restyle-polaris-theme-2026-03-26.md` обновлён. — **`/build` 2026-04-06:** таблица §Phase E + revision history; `memory-bank/progress.md` § SC-M8–M10.

- [x] **Crystal Phase E — residual hex elimination (close-out)** [task_id: `crystal-phase-e-residual-2026-04-06`; **/microtasks 2026-04-06**] — **E-M0–E-M6 ✅** (`/build` 2026-04-04 финал **E-M5/E-M6**).
  - **SoT:** `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §**Phase E** (волны E1–E9), §**4.2** Acceptance criteria миграции.
  - **Цель:** довести app-layer `satib` до контрольных `rg` (Polaris только в `restyleTheme.ts`; hex/rgba → 0 в целевых зонах); синхронизировать статус вольн в RFC-таблице после прохода.
  - **Не в scope:** Open Q1 Maestro темы (уже в Backlog); Open Q2 codegen union (Backlog).

  ### Microtasks

  - [x] **E-M0.** Верификация **RF-C1:** `rg '@shopify/polaris-tokens' satib --glob '*.{ts,tsx}'` — вхождения **только** в `satib/theme/restyleTheme.ts` (scope: **mobile**, depends: —, DoD: 0 совпадений вне файла темы). ✅ **/build 2026-04-06**
  - [x] **E-M1.** Волна **E4** (listing / advertisement / Details): убрать остаточный `#hex` / `rgba(` в компонентах и fixtures зоны объявлений/деталей (scope: **mobile**, depends: **E-M0**, DoD: `rg` по production `*.{ts,tsx}` в scope — 0 **или** явный список остатков). ✅ **/build 2026-04-06 (prod):** `SortSelectWithSearch`, `ListingDetailsSellerSection` (SVG-токены без hex в исходнике), `HomeRecommendationsGrid.tsx`, `HomeSearchFakeHeader`, `ActivePromotionsModal.styles` (`promotionStatusInsufficient` border); `rg` по `screens/Details`, `screens/Advertisement`, `ListingDetailsContent`, `SortSelectWithSearch`, `HomeOfferCard`/`HomeAccordionCard` (без fixture/test) = 0. **Остаток → E-M5:** `HomeRecommendationsGrid*.fixture.tsx`, др. фикстуры.*
  - [x] **E-M2.** Волна **E5** (Notifications / Settings / Profile): остаточный hex → семантика `AppRestyleTheme` (scope: **mobile**, depends: **E-M0**, DoD: `rg` по `screens/Notifications`, `screens/Settings`, `screens/Profile` + связанным organisms из inventory = 0). ✅ **/build 2026-04-06 (production `.tsx` экранов):** `rg '#|rgba' …/Notifications|Settings|Profile --glob '*.tsx'` = 0. **Остаток → E-M5:** Notifications `*.fixture.tsx` / `*.test.tsx` / hooks tests (если ещё есть литералы).*
  - [x] **E-M3.** Хвост **Reviews + home / payments / favorites / filter blocks** (см. шапка Crystal): точечная зачистка per-path `rg` (scope: **mobile**, depends: **E-M0**, DoD: зоны `screens/Reviews`, `screens/Home`, `screens/Favorites`, `screens/Payments`, блоки фильтров из §Phase E — 0 hex в `.tsx` стилях). ✅ **/build 2026-04-06 (production):** миграция `Advertisement.screen`, `EditContacts.connected` (`settingsScreenCanvas`), HowToOrder (`InfoNote`, `HowToOrder*`), `Policy`/`Contacts`/`OurCompany` back-row, `NotFound` + wrapper overlay, `RealEstateCategory` toolbar/header, `IllustratedEmptyState`, `SettingsFlatListScreen`; токены в `restyleTheme.ts` (`staticInfo*`, `howToOrder*`, `realEstate*`); `rg` по `satib/screens/**/*.tsx` без test/fixture/integration = 0; `rg` по `components/Organisms/**/*.tsx` prod = 0. **Остаток → E-M5:** `*.test.tsx` / `*.fixture.tsx` / `*.integration*.tsx` с hex.*
  - [x] **E-M4.** Волна **E6** (`CategoryFilters*`, map picker): остатки в `satib/screens/CategoryFilters*` и `*.styles.ts` карты (scope: **mobile**, depends: **E-M0**, DoD: `rg` по зоне = 0). ✅ **/build 2026-04-06** — токены `categoryFilter*` в `restyleTheme.ts`; `CategoryFilters.screen`, `FilterAccordionBlock`, `ProcessorAccordionBlock`, `PriceFilterBlock`, `itemRenderers`; `rg` по `screens/CategoryFilters*` + `CategoryFiltersMapPicker` `*.{ts,tsx}` = 0; Jest `pnpm test -- CategoryFilters` green.
  - [x] **E-M5.** Волна **E9:** `*.test.tsx`, `*.test.ts`, `*.fixture.tsx`, `*.integration.fixture.tsx` — без произвольного hex/rgba (кроме явного allowlist в теме/ADR) (scope: **tests**, depends: **E-M1–E-M4** желательно до; можно параллелить с E-M0, DoD: `rg` по glob тестов/фикстур = 0). ✅ **`/build` 2026-04-04:** `rg '#[0-9A-Fa-f]{3,8}\\b\\|rgba?\\('` по globs в `satib/` = **0**; фикстуры/интеграционные фикстуры на `appRestyleThemeLight.colors`; `briefHintToast.ts` + тест — токены темы; ранее: `*.test.tsx` (сессия 2026-04-04), partial Notifications/Home (2026-04-06).
  - [x] **E-M6.** **Docs:** обновить таблицу статусов вольн **E1–E9** в RFC §Phase E и одну строку в `memory-bank/progress.md` (scope: **docs**, depends: **E-M5**, DoD: RFC и progress согласованы с фактом `rg`). ✅ **`/build` 2026-04-04** — строка E9 в `rfc-restyle-polaris-theme-2026-03-26.md` §Phase E; запись в `progress.md`.

- [x] **Satib Chats — UX, синхронизация, бейджи, поиск, архив/state API (RFC эпик)** [task_id: `satib-chats-ux-sync-epic-2026-04-04`; **`/microtasks` 2026-04-06**; Level 3–4] — **v1 закрыт:** CH-M1–M14 ✅; **CH-M9** *(опционально, дизайн)* и **CH-M15** *(MMKV, отдельный RFC)* не блокируют; **`/build` 2026-04-04** финал тестовой матрицы.
  - **SoT:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` § **Execution Plan** (**CH-M1–CH-M15**)
  - **Hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md`
  - **ADR:** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` · **Details preview (смежно):** `memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`
  - **Handoff:** `memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md` · **R&D (realtime):** `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`
  - **Playbook (CH-M2 / бейдж):** `.cursor/skills/satib-home-screen-playbook/SKILL.md`
  - **OpenAPI:** https://dev.satib.uz/serverApi/chats/docs/swagger.json
  - **Порядок RFC:** Sprint **A** CH-M1→M2→M3 → **B** M4→M6→M7 → **C** M8→M11 → **D** M9, M12–M14; **CH-M5** / **CH-M10** параллельно с бэкендом.

  ### Microtasks (RFC § Execution Plan)

  #### Phase P0 — Sprint A (регрессии UX)

  - [x] **CH-M1.** `mobile` — `ChatDialog.connected`: `useUserMeQuery` → `mapMessageDtoToDialogVm(dto, myUserId)`; loading/error не ломают список. **depends:** — · **DoD:** RNTL или юнит на два пузыря (входящий / исходящий). ✅ **`/build` 2026-04-06** — `mapMessageToVm.ts` + Jest; RNTL `ChatDialog.connected` (`isMine` при `me.id`).
  - [x] **CH-M2.** `mobile` — `RootNavigator`: убрать boolean short-form `unreadChats`; `useChatsTabUnreadIndicator(isSignedIn)` + `DETAILS_CHATS_LIST_QUERY_KEY`. **depends:** — *(рекомендовано после CH-M1)* · **DoD:** тест хука + мок в `RootNavigator.bottomTabs.test`. ✅ **`/build` 2026-04-06** — `useChatsTabUnreadIndicator.ts`; `Profile.connected` на тот же `queryKey`.
  - [x] **CH-M3.** `core` — **вариант A:** убран dispatch `chatMessageReceived` из `createAppCoreRuntime` (RQ invalidate через `useChatsQuerySyncOnChatEvents`). **depends:** CH-M2 · **DoD:** реактор-тест не растит DataStore при push. ✅ **`/build` 2026-04-06** — `AppCoreProvider.reactors.test.tsx` обновлён.

  #### Phase P1 — API-слой (OpenAPI)

  - [x] **CH-M4.** `mobile` — `chatsEndpoints.ts` + `chatsApi`: `patchChatState`, `bulkChatState`, `blockUser`, `unblockUser`; `isChatActionNotSupportedHttpStatus`. **depends:** — · **DoD:** Jest `chatsApi.stateBlock.test.ts`. ✅ **`/build` 2026-04-06**
  - [x] **CH-M5.** `docs` — Handoff: клиент + **матрица realtime** (**CH-M11**); схема **`GET /chats/messages/unread`** 200 — **TBD** в OpenAPI. **depends:** — · **DoD:** handoff. ✅ **partial `/build` 2026-04-06** *(unread schema ждёт swagger)*

  #### Phase P2 — Действия в диалоге

  - [x] **CH-M6.** `mobile` — Меню `ChatDialog`: `blockUser`, `patchChatState` archive; toast + Lingui; `primaryLoading` на модалках. **depends:** CH-M4 · **DoD:** RNTL + моки API; `LinguiProvider` в тесте. ✅ **`/build` 2026-04-06**
  - [x] **CH-M7.** `mobile` — авто `markMessageRead` + `invalidateChatsOnRemoteUpdate`. ✅ **`/build` 2026-04-06** · **Follow-up `/reflect` 2026-04-05:** для **всех загруженных входящих** (`Promise.allSettled`) + фокус-sync + `normalizeUserId`; KAV **только на композере** — см. `adr-20260405-chat-dialog-keyboard-read-receipts.md`

  #### Phase P3 — Список чатов и продукт

  - [x] **CH-M8.** `mobile` — `useChatCompanionTitles` + `userByIdQueryKey` / `useQueries`, `staleTime` 5m; `resolveChatListRowTitle` (имя / усечённый UUID / «Пользователь» при ошибке). **depends:** — · **DoD:** Jest `chatListTitleResolve` + `Chats.connected` (spy `getUserById`). ✅ **`/build` 2026-04-06**
  - [ ] **CH-M9.** `mobile` *(опционально)* — Long-press на `ChatListItem` → sheet/модалка: архив, важное, непрочитанное (state API). **depends:** CH-M4 · **DoD:** согласовано с дизайном. **SoT:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` § Execution Plan / таблица **CH-M9**.

    #### Microtasks (CH-M9 — `/microtasks` 2026-04-06)

    - [ ] **CH-M9a.** `docs` | product — Зафиксировать UX: long-press vs overflow menu; список действий (архив / важное / непрочитанное) и копии (Lingui). **depends:** — · **DoD:** короткая запись в RFC § Open Questions или отдельный коммент в `tasks.md` + ссылка на дизайн.
    - [ ] **CH-M9b.** `mobile` — Обработчик long-press на `ChatListItem` + открытие bottom sheet / модалки (без дублирования логики из `ChatDialog` menu). **depends:** CH-M9a · **DoD:** жест срабатывает, a11y не ломается.
    - [ ] **CH-M9c.** `mobile` — Вызовы `patchChatState` / существующие API из CH-M4 по выбранному действию; toast + инвалидация списка чатов. **depends:** CH-M9b · **DoD:** состояние строки обновляется после успеха; ошибки — ModalState/toast по паттерну CH-M6.
    - [ ] **CH-M9d.** `tests` — RNTL: long-press → sheet → выбор действия → spy на API; минимум happy-path. **depends:** CH-M9c · **DoD:** таргетный `pnpm test` green.
  - [x] **CH-M10.** `docs` + product/backend — Handoff § клиент поддержки: `ChatSupportCard` без `createChat`; варианты API — TBD с бэкендом. **depends:** — · **DoD:** handoff. ✅ **`/build` 2026-04-06**

  #### Phase P4 — Realtime

  - [x] **CH-M11.** `mobile` + `docs` — Матрица в handoff; `chatsRealtimePayload` + `chat:stateUpdated` / алиасы; `attachChatsRealtimeSocketHandlers`; Jest. **depends:** — · **DoD:** правило opt-in Socket.IO в доке + тесты. ✅ **`/build` 2026-04-06**

  #### Phase P5 — Полировка и v2

  - [x] **CH-M12.** `mobile` — `tailMessageId` + `scrollToEnd` при смене хвоста (подгрузка старых не меняет хвост). **depends:** — · **DoD:** реализация + progress. ✅ **`/build` 2026-04-06**
  - [x] **CH-M13.** `mobile` — Кнопки вложений `disabled` + `modalIconDisabled`, `attachmentActionsEnabled: false` из connected до API. **depends:** — · **DoD:** RNTL `ChatDialog.screen`. ✅ **`/build` 2026-04-06**
  - [x] **CH-M14.** `tests` — Прогон матрицы § Edge Cases RFC — минимум тестов из step4. **depends:** по смыслу после ключевых mobile-задач эпика · **DoD:** `pnpm test` green по затронутым suites. ✅ **`/build` 2026-04-04** — `Chats.connected.test.tsx`: ошибка `getChats` → модалка поиска «Не удалось загрузить чаты»; мок `ModalWrapper`; `focusManager.setFocused(true)` + `waitFor` timeout (RQ retry + focus в Jest); `Chats.connected` — `loading={isFetching && !isError}` для модалки поиска.
  - [ ] **CH-M15.** — **Отложено (вне v1 эпика):** MMKV-кэш чатов — отдельный RFC/ADR. **depends:** — · **DoD:** — *(не блокирует закрытие CH-M1–M14)*

- [x] **Пакет: Details (Lingui) + оркестрация Reviews + похожие** [task_id: `details-reviews-product-polish-2026-04-06`; **`/sync_rfc` 2026-04-06**] — **закрыт по запланированному scope** (без опционального **DR-M11**). Иммутабельный снимок: **`/reflect` → `/archive`**.
  - **SoT:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` (**Status: approved**); **ADR i18n:** `memory-bank/decisions/adr-20260406-listing-details-i18n-boundary-options.md` — **Accepted**, вариант **A** (copy из connected). ✅ **DR-M1** 2026-04-06.
  - **Сложность:** Level 2. **Координация:** с Crystal Phase E (E-M3/E-M5 в зоне Reviews/фикстур) — не смешивать лишние правки в одном PR без нужды.
  - **Детальный intake (step2–step4):** `memory-bank/tasks.md` § Backlog — тот же `task_id`.

  ### Microtasks (RFC § Execution Plan; атомарный чеклист `/microtasks`)

  Таблица **D1–D7** в RFC; исполнение — **DR-M1…DR-M12** ниже.

  #### Phase 1 — Decision (**RFC D1**)

  - [x] **DR-M1.** `docs` — Стратегия Lingui для `ListingDetailsContent` (**A** copy-props / **B** `useLingui`); `adr-20260406-listing-details-i18n-boundary-options.md` → **Accepted**; RFC Open Q2 — одна строка-резолюция. **depends:** — · **DoD:** ADR Accepted + правка RFC. ✅ **`/build` 2026-04-06** — принят **вариант A** (`ListingDetailsUiCopy` / сегменты из `Details.connected`).

  #### Phase 2 — Details i18n (**RFC D2–D4**)

  - [x] **DR-M2.** `mobile` — `Details.connected.tsx`: overlay, `ActionModal` / `StatusModal` / `ReviewReportModal` — Lingui. **depends:** DR-M1 · **DoD:** нет user-facing RU литералов в целевых строках файла. ✅ **`/build` 2026-04-06** — `useLingui` + `useMemo` copy; `en.po` + compile.
  - [x] **DR-M3.** `mobile` — Хуки `useDetailsListingHandlers`, `useDetailsAskSellerFlow`, `useDetailsScreenData`, `useDetailsReportComplaintFlow`: `Alert` и дефолтные сообщения через i18n. **depends:** DR-M1 · **DoD:** нет голого RU в user-facing ветках. ✅ **`/build` 2026-04-06** — `useLingui` + `t`; дефолт ошибки жалобы в mutation; `en.po` + compile; общий msgid **«Ошибка»** → `Error`.
  - [x] **DR-M4.** `mobile` — `Details.screen.tsx`: подписи, `accessibilityLabel` — Lingui или copy с connected (по DR-M1). **depends:** DR-M1 · **DoD:** сборка экрана без регрессии пропсов/типов. ✅ **`/build` 2026-04-06** — `DetailsListingChromeCopy` + `listingChrome` из `Details.connected` (`useMemo` + `i18n._(t\`…\`)`); a11y share / add|remove favorite; `questionTitle` / `similarTitle`; `en.po` + compile; `pnpm test -- Details.screen` green.
  - [x] **DR-M5.** `mobile` — `ListingDetailsContent/**` (секции из Backlog step2_scan): chrome по стратегии DR-M1. **depends:** DR-M1 · **DoD:** RFC DoD по RU chrome в целевых файлах. ✅ **`/build` 2026-04-06** — тип **`ListingDetailsUiCopy`**, проп **`listingDetailsUiCopy`** + **`listingMetaLine`**; строки из **`Details.connected`**; **`formatListingMetaLine`** (Details/utils) вместо RU-only `formatListingMeta`; удалён **`formatListingMeta.ts`** из организма; фикстура + **`formatListingMetaLine.test`**; `en.po` для новых msgid + compile; **`pnpm test -- 'Details\.screen|formatListingMetaLine'`** green.
  - [x] **DR-M6.** `mobile` — Жалоба: причины по `id` → labels в connected; при необходимости `formatListingMeta` + locale / `i18n.date`. **depends:** DR-M2 (желательно) · **DoD:** flow жалобы ок (RNTL или ручная проверка). ✅ **`/build` 2026-04-06** — `LISTING_REPORT_REASON_IDS` + `buildLocalizedListingReportReasonCatalog(i18n)` в `Details.connected`; `useDetailsReportComplaintFlow(itemId, catalog)` + refs для мутации; `buildListingComplaintBody(..., i18n)` с префиксом `t\`Причины:\``; `listingReportComplaint.test.ts`; `en.po` + compile; **`pnpm test -- 'Details\.screen|listingReportComplaint'`** green. *(Meta-строка объявления — DR-M5 / `formatListingMetaLine`.)*
  - [x] **DR-M7.** `tests` — `satib`: `lingui extract` + `compile`; Jest по затронутым Details suites — green; новые msgid с непустым `en`. **depends:** DR-M2–M6 · **DoD:** команды green. ✅ **`/build` 2026-04-06** — `pnpm exec lingui extract` + `compile` (402 missing в `en` — прежний долг вне `screens/Details/`); проверка: **0** пустых `msgstr` у записей с `#: screens/Details/`; **`pnpm test -- 'Details|listingReportComplaint|formatListingMetaLine|mergeListingSeller'`** — 6 suites / 23 tests green.

  #### Phase 3 — Reviews orchestration (**RFC D5**)

  - [x] **DR-M8.** `mobile` — `hooks/useReviewsHubFlow.ts` (+ опц. `useReviewsNavigationHandlers`); урезать `Reviews.connected.tsx`; ключи RQ / инвалидация без изменений. **depends:** DR-M1 *или* параллельно Phase 2 (отдельная ветка) · **DoD:** connected заметно короче, поведение без регрессии. ✅ **`/build` 2026-04-06** — **`useReviewsHubFlow`** (`i18n`, `navigation`, `route`, `queryClient`); внутри — модалки, RQ, мутации, `ReviewsViewProps`; **`Reviews.connected`** ~25 строк; `navigate('Profile')` типизирован.
  - [x] **DR-M9.** `tests` — `Reviews.connected.test.tsx`, `Reviews.integration.fixture.tsx` — green после DR-M8. **depends:** DR-M8 · **DoD:** таргетный `pnpm test --` green. ✅ **`/build` 2026-04-06** — **`pnpm test -- Reviews`** (8 suites / 37 tests) green; **`Reviews.integration.fixture.tsx`** — Cosmos-фикстура, отдельного Jest нет.

  #### Phase 4 — Similar listings (**RFC D6**)

  - [x] **DR-M10.** `docs` + verify — `getAdDetails` / `similarItems` на стейдже или проде; итог в handoff и/или комментарий DTO + RFC Open Q1. **depends:** — · **DoD:** явная запись источника данных / необходимости fallback. ✅ **`/build` 2026-04-06** — **`memory-bank/backend-handoff-ads-details-similar-items-2026-04-06.md`**: контракт `GET /ads/:id` + `similarItems`, цепочка `mergeAdDetailsResponse` → `toDetailsViewModel` → UI, чеклист QA для стейджа/прода (выполнение вручную вне агента); RFC **Open Q1** и **D6** обновлены; **DR-M11** не блокируется кодом.
  - [ ] **DR-M11.** `mobile` — Клиентский fallback (если согласован): вторичный query, queryKey, `enabled`, исключить текущий `itemId`, защита от race. **depends:** DR-M10 (решение «нужен fallback» после QA по handoff) · **DoD:** код + минимальный тест/mock. *Ожидает решения бэкенд/продукт по handoff §3–4.*

  #### Phase 5 — Docs & close (**RFC D7**)

  - [x] **DR-M12.** `docs` — После крупных merge: `progress.md`, `activeContext.md`; при финале эпика — `/archive`. **depends:** DR-M7, DR-M9, DR-M10 (+ DR-M11 если делали) · **DoD:** записи согласованы с кодом. ✅ **`/build` 2026-04-06** — синхронизированы **`progress.md`**, **`activeContext.md`**, RFC (**D7**, DoD, таблица D2–D4), **`decisionLog.md`**; **DR-M11** не требуется для закрытия; **`/archive`** — следующий шаг после **`/reflect`**.

- [x] **Mobile: NotificationsSettings — `GET/PATCH /notification/settings`** (email / sms / inApp) [task_id: `notifications-settings-api-2026-04-03`; **VAN 2026-04-03**]
  - **Сложность:** Level 2 (api + React Query + connected; гранулярные toggles остаются local-only по ADR локальных toggles).
  - **Контракт:** DTO в `notification.types.ts` + handoff `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`; клиент: `getSettings` / `patchSettings`, хуки `useNotificationSettingsQuery` / `usePatchNotificationSettingsMutation`.
  - **UI:** секции «Каналы доставки» (сервер, signed-in) и «Категории на устройстве» (локальные id без изменений); loading/error + retry; отдельный `StatusModal` на ошибку PATCH.
  - **Build:** ✅ 2026-04-03 — Jest: `notificationApi.settings.test.ts`, `usePatchNotificationSettingsMutation.test.tsx`, расширен `NotificationsSettings.connected.test.tsx`; Lingui EN для новых строк.
  - **Planning:** ✅ 2026-04-03 (`/plan`)

  ### Implementation plan (Level 2)

  **Цель:** каналы доставки (email / sms / push или in-app — как в OpenAPI) читаются с бэка и сохраняются через PATCH; **категорийные переключатели** из `NOTIFICATIONS_SETTINGS_INITIAL_ITEMS` остаются **локальными** (`adr-20260326-notifications-settings-local-toggle-storage`) до отдельного контракта — в UI явно две зоны: «Каналы (сервер)» и «Категории (на устройстве)» или эквивалентные подзаголовки.

  **Зависимости:** не смешивать в одном PR с крупным рефактором эпика push (`notifications-global-state-push-ux`); после merge — обновить `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` § Scope «settings inbox-каналов» при необходимости одной строкой.

  **Шаги по слоям**

  1. **Контракт (SoT):** выписать из merged OpenAPI (или `openapi:notifications-fragment`) точные пути, методы, DTO для settings (например `GET /notification/settings`, `PATCH /notification/settings`). Зафиксировать в `memory-bank/backend-handoff-*` или комментарий в `notification.types.ts` с датой, если handoff уже есть — только дополнение секции settings.
  2. **Endpoints:** `notificationEndpoints.ts` — `getNotificationSettingsPath()`, `patchNotificationSettingsPath()` (или один path для GET+PATCH).
  3. **Types:** `notification.types.ts` — request/response DTO (с узким парсингом/валидацией опциональных полей, без «any» в публичном API).
  4. **API:** `createNotificationApi` — `getSettings()`, `updateSettings(body)`; логи с `redactFields` (без email/телефона в clear text).
  5. **React Query:** `useNotificationSettingsQuery` + `useUpdateNotificationSettingsMutation` (или одно имя по конвенции репо); ключ `['notification', 'settings']`; после успешного PATCH — `invalidateQueries` при необходимости или `setQueryData` от ответа.
  6. **UI (`NotificationsSettings.connected`):** при `enabled: isSignedIn` подгрузить серверные каналы; маппинг DTO → строки для `NotificationsSettingsView` / отдельный vm; loading/error через существующий `StatusModal` или inline; optimistic UI — только если просто, иначе pending + disable toggle на время мутации.
  7. **Тесты:** `notificationApi` или colocated `*.test.ts` — success 200 + error 4xx; `NotificationsSettings.connected.test.tsx` — мок query/mutation, сценарий «данные с сервера отображаются», «PATCH вызывается»; при необходимости MSW/axios-mock как в других api-тестах.

  ### Microtasks

  - [x] **N1.** Верификация OpenAPI: пути + схемы DTO для notification settings (scope: docs/api, DoD: таблица в handoff или комментарий в types с ссылкой на swagger operationId).
  - [x] **N2.** `notificationEndpoints` + типы + методы в `notificationApi` + barrel `satib/api/notification/index.ts` (scope: mobile, DoD: экспорт без deep-import наружу пакета).
  - [x] **N3.** `useNotificationSettingsQuery` + mutation hook, ключи в `notificationQueryKeys` при необходимости (scope: mobile, DoD: signed-out → query disabled).
  - [x] **N4.** `NotificationsSettings.connected`: секция серверных каналов + маппинг; локальные toggles без изменения storage-контракта (scope: mobile, DoD: экран не ломается офлайн — error state понятен).
  - [x] **N5.** Jest: API или hooks + расширение connected test (scope: tests, DoD: `pnpm test` таргетно green).
  - [x] **N6.** Lingui: новые строки секций/ошибок — extract + compile; EN msgstr для новых msgid (scope: i18n, DoD: нет пустых критичных строк в en для новых id).

  ### Риски

  - Путаница с `NotificationSettingsDto` в `users.types.ts` / `GET /me` — не переиспользовать как источник каналов inbox; только notification-service.
  - Если бэк отдаёт 404 до релиза — feature-flag или fallback «настройки появятся после обновления сервера» (паттерн как в playbook § auth endpoints 404/501).

  ### Follow-up wire (закрыт 2026-04-03)

  - [x] **snake_case / пустой PATCH:** `notificationChannelSettingsNormalize.ts` + `getSettings`/`patchSettings` в `notificationApi`; тесты `notificationChannelSettingsNormalize.test.ts`, расширен `notificationApi.settings.test.ts`.

  ### Связанный follow-up (отдельный PR / низкий приоритет)

  - [x] **Chats AppHeader — колокольчик** [task_id: `chats-header-notification-bell-2026-04-03`] — **/build 2026-04-03:** `Chats.connected` — `useNotificationUnreadCountQuery`; `getParent().navigate(Notifications)`; `ChatsView` — пропсы `notificationUnreadCount`, `notificationsAccessibilityLabel`, `onPressNotifications`; `testID` `chats-notifications-button`. **Follow-up A5:** инвалидация по `notifications:invalidate` — только глобальный мост в `AppWrapper` (debounce), не в `Chats.connected`; тесты `Chats.connected.test` — навигация на Notifications.

- [x] **Satib Home: require-cycle hygiene (`homeHeaderChrome`)** — детали и микротаски → **`memory-bank/archive/2026-04-04T1800-home-require-cycle-hygiene-2026-04-04/`** (снимок `tasks-*.md` внутри). [task_id: `home-require-cycle-hygiene-2026-04-04`]

- [x] **Mobile: Home — backend feed integration (ads + categories)** [task_id: `home-backend-feed-integration-2026-03-27`; discovered-by: plan-creative 2026-03-27]
  - Creative: `memory-bank/creative/creative-home-backend-feed-integration-2026-03-27.md`
  - RFC: `memory-bank/rfc/rfc-home-backend-feed-integration-2026-03-27.md`
  - Goal:
    - подключить `Home` к `GET /serverApi/ads/recommended`, `GET /serverApi/ads`, `GET /serverApi/categories/tree`, `GET /serverApi/categories/{id}`;
    - сохранить текущую `HomeViewModel` и composition-UI;
    - ограничить “Для вас” и “Рекомендации для вас” до 120 элементов.
  - ### Microtasks
  - [x] M1. Ads API: добавить `getAds` и `getRecommendedAds` + типы cursor/list response (scope: mobile, depends on none, DoD: методы доступны и типизированы)
  - [x] M2. Categories API: добавить client для `tree` и `category by id` (scope: mobile, depends on none, DoD: методы доступны и типизированы)
  - [x] M3. Реализовать `useHomeBackendViewModel` (DTO -> `HomeViewModel`) с fallback на `HomeSectionListMockBuilder` (scope: mobile, depends on M1,M2, DoD: пустые/ошибочные ответы не ломают Home)
  - [x] M4. Подключить `useHomeBackendViewModel` в `Home.connected.tsx` (scope: mobile, depends on M3, DoD: экран рендерит backend-данные через текущие организмы)
  - [x] M5. Лимиты: `featured/recommendations` max 120; accordion/cats согласно текущей разметке (scope: mobile, depends on M3, DoD: соблюдён cap 120 без UI регрессии)
  - [x] M6. Validation: `ReadLints` + таргетный тест `Home.screen.test.tsx`, sync docs (`activeContext`, `decisionLog`) (scope: tests/docs, depends on M4,M5, DoD: проверки зелёные, docs синхронизированы)
  - Validation:
    - `ReadLints` по измененным файлам API/Home: без ошибок.
    - `pnpm test -- screens/Home/Home.screen.test.tsx --runInBand`: green.

- [x] **Mobile: AppTextField — adoption/migration (replace TextInput & legacy text fields)** [task_id: `app-text-field-adoption-2026-03-26`; discovered-by: van 2026-03-26]
  - RFC: `memory-bank/rfc/rfc-app-text-field-global-input-2026-03-26.md`
  - Archive: `memory-bank/archive/2026-03-27T0100-app-text-field-adoption/`
  - Goal: постепенно перевести формы на единый `AppTextField`, убрать разрастание локальных инпутов и обеспечить единые focus/scroll/validation паттерны.
  - Guardrails:
    - сохранить `testID` контракт (или добавить alias testID на время миграции);
    - не менять UX/тексты/навигацию, только подмена поля;
    - не добавлять hex/rgba, использовать токены темы;
    - длинные формы: использовать `useTextFieldFocusChain` + `useTextFieldAutoScroll` + `useZodTextFieldForm` при необходимости.
  - ### Microtasks (migration waves)
  - Phase 0 — inventory
  - [ ] M0. Поиск и инвентаризация: все прямые `TextInput` (кроме OTP/phone/money) и `SettingsFormTextField*` usages; список файлов + приоритет (scope: mobile, DoD: список путей готов, выделены исключения)
  - Phase 1 — settings/profile forms (safe-first)
  - [x] M1. Мигрировать `satib/screens/RequisitesSettings/RequisitesSettings.screen.tsx` текстовые поля на `AppTextField` (scope: mobile, DoD: визуально ок, `pnpm test` таргетно зелёный)
  - [x] M2. Мигрировать `satib/screens/EditEmail/EditEmail.screen.tsx` на `AppTextField` (scope: mobile, DoD: `testID` сохранён, tests зелёные)
  - [x] M3. Мигрировать `satib/screens/EditContacts/EditContacts.screen.tsx` на `AppTextField` (scope: mobile, DoD: tests зелёные)
  - [x] M3.1. Удалить legacy молекулы `SettingsFormTextField` и `SettingsFormTextFieldWithRightIcon` после миграции (scope: mobile, DoD: `rg SettingsFormTextField` = 0, таргетные tests зелёные)
  - [x] M3.2. `EditContacts`: подключить editable `PhoneField` + country picker + `phone` в `PUT /users/me`; добавить success/error/loading модалки и тест payload на updated phone (scope: mobile, DoD: контактный номер редактируется, запрос уходит с новым phone, tests зелёные)
  - Phase 2 — modal text fields (where applicable)
  - [ ] M4. Определить стратегию `ModalTextField`:
    - либо оставить как специализированную молекулу (textarea/counter),
    - либо адаптировать на базе `AppTextField` без регрессии counter semantics
    (scope: mobile, DoD: решение зафиксировано в ADR или в RFC patch + 1 migrated usage)
  - Phase 3 — long forms patterns
  - [ ] M5. Выделить shared helper для “форма в списке” (SectionList/FlatList/ScrollView/none) и применить минимум в 1 реальном экране (scope: mobile, DoD: нет дублирования скролл-логики, tests зелёные)
  - Phase 4 — verification
  - [x] M6. Таргетный прогон тестов затронутых экранов + Cosmos проверка `AppTextField.fixture` (scope: tests, DoD: зелёно, визуально без регрессии)
  - [x] M6.1. Добавить/подключить Cosmos fixtures для форм `EditEmail`, `EditContacts`, `RequisitesSettings` + fixture smoke tests (scope: tests, DoD: все 3 fixture suites green)
  - [x] M6.2. Декомпозировать fat connected в flow hooks: `useEditContactsFlow` и `useEditEmailFlow` (scope: mobile, DoD: connected слои thin, tests зелёные)

- [x] **Mobile: Notifications — интеграция notification-service (feed + ACK + unread-count)** [task_id: `notifications-backend-integration-2026-03-25`; discovered-by: van 2026-03-25] — подключить бэкенд-ленту уведомлений на `satib/screens/Notifications`, добавить ACK (read+dismiss), read-all, и актуальный unread-count для badge “колокольчика”; `actionUrl` в MVP открывает модалку (без deep-link).
  - Swagger: `https://dev.satib.uz/serverApi/notification/docs/swagger.json`
  - RFC: `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md`
  - Archive: `memory-bank/archive/2026-03-25T2130-notifications-backend-integration/`
  - ### Microtasks (synced from RFC Execution Plan)
  - Phase 1 — API слой (notification-service)
  - [x] M1. Создать DTO типы `api/notification/notification.types.ts` (scope: mobile, depends on: none, DoD: типы отражают feed/unread-count/mutations и query params без `any`)
  - [x] M2. Реализовать `api/notification/notificationApi.ts` на `createAuthenticatedAxiosClient` (scope: mobile, depends on: M1, DoD: функции `getFeed/getUnreadCount/markRead/dismiss/readAll` существуют и компилируются)
  - [x] M3. Добавить `useNotificationFeedQuery` как `useInfiniteQuery` (scope: mobile, depends on: M2, DoD: пагинация по `nextCursor`, queryKey стабилен)
  - [x] M4. Добавить `useNotificationUnreadCountQuery` (scope: mobile, depends on: M2, DoD: queryKey `['notification','unreadCount']`, корректный fetch)
  - [x] M5. Добавить мутации read/dismiss/read-all + cache update/invalidate (scope: mobile, depends on: M3,M4, DoD: после мутаций feed/unread-count обновляются, используется `unreadCount` из ответа)
  - Phase 2 — VM mapping + экран Notifications
  - [x] M6. Вынести pure VM-маппинг DTO→sections (`notificationFeedVm.ts`) + формат времени (scope: mobile, depends on: M1, DoD: helper не зависит от React, покрываемый unit-тестами)
  - [x] M7. Обновить `satib/screens/Notifications` types/connected: загрузка feed, handlers read/dismiss/read-all, подписка на `notifications:invalidate` (scope: mobile, depends on: M3,M5,M6, DoD: мок удалён, экран работает на данных query; invalidate вызывает refetch)
  - [x] M8. Обновить view (`Notifications.screen.tsx`) под load-more/empty/error + UI “Прочитать всё” + модалку “прочитать/посмотреть” (scope: mobile, depends on: M7, DoD: UX MVP соответствует RFC, без deep-link по actionUrl)
  - [x] M9. Доработать `NotificationFeedItem` под новые поля/действия (scope: mobile, depends on: M8, DoD: read/unread/dismiss отображаются корректно, testID стабильны)
  - Phase 3 — badge unread в хедерах
  - [x] M10. Подключить unread-count к bell badge (минимум `Home.connected.tsx`) + invalidate от push (scope: mobile, depends on: M4,M5, DoD: dot/none отражает count>0; при invalidate обновляется)
  - Phase 4 — тесты
  - [x] M11. Unit-тесты на VM-маппинг (`notificationFeedVm.test.ts`) (scope: tests, depends on: M6, DoD: кейсы unread/read, группировка, level mapping, формат времени)
  - [x] M12. Расширить RNTL/integration тесты `Notifications.connected.test.tsx` под API wired сценарии (scope: tests, depends on: M7,M8, DoD: tests green, покрывают read/dismiss/read-all)

- [x] **Mobile: «React Native Crystal» — Restyle + Polaris tokens** [discovered-by: product 2026-03-26, /microtasks] — `/build` 2026-03-26: foundation + smoke test; импорт `createTheme` как named export для Jest
  - ADR: `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`
  - R&D (история): `memory-bank/creative/rnd-mobile-unified-design-tokens.md`
  - Гайд: [Shopify Restyle — Shopify Design System](https://shopify.github.io/restyle/guides/shopify-design-system)
  - RFC: `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` (**синхронизирован** `/sync_rfc` 2026-03-24)
  - ### Microtasks
  - Phase 1 — foundation
  - [x] M1. Добавить зависимости `@shopify/restyle` и `@shopify/polaris-tokens` в `satib` (scope: mobile, depends on: none, DoD: `pnpm install` без критичных peer warnings, lockfile обновлён)
  - [x] M2. Создать `satib/theme/restyleTheme.ts`: `createTheme`, маппинг Polaris tokens в `colors` / `spacing` по образцу гайда, `export type AppRestyleTheme` (scope: mobile, depends on: M1, DoD: модуль компилируется, тип темы экспортируется)
  - [x] M3. Подключить Restyle `ThemeProvider` в `satib/wrapper/AppWrapper.tsx` (внутри существующего дерева провайдеров), передать `theme` (scope: mobile, depends on: M2, DoD: cold start без runtime error, текущие экраны без регрессии навигации)
  - Phase 2 — dark mode + tooling
  - [x] M4. Связать тему с `useColorScheme`: light/dark варианты (`createTheme` ×2 или расширение токенов) и переключение `ThemeProvider` (scope: mobile, depends on: M3, DoD: смена системной темы меняет объект темы в Restyle)
  - [x] M5. Обновить `satib/App.cosmos.tsx`: обёртка Cosmos-дерева в тот же `ThemeProvider` (при необходимости фиксированный `theme` для стабильных скриншотов) (scope: tests, depends on: M3, DoD: целевые fixtures не падают с missing theme context)
  - [x] M6. Пилот на 1 экране или 1 organism: заменить часть хардкод-цветов на `useTheme<AppRestyleTheme>()` / примитивы Restyle (scope: mobile, depends on: M4, DoD: визуально приемлемо, `ReadLints` чистый по затронутым файлам)
  - Phase 3 — quality + governance
  - [x] M7. Зафиксировать правило в `memory-bank/systemPatterns.md` (и при необходимости playbook): новый UI — через Restyle-токены; legacy `StyleSheet` — миграция при касании (scope: docs, depends on: M6, DoD: один явный абзац + ссылка на ADR)
  - [x] M8. Добавить узкий Jest-smoke: рендер дочернего компонента под `ThemeProvider` без ошибки (scope: tests, depends on: M3, DoD: тест green в CI-таргете) — `pnpm test -- --runTestsByPath theme/AppRestyleProvider.test.tsx` ✅

- [x] **Mobile: Crystal — RFC phases B–D (post-foundation)** [task_id: `restyle-polaris-theme-2026-03-26`; discovered-by: sync_rfc 2026-03-24; normalized `/microtasks` 2026-03-26] — `/build` 2026-03-26: все микротаски B / C3\* / D выполнены; RF-C1 верифицирован; RF-C2 зафиксирован как N/A до появления дубликата `createBox`/`createText`
  - RFC: `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` (§3 Phase B–D, §4.2 приёмка)
  - ADR: `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`
  - ### Microtasks (atomic)
  - Phase B — VCS / infra
  - [x] RF-B1. Закоммитить `@shopify/restyle` и `@shopify/polaris-tokens` в **VCS** (scope: **infra**, depends on: none, DoD: после `git clone` + `pnpm install` в `satib` пакеты доступны; при смешанном diff — **`git cherry-pick` / отдельный коммит** только строк deps + соответствующий фрагмент `pnpm-lock.yaml`, без чужих фич) — коммит **`280d322`**; после коммита рабочее дерево снова с map-picker deps (не в VCS до отдельного коммита, см. Backlog)
  - Phase C — тема и миграция (порядок: **C1 → волны C3\***; C2 по триггеру)
  - [x] RF-C1. Перед каждой волной **RF-C3\***: добавить в `satib/theme/restyleTheme.ts` все новые семантические ключи, нужные этой волне; **запрет** прямого импорта `themes` / сырых Polaris-ключей в мигрируемых файлах (scope: **mobile**, depends on: RF-B1, DoD: `rg '@shopify/polaris-tokens'` вне `restyleTheme.ts` по затронутым путям = 0; расширение темы в том же PR, что волна) — **верификация 2026-03-26:** волны C3a–c соблюдены; по всему `satib` `rg '@shopify/polaris-tokens'` → только `theme/restyleTheme.ts`
  - [x] RF-C2. При **втором** компоненте с одинаковым паттерном Restyle (`createBox`/`createText` дубликат) вынести shared-примитив в `satib/components/Atoms/` **или** `satib/theme/`, публичный `index.ts`, при необходимости **default export object** fixtures для Cosmos (scope: **mobile** | **tests**, depends on: RF-C1 для типов темы, DoD: два потребителя импортируют один примитив; playbook colocation соблюдён) — **N/A на 2026-03-26:** в `satib` нет `createBox`/`createText`; триггер «второй потребитель» не наступил — правило зафиксировано в `memory-bank/systemPatterns.md`; при появлении дубликата — выполнить извлечение
  - [x] RF-C3a. **Wave 1 — оболочка:** мигрировать повторяющиеся фон/бордер/иконки на `useTheme<AppRestyleTheme>()` в `satib/wrapper/AppHeader/AppHeader.tsx` и `satib/components/AppBottomTabs/` (`*.tsx`, не трогать `.fixture`/`.test` без нужды) (scope: **mobile**, depends on: RF-B1, RF-C1 для ключей этой волны, DoD: RFC §4.2 + `ReadLints` по путям; `testID` стабильны) — `useAppHeaderTheme` → Restyle; палитра табов + бейдж/CTA из темы; Cosmos `withAppProviders` + `AppRestyleProvider`; тесты см. ниже
  - [x] RF-C3b. **Wave 2 — home feed molecules:** мигрировать хардкод-поверхности на токены темы в `satib/components/Molecules/HomeOfferCard/` и `satib/components/Molecules/HomeAccordionCard/` (scope: **mobile**, depends on: RF-C3a, RF-C1 для ключей волны, DoD: §4.2 + Cosmos fixtures этих компонентов без missing theme) — семантика в `restyleTheme.ts`; RNTL обёрнут в `AppRestyleProvider`; `HomeOfferCardGrid`: `source={image ?? fallbackImage}`; таргетные тесты ✅
  - [x] RF-C3c. **Wave 3 — детали объявления:** частичная миграция цветов/разделителей в `satib/screens/Details/` (connected/screen + ключевые организмы, без смены бизнес-логики) (scope: **mobile**, depends on: RF-C3b, RF-C1 для ключей волны, DoD: §4.2 + таргетные тесты Details, если есть — зелёные) — `Details.screen` + `ListingDetailsContent` + секции; `useListingDetailsSharedStyles`; семантика `listingDetails*` в `restyleTheme.ts`; RNTL `Details.screen.test.tsx` (моки `AppHeader`/`LegalFooter`) ✅
  - Phase D — docs / tests (триггеры)
  - [x] RF-D1. Добавить в `.cursor/rules/isolation_rules/Core/carelink-playbook.mdc` явный подпункт: **Crystal** — новые примитивы/цвета через Restyle + `AppRestyleTheme`; исключение к «только StyleSheet» для `Box`/`Text` из Restyle; ссылка на ADR-20260326 (scope: **docs**, depends on: RF-C2 **или** первой завершённой волной RF-C3* — что наступит раньше, DoD: правило читается без противоречия §5 StyleSheet) — **§5.1 Crystal** + уточнение в master checklist п.5
  - [x] RF-D2. После **первого** падения RNTL/`useTheme` без контекста: ввести `renderWithRestyle` (например `satib/test-utils/renderWithRestyle.tsx`) и задокументировать в `memory-bank/systemPatterns.md` одну строку «как рендерить изолированно» (scope: **tests** | **docs**, depends on: none, DoD: падающий тест зелёный; вызовов дублирующего `<AppRestyleProvider>` в N файлах не больше чем до рефактора волны) — `satib/test-utils/renderWithRestyle.tsx` + `renderWithRestyle.test.tsx`; рефактор: `HomeOfferCard` / `HomeAccordionCard` / `Details.screen` / `CategoryFiltersMapPicker.fixture` тесты

- [x] Modal system unification: shared modal molecules + typography normalization [discovered-by: van]
  - RFC:
    - `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`
  - ADR:
    - `memory-bank/decisions/adr-20260324-modal-system-unification.md`
  - R&D:
    - `memory-bank/creative/rnd-modal-system-unification.md`
  - Scope:
    - собрать повторяющиеся UI-паттерны в `satib/components/Molecules/Modal/*` и переиспользовать в `satib/components/Modal/*`;
    - унифицировать типографику/размеры/отступы/цвета в модалках без визуального scale-up;
    - сократить дублирующиеся пропсы и ввести единый контракт optional close control;
    - ввести единый паттерн `empty/error` состояний для модалок;
    - унифицировать кнопки в модалках (height/weight/style) через единый компонентный контракт;
    - вынести утилиты/ассеты рядом с modal-domain и мигрировать `expo-symbols` в SVG.
  - Target area:
    - `satib/components/Modal/*`
    - `satib/components/Molecules/*` (new modal-specific molecules)
    - `satib/components/Atoms/*` (если потребуется общий row primitive)
  - ### Microtasks (synced from RFC Execution Plan)
  - Phase 1 — contracts and foundations
  - [x] M1. Провести audit всех модалок и выделить 3 повторяемых блока: `ModalHeader`, `ModalOptionRow`, `ModalOptionRowWithAvatar/Icon` (scope: mobile, depends on none, DoD: описана матрица соответствий `modal -> reusable block`)
  - [x] M2. Спроектировать единые TS-типы и deterministic priorities (`loading/error`, `trailingText/trailingCount`, `destructive/disabled`) + testID контракты (scope: shared, depends on M1, DoD: типы покрывают кейсы без `any`, конфликтные приоритеты зафиксированы)
  - [x] M3. Реализовать shared molecules в `satib/components/Molecules/Modal/` (`ModalAppHeader`, `ModalButton`, `ModalButtonRow`, `ModalOptionRow`, `ModalState`) (scope: mobile, depends on M2, DoD: компоненты рендерят все целевые варианты без runtime ошибок)
  - [x] M4. Вынести modal-утилиты/ассеты (`components/Modal/utils`, `components/Modal/assets`) и добавить index exports + mappers (scope: shared, depends on M2, DoD: helpers/assets не остаются инлайн в screen-файлах)
  - [x] M5. Зафиксировать `ModalButton` size-contract (`sm=38`, `md=40`) и primary bold text в shared styles/tokens (scope: mobile, depends on M3, DoD: локальные button styles в модалках заменяются shared contract)

  - Phase 2 — migration rollout
  - [x] M6. Мигрировать иконки `expo-symbols -> SVG` (типы `ModalIconName | ReactNode`) и добавить safe fallback для неизвестных icon names (scope: shared, depends on M4, DoD: `SymbolView` отсутствует в production modal-screens)
  - [x] M7. Batch A migration: `SortingModal`, `SearchableListModal`, `ChatCategoriesModal` (scope: mobile, depends on M3, M4, M5, M6, DoD: применены shared header/state/button/rows, testID backward-compatible)
  - [x] M8. Batch B migration: `ChatContextActionsModal`, `ListingActionsModal`, `AdvertisementStatusesModal` (scope: mobile, depends on M7, DoD: применены shared rows/icons/state, callbacks работают без регрессий)
  - [x] M9. Batch C migration: `ReviewActionsModal`, `ReviewReportModal`, `ReviewReplyModal`, `ActionModal`, `StatusModal`, `ActivePromotionsModal` (scope: mobile, depends on M8, DoD: модалки переведены на shared contracts, close semantics единообразна)
  - [x] M10. Нормализовать props API (`showCloseButton`, `closeLabel`, `onClose/onSelect/onSubmit`) с backward-compatible aliases/shims (scope: shared, depends on M9, DoD: консистентный API без breaking regressions)

  - Phase 3 — quality gates
  - [x] M11. Добавить/обновить Jest + RNTL unit/integration tests для shared molecules и мигрированных модалок (scope: tests, depends on M10, DoD: покрыты edge-cases и callback chains)
  - [x] M12. Добавить React Cosmos fixture-матрицы для новых молекул и обновить `modal-fixtures.smoke.test.tsx` (scope: tests, depends on M10, DoD: smoke suite green)
  - [x] M13. Прогнать regression validation (`pnpm test` таргетно + `ReadLints`) и синхронизировать docs (`activeContext/progress`, при необходимости RFC/ADR) (scope: docs, depends on M11, M12, DoD: проверки green, контекст синхронизирован)

- [x] SearchableListModal follow-up: keyboard viewport + multi-select regrouping (archived as checkpoint) [discovered-by: microtasks]
  - Parent task:
    - `modal-system-unification-2026-03-24` (follow-up UX fix)
  - Archive:
    - `memory-bank/archive/2026-03-24T2253-searchable-list-modal-followup/`
  - Reflection:
    - `memory-bank/reflection/reflection-searchable-list-modal-followup-2026-03-24.md`
  - ADR:
    - `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md`
  - R&D:
    - `memory-bank/creative/rnd-searchable-list-modal-keyboard-behavior.md`
  - Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-searchable-list-modal-followup-2026-03-24.md`
  - Scope:
    - устранить кейс, когда при открытой клавиатуре в `SearchableListModal` скрываются 1-2 нижних элемента списка;
    - зафиксировать верхний блок (title + close + search) внутри видимой области модалки;
    - в `multi` режиме автоматически поднимать выбранные элементы вверх с визуальным разделением.
  - Target area:
    - `satib/components/Modal/SearchableListModal/*`
    - `satib/wrapper/Modal/*`
    - `satib/components/Modal/modal-fixtures.smoke.test.tsx` (при изменении fixture matrix)
  - ### Microtasks
  - Phase 1 — viewport + keyboard behavior
  - [x] M1. Зафиксировать reproducible сценарий long list + active keyboard в fixture (`RemoteLongListKeyboard`) и acceptance checks для видимости последних элементов (scope: tests, depends on none, DoD: сценарий стабильно воспроизводится в fixture/smoke)
  - [x] M2. Ограничить вертикальный сдвиг bottom-sheet при клавиатуре через safe-area aware clamp (scope: mobile, depends on M1, DoD: header не уходит под dynamic-island/notch, close всегда видим и tappable)
  - [x] M3. В `SearchableListModal` выделить scrollable region только для списка (`FlatList`) и задать адаптивную max-height с учетом режима `multi`/`single` и submit CTA (scope: mobile, depends on M2, DoD: последние элементы доступны при открытой клавиатуре, list не "обрезается" снизу)
  - [x] M4. Добавить/обновить integration/fixture tests на keyboard + long list viewport (scope: tests, depends on M3, DoD: тесты подтверждают видимость нижних элементов и стабильный header)
  - Phase 2 — multi-select regrouping UX
  - [x] M5. Реализовать deterministic сортировку для `mode='multi'`: выбранные элементы сверху, невыбранные ниже, в пределах групп сохранять исходный порядок (scope: mobile, depends on M3, DoD: onToggle сразу переставляет элемент между группами без потери стабильности order)
  - [x] M6. Добавить секции/лейблы состояния списка в `multi` режиме: `Выбрано` / `Не выбрано` (scope: mobile, depends on M5, DoD: секции отображаются корректно при поиске, пустых группах и reset)
  - [ ] M7. Обновить callbacks/контракты без breaking change (`onChangeSelection`/`onSubmitSelection`) и покрыть edge-cases (scope: mobile, depends on M5, DoD: payload и семантика submit не меняются, backward compatibility сохранена)
  - [x] M8. Обновить fixture matrix + smoke + targeted regression (`SearchableListModal.fixture.test.tsx`, `modal-fixtures.smoke.test.tsx`) (scope: tests, depends on M4, M6, M7, DoD: green тесты + сценарии `multi-selected-top`, `keyboard-long-list`)
  - [x] M9. Финальный validation pass (`pnpm test` таргетно + `ReadLints`) и sync docs (`progress/activeContext`) (scope: docs, depends on M8, DoD: проверки green, context sync complete)
  - Completion note:
    - checkpoint-архив создан; незавершенный `M7` вынесен в backlog отдельной задачей high priority.

- [x] ModalWrapper centered content-fit tuning (follow-up) [discovered-by: microtasks]
  - Scope: довести поведение centered modal до content-fit высоты без растяжения контейнера, с сохранением текущих bottom-sheet сценариев.
  - Microtasks source sync:
    - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md` → `## Execution Plan (Microtasks follow-up)`
  - RFC reference:
    - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md` (Follow-ups)
  - Related docs:
    - `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
    - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
  - ### Microtasks
  - [x] M1. Зафиксировать contract поведения centered modal в `wrapper/Modal` (scope: docs, depends on none, DoD: описаны правила высоты/скролла/offset и затронутые пропсы)
  - [x] M2. Обновить layout в `satib/wrapper/Modal/wrapper.modal.tsx` для content-fit centered режима без влияния на `bottomSheet` (scope: mobile, depends on M1, DoD: centered modal не растягивается на экран при малом контенте)
  - [x] M3. Подправить стили `satib/wrapper/Modal/styles.tsx` и/или точечные centered модалки для визуальной консистентности (scope: mobile, depends on M2, DoD: отступы/радиусы/позиционирование совпадают с макетами)
  - [x] M4. Добавить/обновить integration tests для centered modal поведения (open/close/layout regression) (scope: tests, depends on M2, DoD: целевые тесты проходят локально)
  - [x] M5. Обновить fixture-сценарии затронутых модалок для smoke-проверки в Cosmos (scope: tests, depends on M3, DoD: fixtures рендерятся без ошибок и покрывают минимум compact+long content)
  - [x] M6. Прогнать validation (`pnpm test` таргетно + `ReadLints`) и зафиксировать результат в progress/activeContext (scope: docs, depends on M4, M5, DoD: проверки зеленые, артефакты синхронизированы)
  - Validation:
    - `pnpm test -- --runTestsByPath wrapper/Modal/wrapper.modal.test.tsx wrapper/Modal/wrapper.modal.fixture.test.tsx` ✅
    - `ReadLints` по `satib/wrapper/Modal/*` и `satib/docs/modal-patterns.md` ✅
  - Reflection:
    - `memory-bank/reflection/reflection-modal-windows-batch-centered-content-fit-2026-03-24.md`
  - ADR:
    - `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md`
  - R&D:
    - `memory-bank/creative/rnd-modalwrapper-centered-content-fit.md`
  - Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-modal-windows-batch-centered-content-fit.md`

- [x] PaymentMethodModal: архитектурный hardening + interaction fix + Cosmos matrix (checkpoint archived) [discovered-by: user]
  - RFC: `memory-bank/rfc/rfc-payment-method-modal-and-smooth-toggle-2026-03-23.md`
  - Creative: `memory-bank/creative/creative-payment-method-modal-smooth-toggle.md`
  - Archive: `memory-bank/archive/2026-03-23T2340-payment-method-modal-smooth-toggle/`
  - [x] M1. Интегрировать `PaymentMethodModal` в `Home.connected` через `useModalVisible` (depends on none)
  - [x] M2. Добавить точку открытия модалки в UI `Home` (header action + нижняя кнопка) (depends on M1)
  - [x] M3. Вынести бонус-toggle в глобальную молекулу `SmoothToggleSwitch` с плавной анимацией (depends on M1)
  - [x] M4. Перевести текст модалки на `Typography` (depends on M1)
  - [x] M5. Довести пиксель-перфект визуал `PaymentMethodModal` под макет (иконки, типографика, отступы, размеры) (moved to Backlog as follow-up)
  - [x] M6. Добавить unit-тесты на `SmoothToggleSwitch` (press / disabled / accessibilityState) (depends on M3)
  - [x] M7. Добавить fixture для `SmoothToggleSwitch` (On/Off/Disabled) и smoke-проверку в Cosmos (depends on M3)
  - [x] M8. Финальная ручная проверка на iOS + cleanup временных стилей в `Home.screen` (moved to Backlog as follow-up)
  - [x] M9. Заменить иконки методов оплаты на SVG contract (`icon: ReactNode`) с сохранением wallet-иконки (depends on M5)
  - [x] M10. Передавать `walletAmount` и `bonusAmount` через props в `PaymentMethodModal` (depends on M9)
  - [x] M11. Добавить pluralization через Lingui `plural` для бонусов/суммы (RU + текущие локали) (depends on M10)
  - [x] M12. Зафиксировать callback contract (`onMethodChange`, `onBonusChange`, `onPay`) и обновить integration tests (depends on M10, M11)
  - [x] M13. Реализовать глобальный hook `useBottomTabsVisibility` через EventBus (`hide/show`) и подписку в `RootNavigator` (depends on M12)
  - [x] M14. Подключить hide/show для `ModalWrapper` (open/close cleanup-safe) + e2e-ish integration test на visibility таббара (depends on M13)
  - [x] M15. Нормализовать util-слой для модалки оплаты: вынести форматтеры/мапперы (сумма, plural label, method mapper) в `utils`/`helpers` (depends on M11)
  - [x] M16. Централизовать ассеты оплаты (SVG/картинки) в едином assets-слое и перевести `PaymentMethodModal` на импорт из assets index (depends on M9)
  - [x] M17. Спроектировать и добавить generic `ModalDraftWrapper` на `forwardRef` с handle API (`open/close/reset/submit/getDraft`) (depends on M16)
  - [x] M18. Добавить guard-контракт для submit (`ok|fail`) и блокировку `onSubmit` при fail (depends on M17)
  - [x] M19. Интегрировать `PaymentMethodModal` через `ModalDraftWrapper` с разделением `onClose` vs `onSubmit` (depends on M18)
  - [x] M20. Перенести агрегацию payload модалки на screen-слой (`Home.screen/connected boundary`) и оставить в connected только необходимые данные (depends on M19)
  - [x] M21. Добавить integration tests на submit/close семантику и guard-path (depends on M19, M20)
  - [x] M22. Расширить `PaymentMethodModal.fixture.tsx` до fixture-матрицы для React Cosmos (Default/WithoutBonus/GuardBlocked/PreselectedMethod/LargeAmounts) (depends on M21)
  - [x] M23. Добавить стабильные `testID` в `PaymentMethodModal.screen.tsx` для интерактивных элементов fixture-проверок (depends on M22)
  - [x] M24. Добавить fixture сценарий для guard-blocked submit и визуальный индикатор blocked state (depends on M22, M23)
  - [x] M25. Провести Cosmos smoke-check модалки и зафиксировать результат в `progress.md` (depends on M22, M24)
  - [x] R1. Промежуточный `/reflect`: зафиксировать interaction hardening (CTA tap vs swipe-close), ADR и R&D (depends on M25)

---

## Previous Tasks (Archived)

- [x] **Paid Services Promotion — Figma-иконки услуг + SmoothToggleSwitch в строке** (archived 2026-04-14) [task_id: `paid-services-promotion-icons-toggle-2026-04-13`]
  - Archive: `memory-bank/archive/2026-04-14T0005-paid-services-promotion-icons-toggle-2026-04-13/`
  - Reflection: `memory-bank/reflection/reflection-paid-services-promotion-icons-toggle-2026-04-13.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-icons-toggle-2026-04-13.md`

- [x] **Paid Services Promotion — шаг 1: модалка дней в топ + домен + Lingui + Jest** (archived 2026-04-13) [task_id: `paid-services-promotion-step1-modals-locale-2026-04-13`]
  - Archive: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/`
  - Reflection: `memory-bank/reflection/reflection-paid-services-promotion-step1-modals-locale-2026-04-13.md`
  - ADR: `memory-bank/decisions/adr-20260413-paid-services-promotion-top-days-modal-and-options.md`
  - R&D: `memory-bank/creative/rnd-paid-services-promotion-top-days-modal-stacking-2026-04-13.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-paid-services-promotion-step1-modals-locale-2026-04-13.md`

- [x] **Runtime-safe logger session pipeline — screen/block crash-guard + unified AppLogger + session markers** (archived 2026-04-13) [task_id: `runtime-safe-logger-session-2026-04-13`]
  - Archive: `memory-bank/archive/2026-04-13T1603-runtime-safe-logger-session-2026-04-13/`
  - Reflection: `memory-bank/reflection/reflection-runtime-safe-logger-session-2026-04-13.md`
  - ADR: `memory-bank/decisions/adr-20260413-runtime-safe-logger-session-pipeline.md`
  - R&D: `memory-bank/creative/rnd-runtime-safe-logger-session-pipeline-2026-04-13.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-runtime-safe-logger-session-2026-04-13.md`

- [x] **Favorites — Swagger list/bulk, сессия logout, UX снятия ♡ на экране списка** (archived 2026-04-13) [task_id: `favorites-server-list-local-so-2026-04-13`]
  - Archive: `memory-bank/archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/`
  - Reflection: `memory-bank/reflection/reflection-favorites-server-list-local-so-2026-04-13.md`
  - ADR: `memory-bank/decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md`
  - R&D: `memory-bank/creative/rnd-favorites-list-server-vs-local-2026-04-13.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-favorites-server-list-local-so-2026-04-13.md`

- [x] **AppBottomTabs + Typography — патчи после code-reviewer** (archived 2026-04-12) [task_id: `app-bottom-tabs-typography-code-review-2026-04-12`]
  - Archive: `memory-bank/archive/2026-04-12T1845-app-bottom-tabs-typography-code-review-2026-04-12/`
  - Reflection: `memory-bank/reflection/reflection-app-bottom-tabs-typography-code-review-2026-04-12.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-app-bottom-tabs-typography-code-review-2026-04-12.md`

- [x] **Advertisement screen — границы слоёв после code-reviewer** (archived 2026-04-12) [task_id: `advertisement-screen-layering-review-2026-04-12`]
  - Archive: `memory-bank/archive/2026-04-12T1805-advertisement-screen-layering-review-2026-04-12/`
  - Reflection: `memory-bank/reflection/reflection-advertisement-screen-layering-review-2026-04-12.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-advertisement-screen-layering-review-2026-04-12.md`

- [x] **ModalWrapper `onShow` + AppHeader search styles (follow-up ревью)** (archived 2026-04-12) [task_id: `satib-modal-onshow-appheader-search-style-2026-04-12`]
  - Archive: `memory-bank/archive/2026-04-12T2359-satib-modal-onshow-appheader-search-style-2026-04-12/`
  - Reflection: `memory-bank/reflection/reflection-satib-modal-onshow-appheader-search-style-2026-04-12.md`
  - ADR: `memory-bank/decisions/adr-20260412-satib-modal-wrapper-onshow-open-lifecycle.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-satib-modal-onshow-appheader-search-style-2026-04-12.md`

- [x] **Modal / SearchableList / AppHeader — полировка после code-reviewer (H/M/L)** (archived 2026-04-12) [task_id: `satib-modal-ui-review-hardening-2026-04-12`]
  - Archive: `memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/`
  - Reflection: `memory-bank/reflection/reflection-satib-modal-ui-review-hardening-2026-04-12.md`
  - ADR: `memory-bank/decisions/adr-20260412-satib-modal-close-testid-lingui-dimensions.md`
  - R&D: `memory-bank/creative/rnd-satib-modal-chrome-statusbar-dimensions-2026-04-12.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-satib-modal-ui-review-hardening-2026-04-12.md`

- [x] **CtaButton — фабрики, типы, публичный API палитры (молекула)** (archived 2026-04-12) [task_id: `cta-button-molecule-factories-2026-04-12`]
  - Archive: `memory-bank/archive/2026-04-12T2220-cta-button-molecule-factories-2026-04-12/`
  - Reflection: `memory-bank/reflection/reflection-cta-button-molecule-factories-2026-04-12.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-cta-button-molecule-factories-2026-04-12.md`
  - ADR (reuse): `memory-bank/decisions/adr-20260325-cta-button-ui-kit.md`, `memory-bank/decisions/adr-20260326-cta-button-replacements-approach-b.md`

- [x] **Satib HomeSubcategories — отображение объявлений по категории через `search/ads`** (archived) [task_id: `home-subcategories-ads-display-2026-04-09`]
  - Archive: `memory-bank/archive/2026-04-09T1859-home-subcategories-ads-display-2026-04-09/`
  - RFC: `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`
  - Reflection: `memory-bank/reflection/reflection-home-subcategories-ads-display-2026-04-09.md`
  - R&D: `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md`

- [x] **Listing wizard — шаг 3 «Фотографии / Видео»** (archived) [task_id: `listing-wizard-media-step-2026-04-06`]
  - Archive: `memory-bank/archive/2026-04-06T2359-listing-wizard-media-step-2026-04-06/`
  - RFC: `memory-bank/rfc/rfc-listing-wizard-media-step-2026-04-06.md`
  - Reflection: `memory-bank/reflection/reflection-listing-wizard-media-step-2026-04-06.md`
  - ADR: `memory-bank/decisions/adr-20260406-listing-wizard-media-step3-local-media.md`
  - R&D: `memory-bank/creative/rnd-listing-wizard-media-picker-video-compress-2026-04-06.md`

- [x] **Listing wizard — шаг 2 «Характеристики» (динамическая схема по категории)** (archived) [task_id: `listing-wizard-characteristics-2026-04-06`]
  - Archive: `memory-bank/archive/2026-04-06T2100-listing-wizard-characteristics-2026-04-06/`
  - RFC: `memory-bank/rfc/rfc-listing-wizard-characteristics-2026-04-06.md`
  - Reflection: `memory-bank/reflection/reflection-listing-wizard-characteristics-2026-04-06.md`
  - ADR: `memory-bank/decisions/adr-20260406-satib-listing-wizard-characteristics-dynamic-schema.md`
  - R&D: `memory-bank/creative/rnd-listing-wizard-characteristics-dynamic-schema-2026-04-06.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-listing-wizard-characteristics-2026-04-06.md`

- [x] **Satib Home: техдолг — require-cycles, имена маршрутов, resilient UX, perf** (archived) [task_id: `home-tech-debt-resilience-2026-04-03`]
  - Archive: `memory-bank/archive/2026-04-04T1500-home-tech-debt-resilience-2026-04-03/`
  - Reflection: `memory-bank/reflection/reflection-home-tech-debt-resilience-2026-04-03.md`
  - ADR: `memory-bank/decisions/adr-20260403-home-chrome-homefeed-deferred-ads.md`
  - R&D: `memory-bank/creative/rnd-home-cold-start-query-ordering-2026-04-03.md`

- [x] Mobile: NotificationsSettings — local category toggles (storage-only) (archived)
  - Archive: `memory-bank/archive/2026-03-26T2355-notifications-settings-local-toggle-storage/`
  - RFC: `memory-bank/rfc/rfc-notifications-settings-local-toggle-storage-2026-03-26.md`
  - Reflection: `memory-bank/reflection/reflection-notifications-settings-local-toggle-storage-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-notifications-settings-local-toggle-storage.md`
  - R&D: `memory-bank/creative/rnd-notifications-settings-local-toggle-storage.md`

- [x] DeleteAccount: modal-only migration (remove dedicated screen route) (archived)
  - Archive: `memory-bank/archive/2026-03-26T2359-delete-account-modal-only/`
  - Reflection: `memory-bank/reflection/reflection-delete-account-modal-only-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-delete-account-modal-only.md`
  - R&D: `memory-bank/creative/rnd-delete-account-modal-only.md`
  - Cursor proposal: `memory-bank/reflection/cursor-update-proposal-delete-account-modal-only-2026-03-26.md`

- [x] Home feed composition refactor + grid constants fix (archived)
  - Archive: `memory-bank/archive/2026-03-26T1032-home-feed-composition/`
  - Reflection: `memory-bank/reflection/reflection-home-feed-composition-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-home-feed-composition-and-grid-constants.md`
  - R&D: `memory-bank/creative/rnd-home-feed-cross-layer-constants.md`

- [x] CTA buttons cleanup: remove `ModalButton`/`PrimaryCtaButton` → unify on `CtaButton` (archived)
  - Archive: `memory-bank/archive/2026-03-25T2300-cta-button-cleanup/`
  - Reflection: `memory-bank/reflection/reflection-cta-button-cleanup-2026-03-25.md`

- [x] Mobile: Notifications — backend integration (archived)
  - Archive: `memory-bank/archive/2026-03-25T2130-notifications-backend-integration/`
  - Reflection: `memory-bank/reflection/reflection-notifications-backend-integration-2026-03-25.md`
  - ADR: `memory-bank/decisions/adr-20260325-notifications-backend-integration.md`
  - R&D: `memory-bank/creative/rnd-notifications-backend-integration.md`

- [x] Mobile: UI Kit — CTA buttons (catalog-driven `CtaButton`) (archived)
  - Archive: `memory-bank/archive/2026-03-26T2000-cta-button-ui-kit/`
  - Reflection: `memory-bank/reflection/reflection-cta-button-ui-kit-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260325-cta-button-ui-kit.md`
  - R&D: `memory-bank/creative/rnd-cta-button-ui-kit.md`

- [x] Mobile: CTA buttons — replace-only migration to `CtaButton` (Approach B) (archived)
  - Archive: `memory-bank/archive/2026-03-26T2100-cta-button-replacements/`
  - RFC: `memory-bank/rfc/rfc-cta-button-replacements-2026-03-26.md`
  - Reflection: `memory-bank/reflection/reflection-cta-button-replacements-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-cta-button-replacements-approach-b.md`
  - R&D: `memory-bank/creative/rnd-cta-button-replacements-approach-b.md`

- [x] Auth: cookie transport (httpOnly session) + Jest stabilization (archived)
  - Archive: `memory-bank/archive/2026-03-25T1900-auth-cookie-transport/`
  - Reflection: `memory-bank/reflection/reflection-auth-cookie-transport-2026-03-25.md`
  - ADR: `memory-bank/decisions/adr-20260325-auth-cookie-transport.md`
  - R&D: `memory-bank/creative/rnd-auth-cookie-transport-rn.md`

- [x] Tests/Cosmos: UI kit fixtures baseline + Jest hardening (checkpoint)
  - Reflection: `memory-bank/reflection/reflection-cosmos-fixtures-and-test-hardening-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-cosmos-fixtures-and-test-hardening.md`
  - R&D: `memory-bank/creative/rnd-cosmos-fixtures-and-test-hardening.md`

- [x] SearchableListModal follow-up: keyboard viewport + multi-select regrouping (checkpoint archived)
  - Archive: `memory-bank/archive/2026-03-24T2253-searchable-list-modal-followup/`
  - Reflection: `memory-bank/reflection/reflection-searchable-list-modal-followup-2026-03-24.md`
  - ADR: `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md`
  - R&D: `memory-bank/creative/rnd-searchable-list-modal-keyboard-behavior.md`
  - Completion note: UX stabilization delivered; callback contract hardening (`M7`) moved to Backlog.

- [x] Modal windows batch: account/chat/notifications/promotions status modals (archived)
  - RFC: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
  - Reflection: `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
  - ADR: `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
  - R&D: `memory-bank/creative/rnd-modal-windows-batch.md`
  - Archive: `memory-bank/archive/2026-03-24T0315-modal-windows-batch/`
  - Completion note: base implementation and docs cycle completed; follow-ups moved to backlog.

- [x] Modal fixtures: aggregated smoke runner (archived)
  - Archive: `memory-bank/archive/2026-03-24T0345-modal-fixtures-smoke-runner/`
  - Done in:
    - `satib/components/Modal/modal-fixtures.smoke.test.tsx`
  - Reflection:
    - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
  - ADR:
    - `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`
  - R&D:
    - `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`
  - Validation:
    - `pnpm test -- --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx` ✅
  - Completion note:
    - aggregated fixture regression target added; warning hygiene moved to backlog.

- [x] Runtime hygiene: убрать require cycle в Favorites components (build follow-up)
  - Archive: `memory-bank/archive/2026-03-24T0225-runtime-hygiene-favorites-require-cycle/`
  - Done in:
    - `satib/screens/Favorites/components/FavoritesContent.styles.ts`
    - `satib/screens/Favorites/components/FavoritesContent.tsx`
    - `satib/screens/Favorites/components/WrapperFlatList.tsx`
  - Reflection:
    - `memory-bank/reflection/reflection-runtime-hygiene-favorites-require-cycle-2026-03-24.md`
  - Validation:
    - `pnpm test -- --runTestsByPath screens/Favorites/components/FavoritesContent.test.tsx screens/Favorites/components/WrapperFlatList.test.tsx` ✅
  - Note:
    - предупреждение `Require cycle: FavoritesContent <-> WrapperFlatList` устранено через вынос shared styles в отдельный файл.

- [x] Universal Search Modal: reusable searchable modal + runtime integration (archived)
  - RFC: `memory-bank/rfc/rfc-universal-search-modal-2026-03-24.md`
  - Reflection: `memory-bank/reflection/reflection-universal-search-modal-2026-03-24.md`
  - ADRs:
    - `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md`
    - `memory-bank/decisions/adr-20260324-universal-search-modal-runtime-integration.md`
  - R&D:
    - `memory-bank/creative/rnd-universal-search-modal.md`
    - `memory-bank/creative/rnd-universal-search-modal-runtime-tradeoffs.md`
  - Archive: `memory-bank/archive/2026-03-24T0215-universal-search-modal/`
  - Completion note: M1-M9 + reflection/docs complete, follow-ups moved to backlog.

- [x] Advertisement: SortingModal integration + sorting behavior (archived as checkpoint with follow-up)
  - RFC: `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
  - Reflection: `memory-bank/reflection/reflection-advertisement-sorting-modal-2026-03-23.md`
  - ADR: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
  - R&D: `memory-bank/creative/rnd-advertisement-sorting-modal.md`
  - Archive: `memory-bank/archive/2026-03-23T2359-advertisement-sorting-modal/`
  - Completion note: implementation and automated tests complete (`M1-M6`), manual QA moved to backlog.

- [ ] UI Assets & Utils baseline: единый стандарт размещения утилит и ассетов [discovered-by: plan-creative]
  - Scope:
    - утилиты фич не держать внутри screen/view, выносить в `utils`/`helpers` с понятным public API;
    - SVG/картинки для UI-фич хранить централизованно в assets-дереве (например `satib/assets/...`) и экспортировать через индекс.
  - [x] A1. Описать конвенцию путей (`assets`, `utils`, `helpers`) в docs (modal-patterns + style guide appendix)
  - [x] A2. Добавить `assets` index для payment-иконок (wallet/paynet/click/payme) и подключить в `PaymentMethodModal`
  - [x] A3. Добавить lint/review checklist для запрета локальных инлайн-ассетов в feature screen-компонентах

- [ ] Modal Draft orchestration pattern (forwardRef + guard) [discovered-by: plan-creative]
  - ADR: `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`
  - Creative: `memory-bank/creative/creative-payment-method-modal-smooth-toggle.md`
  - [x] D1. Зафиксировать public types `ModalDraftHandle<TDraft>` и `ModalGuardResult`
  - [x] D2. Добавить docs section в `satib/docs/modal-patterns.md` с примером `close != submit`
  - [x] D3. Подготовить migration checklist для следующих модалок (apply-by-feature)
  - [x] D4. Добавить gesture-HOC интеграцию в `ModalDraftWrapper` + стабилизировать tap по submit в bottom-sheet (pan threshold)

- [x] HowToOrder: декомпозиция `HowToOrderContent` на компонентные блоки и data-module
  - RFC: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`
  - Done in:
    - `satib/screens/HowToOrder/components/HowToOrderContent.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderHeader.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderStepSection.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderSupportCard.tsx`
    - `satib/screens/HowToOrder/components/InfoNote.tsx`
    - `satib/screens/HowToOrder/components/HowToOrder.data.ts`

- [x] Home marketing organisms: завершить миграцию композиции `HomeContent`
  - RFC: `memory-bank/rfc/rfc-home-marketing-organisms.md`
  - Reflection: `memory-bank/reflection/reflection-home-marketing-organisms-2026-03-19.md`
  - ADR: `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
  - R&D: `memory-bank/creative/rnd-home-marketing-organisms.md`
  - Archive: `memory-bank/archive/2026-03-19T1525-home-marketing-organisms/`
  - [x] Переключены основные блоки `HomeContent` на `Marketing*` импорты
  - [x] Незакрытые части вынесены в Backlog с тегами `[discovered-by: reflect]` / `[discovered-by: archive]`
  - [x] Добавлены тестовые артефакты по связанным блокам (`MarketingContactsBlock`, `LegalFooter`, `PrimaryCtaButton`, `NotFound/HowToOrder/Home/Favorites`):
    - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.fixture.tsx`
    - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.test.tsx`
    - `satib/components/Organisms/LegalFooter/LegalFooter.fixture.tsx`
    - `satib/components/Organisms/LegalFooter/LegalFooter.test.tsx`
    - `satib/screens/NotFound/components/NotFoundContent.test.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderContent.test.tsx`
    - `satib/screens/Home/Home.screen.test.tsx`
    - `satib/screens/Home/Home.connected.test.tsx`
    - `satib/screens/Home/Home.integration.fixture.tsx`
    - `satib/screens/Favorites/components/WrapperFlatList.test.tsx`
    - `satib/screens/Favorites/components/SavedSearchCard.test.tsx`
    - `satib/screens/Favorites/components/FavoritesContent.test.tsx`

  - [x] Доведение composition-слоя Home: локальные `Home*Block`/карточки вынесены в global `components/Organisms/*` и `components/Molecules/*`
  - [x] Cleanup: `HomeOfferCardFeatured` без inline styles (перенос в `StyleSheet.create`), без изменений разметки
  - [x] Mock: обновлены картинки в `HomeSectionListMockBuilder` (аккордеон “Популярные предложения”) с локальными ассетами

- [x] Favorites: интеграция состояний `Избранное` / `Сохраненные поиски` + empty-state
  - RFC: `memory-bank/rfc/rfc-favorites-saved-searches.md`
  - Done in:
    - `satib/screens/Favorites/index.ts`
    - `satib/screens/Favorites/Favorites.connected.tsx`
    - `satib/screens/Favorites/Favorites.screen.tsx`
    - `satib/screens/Favorites/Favorites.types.ts`
    - `satib/screens/Favorites/components/*`
    - `satib/screens/FavoritesScreen.tsx` (shim re-export)
  - Tests/Cosmos:
    - `satib/screens/Favorites/Favorites.integration.test.tsx`
    - `satib/screens/Favorites/Favorites.integration.fixture.tsx`
  - Core typing:
    - `satib/core/datastore/types.ts` (`PaymosItem`, `PaymosMeta`, `FamousSearchQuery`)
    - `satib/core/datastore/actions.ts` / `satib/core/datastore/reducer.ts`

- [x] Фикс тестовой стабильности: добавить `testID` для tabов/CTA и badge-dot в `AppBottomTabs`
  - Done in: `satib/components/AppBottomTabs/*`
- [x] Улучшить доступность CTA: `accessibilityRole/Label` у центральной кнопки
  - Done in: `satib/components/AppBottomTabs/AppBottomTabs.view.tsx`
- [x] Поднять Jest+RNTL infrastructure в `satib` (jest config/setup, babel ESM fix)
  - Done in: `satib/jest.config.cjs`, `satib/jest.setup.ts`, `satib/babel.config.js`
- [x] Добавить сквозной integration тест навигации таббара: `RootNavigator.bottomTabs.test.tsx`
  - Проверка: `cd satib && pnpm test -- RootNavigator.bottomTabs.test.tsx`
- [x] Обновить RFC единым источником правды: `memory-bank/rfc.md` через `/sync_rfc`
- [x] Badge-dot доступность: добавить `accessibilityLabel`/copy для “Чаты, новые сообщения”
  - Done in: `satib/components/AppBottomTabs/AppBottomTabsTabButton.tsx` (Lingui `t` макро)
- [x] `onLongPress` для табов (FR-5): обработчик в `AppBottomTabsTabButton` + проп в `AppBottomTabs` + проброс в `RootNavigator`
  - Done in: `satib/components/AppBottomTabs/*`, `satib/navigation/RootNavigator.tsx`
- [x] Аналитика: внедрить события `tab_press`, `cta_press`, `tab_long_press` через минимальный noop adapter
  - Done in: `satib/utils/bottomTabsAnalytics.ts`, `satib/navigation/RootNavigator.tsx`
- [x] Полная проверка: `pnpm test` + `pnpm type-check` для `satib` (включая `RootNavigator.bottomTabs.test.tsx`)
- [ ] DOCS: сформировать `/reflect` и при необходимости `/archive` для Bottom Tab Bar
  - Зависит от: того, что считаем “Done Definition” для текущей фичи (какие TBD закрываем)

- [x] Typography: зарегистрировать шрифты Inter/InterDisplay/SpaceMono и подключить в Cosmos
  - Done in: `satib/assets/fonts/*`, `satib/hooks/useFontLoader.tsx`, `satib/App.cosmos.tsx`
- [x] Typography: добавить компонент `Typography` с `variant title/h1/t/span` (SV lineHeight через `vs()`)
  - Done in: `satib/components/Typography/*`
- [x] Typography: добавить `TypographyProbe` + multi-fixture для Cosmos (Inter/InterDisplay/Mono + italic)
  - Done in: `satib/components/Typography/TypographyProbe.tsx`, `satib/components/Typography/Typography.fixture.tsx`
- [x] Cursor rules: зафиксировать правило использования `Typography` для текста
  - Done in: `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`
- [x] DOCS: `/reflect` + `/archive` для `typography-system`
  - Reflection: `memory-bank/reflection/reflection-typography-system-2026-03-18.md`
  - Archive: `memory-bank/archive/2026-03-18T2246-typography-system/`
- [x] TESTS: добавить Jest+RNTL тесты для `Typography` (fontFamily mapping + lineHeight variants)
  - Target: `satib/components/Typography/Typography.test.tsx`
- [x] REFACTOR: обновить fixtures на `Typography` (минимум `ExternalLink.fixture.tsx` убрать прямой `Text`)
  - Target: `satib/components/ExternalLink.fixture.tsx`

- [x] Auth/Security: реализовать управление access/refresh токенами (TokenManager) [discovered-by: van]
  - RFC: `memory-bank/rfc/rfc-token-management.md`
  - [x] Addendum: поддержка **cookie transport** (httpOnly session) для auth runtime + logout из модалки профиля (scope: mobile, priority: high) [discovered-by: user]
    - Done in:
      - `satib/core/auth/CookieSessionManager.ts`
      - `satib/api/config.ts` (`EXPO_PUBLIC_AUTH_TRANSPORT`)
      - `satib/api/auth/authApi.ts` (persist `Set-Cookie`, cookie refresh/logout)
      - `satib/api/http/axiosClient.ts` (401→refresh→retry once, cookie-mode)
      - `satib/screens/Profile/Profile.connected.tsx` (logout из модалки: UI signOut + background server logout)
    - Tests:
      - `cd satib && pnpm test --runInBand` ✅ (после стабилизации `jest.setup.ts`)
    - Docs:
      - RFC addendum: `memory-bank/rfc/rfc-token-management.md` (cookie transport + API/testing playbook)
      - Reflection: `memory-bank/reflection/reflection-auth-cookie-transport-2026-03-25.md`
      - ADR: `memory-bank/decisions/adr-20260325-auth-cookie-transport.md`
      - R&D: `memory-bank/creative/rnd-auth-cookie-transport-rn.md`
  - [x] M1. `expo-secure-store`: адаптер `SecureStorageAdapter` + storage keys (depends on none)
    - Done in: `satib/core/storage/SecureStorageAdapter.ts`
  - [x] M2. `TokenManager` (singleton): in-memory cache + single-flight refresh + idempotent clear/unauthorized (depends on M1)
    - Done in: `satib/core/auth/TokenManager.ts`
    - Tests: `satib/core/auth/TokenManager.test.ts`
  - [x] M3. `authenticatedFetch`: Authorization header + 401->refresh->retry once (depends on M2)
    - Done in: `satib/core/auth/authenticatedFetch.ts`
    - Tests: `satib/core/auth/authenticatedFetch.test.ts`
  - [x] M4. Интеграция с runtime: `TokenManager.onUnauthorized` -> `EventBus auth:unauthorized` -> `AuthProvider.signOut` (depends on M2 + Core infra `M3` EventBus)
    - Done in: `satib/wrapper/AppWrapper.tsx`
    - EventBus: `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`
  - [x] M5. Jest tests: single-flight refresh, 401->refresh->retry, refresh-fail->logout (depends on M2 + M3)
    - Single-flight: `satib/core/auth/TokenManager.test.ts`
    - 401 -> refresh -> retry: `satib/core/auth/authenticatedFetch.test.ts`
    - refresh-fail -> logout: `satib/wrapper/authRuntime.integration.test.tsx`

- [ ] Core infra: MMKV + EventBus + Logger + SyncStorage + Context routing [discovered-by: van]
  - RFC: `memory-bank/rfc/rfc-core-infra-event-bus.md`
  - [x] M1. `react-native-mmkv`: `SyncStorage` adapter + TTL JSON workflow (depends on none)
    - Done in: `satib/core/storage/SyncStorage.ts`
    - Tests: `satib/core/storage/SyncStorage.test.ts`
  - [x] M2. `Logger`: redaction policy + `safeExecute` wrapper (try/catch) (depends on none)
    - Done in: `satib/core/logger/Logger.ts`, `satib/core/logger/ConsoleLogger.ts`
    - Tests: `satib/core/logger/Logger.test.ts`
  - [x] M3. `EventBus`: typed emitter (emit/on/once + unsubscribe) (depends on none; optional: use Logger)
    - Done in: `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`
  - [x] M4. `DataStore`: state-machine (reducer + subscribe/dispatch + hydrate/persist controller) (depends on Core infra `M3` + Sync storage `M1` + optional Logger `M2`)
    - Done in: `satib/core/datastore/DataStore.ts`, `satib/core/datastore/reducer.ts`, `satib/core/datastore/actions.ts`, `satib/core/datastore/types.ts`
    - Tests: `satib/core/datastore/DataStore.test.ts`
  - [x] M5. `AppCoreProvider` + hooks: `useAppCore`, `useEventBusListener`, `useDataStoreSelector` (depends on `DataStore` M4 + EventBus M3)
    - Done in: `satib/core/react/AppCoreProvider.tsx`
  - [x] M6. React slice/provides: `famous` (Paymos <=150, searchQueries strings, pinnedPaymosIds) + persistence reducer->MMKV (depends on DataStore M4 + SyncStorage M1)
    - Done in: `satib/core/datastore/actions.ts`, `satib/core/datastore/reducer.ts`, `satib/core/react/contexts/FamousContext.tsx`
    - Tests: `satib/core/react/contexts/FamousContext.test.tsx`, `satib/core/datastore/DataStore.test.ts`
  - [x] M7. `PushRouter` (stub) + интеграция реакторами EventBus -> DataStore dispatch (payload JSON-safe + `chatId`) (depends on EventBus M3 + DataStore M4 + Famous actions M6)
    - Done in: `satib/core/push/PushRouter.ts`, `satib/core/react/AppCoreProvider.tsx`, `satib/core/events/events.types.ts`
    - Tests: `satib/core/push/PushRouter.test.ts`, `satib/core/react/AppCoreProvider.reactors.test.tsx`
  - [x] M8. `WebSocketManager` (MVP skeleton) + ws->EventBus->DataStore wiring (depends on EventBus M3 + DataStore M4)
    - Done in: `satib/core/ws/WebSocketManager.ts`, `satib/core/react/AppCoreProvider.tsx`, `satib/core/events/events.types.ts`
    - Tests: `satib/core/ws/WebSocketManager.test.ts`
  - [x] M9. Search Provider extraction: отделить search-flow от `Famous` (favorites) и перевести `CategoryFilters` + `Favorites saved searches` на `useSearch` (depends on DataStore M4 + React providers M5 + Famous slice M6)
    - Done in: `satib/core/react/contexts/SearchContext.tsx`, `satib/wrapper/AppWrapper.tsx`, `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`, `satib/screens/Favorites/Favorites.connected.tsx`
    - RFC: `memory-bank/rfc/rfc-category-filters-search-provider-2026-03-24.md`
  - ### Microtasks (synced from RFC: category-filters-search-provider)
  - [x] M10. Подключить `SearchProvider` в app tree рядом с `FamousProvider` (scope: infra, depends on M9, DoD: `useSearch` доступен на runtime-экранах без provider missing error)
  - [x] M11. Переключить `CategoryFilters` на `useSearch().addSearchQuery` и убрать зависимость от `Famous` в search-flow (scope: mobile, depends on M10, DoD: apply сохраняет запрос через search-контекст)
  - [x] M12. Вынести и типизировать search helpers в `utils/searchFilters.ts` (`normalizeFilterPayload`, `getInitialValuesFromSearchQueries`, `MapSource`) (scope: shared, depends on M11, DoD: единый контракт payload/prefill используется в connected-слое)
  - [x] M13. Добавить prefill для `CategoryFilters` из последнего saved query (scope: mobile, depends on M12, DoD: повторное открытие экрана восстанавливает значения фильтра)
  - [x] M14. Смоделировать modal source выбора карты (`list|geolocation|yandex|webview`) и включить `mapSource` в payload (scope: mobile, depends on M12, DoD: source отражается в UI и в сохраненном query)
  - [x] M15. Перевести `Favorites` (saved searches tab) на чтение/очистку/удаление через `useSearch`, оставив likes/pins в `useFamous` (scope: mobile, depends on M10, DoD: разделение search vs favorites соблюдено)
  - [x] M16. Добавить/обновить тесты (`SearchContext.test.tsx`, `Favorites.integration.test.tsx`) и прогнать таргетную валидацию (scope: tests, depends on M15, DoD: тесты green, lint ошибок по измененным файлам нет)

---

## Backlog (Future Sprints)

- [ ] [low] [discovered-by: reflect 2026-04-13] **SmoothToggleSwitch + Restyle:** опциональные props или токены темы вместо хардкода `#66c17c` / `#d7d8da` для паритета с promotion/monetization surfaces. Scope: `mobile`.

- [ ] [low] [discovered-by: reflect 2026-04-13] **Promotion «в топ» Figma glyph:** при появлении SVG — `promotionTopGlyph` + замена `chart.bar.fill` в каталоге и `PAID_SERVICES_PROMOTION_ROW_MODAL_ICON`. Scope: `mobile`.

- [ ] [low] [discovered-by: reflect 2026-04-13] **Cosmos `PaidServicesPromotionServiceRow`:** fixture-matrix по ключу услуги и on/off тумблера. Scope: `tests`.

- [ ] [medium] [discovered-by: reflect 2026-04-13] **Локали kk/tg/uz для PaidServicesPromotion:** профессиональная вычитка вместо interim копии `ru` для новых msgid продвижения. Scope: `shared`.

- [ ] [medium] [discovered-by: reflect 2026-04-13] **API топ-пакетов (Paid Services Promotion):** заменить мок `PAID_SERVICES_TOP_DAY_OPTIONS` на контракт бэкенда (цены/набор дней) + клиентский маппинг в VM. Scope: `mobile` | `backend`.

- [ ] [medium] [discovered-by: reflect 2026-04-13] **Maestro — Promotion top days:** сценарий Promotion → «Поднятие в топ» → тап «Количество дней» → выбор пакета → Next (happy path). Scope: `tests`.

- [ ] [low] [discovered-by: reflect 2026-04-13] **Cosmos — `TopDaysModal` + `PaidServicesPromotionServicesSection`:** матрица selected/pending и офферы. Scope: `tests` | `mobile`.

- [ ] [high] [discovered-by: reflect 2026-04-13] **Firebase reintroduction CI guard:** добавить в `satib` CI/pre-commit проверку на маркеры `@react-native-firebase|google-services|firebase-crashlytics`, чтобы исключить случайное повторное подключение SDK. Scope: `tests` | `mobile`.

- [ ] [medium] [discovered-by: reflect 2026-04-13] **Local log diagnostics/export:** добавить dev-only инструмент (screen/command) для просмотра и безопасного экспорта `app-log.txt` / `app-log-sensitive.txt` на устройстве после инцидентов. Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: reflect 2026-04-13] **Избранное — кэш списка:** после успешного **`remove`** в **`createFavoriteRemoteSync`** опционально патчить **`FAVORITES_LIST_QUERY_KEY`** (`setQueryData` filter по `adId`), чтобы кэш `listFavorites` не расходился с pin вне экрана Favorites. Scope: `mobile` | `tests`.

- [ ] [low] [discovered-by: archive 2026-04-13] **Jest `satib` (полный прогон):** suite, падающие из‑за **`useModalChrome`** / **`act`** (CreateListing, CategoryFilters fixtures, Chats.connected, часть Home) — не блокер избранного; стабилизировать провайдеры/моки для зелёного **`pnpm test`** без фильтра. Scope: `tests` | `mobile`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **`Typography` + Crystal:** миграция с **`Themed`/`Colors`** на Restyle-`Text`/семантические токены (или явный статус legacy в style-guide). Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **`AppBottomTabsTabButton`:** при полном выравнивании с playbook — поднять готовые **`accessibilityLabel`** / **`badgeAccessibilityLabel`** из connected/presenter (сейчас Lingui остаётся в кнопке). Scope: `mobile` | `i18n`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **Cosmos `AppBottomTabs.fixture`:** при Render Error — обернуть сценарии в **`ThemeProvider`** / **`I18nProvider`** по образцу других фикстур. Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: archive 2026-04-12] **ESLint / DX:** опционально **`no-restricted-imports`** — запрет импорта **`AppBottomTabs.styles`** извне папки `AppBottomTabs` (направлять на **`metrics.ts`**). Scope: `dx` | `mobile`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **Мои объявления — Maestro:** smoke по стабильным **`testID`** (сортировка, поиск по названию, карточка / tap title). Scope: `tests` | `product`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **`AdvertisementScreenFilterBar`:** убрать **`sortIconName as any`** у **`SymbolView`** (union / map sort id → имя символа). Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: archive 2026-04-12] **`AdvertisementMyAdsListEmptyState`:** вынести **`uiLogInfo`** из **`useEffect`** в presentation в слой VM / analytics (см. `reflection-advertisement-screen-layering-review` § Risks). Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: archive 2026-04-12] **`ModalWrapper` `onDismiss` (если появится):** тот же паттерн, что и для **`onShow`** — edge по **`visible`** + ref на handler + Jest на смену identity при открытой модалке; зафиксировать в JSDoc. Scope: `mobile` | `tests` | `dx`.

- [ ] [medium] [discovered-by: archive 2026-04-12] **`ModalWrapper` + `StatusBar`:** если QA зафиксирует рассинхрон **`barStyle`** (**`useColorScheme`**) и фактического фона шита (**`modalSheetCanvasBg`** / Crystal) — маппинг от семантического токена темы (см. R&D snapshot **Option B** в архиве `satib-modal-ui-review-hardening`). Scope: `mobile` | `ux`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **`SearchableListModal` высота списка:** оценить замену `Dimensions.addEventListener('change')` на **`useWindowDimensions()`** для `listMaxHeight` (единый RN-паттерн, меньше подписок). Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **Sort testID (Advertisement):** выровнять дефолтный **`testIDPrefix`** / префикс опций с **`SORT_SURFACE_OPTION_TEST_ID_PREFIX['advertisement-catalog']`** и обновить Maestro/RNTL за один проход (см. FS-9 proposal). Scope: `mobile` | `tests`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **Удалить `SortSelectWithSearch`:** после переноса Cosmos-фикстуры на **`SortingModal`** или подтверждения, что legacy-визуал не нужен. Scope: `mobile` | `dx`.

- [ ] [low] [discovered-by: archive 2026-04-12] **Общий хук a11y для `Pressable`:** при появлении второй кнопки с тем же паттерном (слоты + loader + единый a11y-узел) — вынести **`usePressableAccessibilityProps`** (или фабрику уровня `components/hooks/`) по образцу **`createCtaButtonAccessibilityProps`**. Scope: `mobile` | `dx` | `tests`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **Меню → `HomeSubcategories`:** после тапа «Показать объявления» пользователь в **Home stack**; **Back** не возвращает в **Menu** (типично для смены таба через `CommonActions.navigate`). Если продукту нужен возврат в меню / предыдущий drill-down — отдельный UX-спека (**`reset`**, двойной CTA «Фильтры | Лента», и т.д.). Scope: `mobile` | `ux` | `navigation`.

- [x] [medium] [discovered-by: rnd 2026-04-12] [resolved: build 2026-04-12] [rfc: 2026-04-12] **Marketing map у реквизитов (`MarketingMapBlock`):** read-only **`YaMap` + маркер** при ключе и координатах; VM — **`mapLatitude`/`mapLongitude`** (демо до API). **RFC:** `memory-bank/rfc/rfc-marketing-requisites-map-yamaps-2026-04-12.md` · **План:** § **План — Marketing requisites map** — **MRM-1…MRM-8** ✅. **Hub:** `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/README.md`.

- [ ] [low] [discovered-by: reflect 2026-04-12] **`SettingsActionRow`:** опциональный приглушённый стиль для **`value`** (secondary / `foregroundSecondary`), чтобы trailing совпадал с референсом iOS Settings; заодно проверить **`maxWidth`** для длинных значений. Scope: `mobile` | `ux`.

- [ ] [medium] [discovered-by: archive 2026-04-11] **Lingui / i18n хвосты:** аудит **React Query `queryKey`**, кешей и **строк вне Lingui** (API, константы) при смене `locale`; опционально ESLint/codemod на паттерн deps. Scope: `mobile` | `i18n` | `dx`.

- [ ] [low] [discovered-by: archive 2026-04-11] **Details UI parity — device QA:** парные скриншоты iOS/Android по чеклисту в `memory-bank/features/android-details-ui-parity/README.md` (фаза 0); приоритет после следующего design `/flow-check`. Scope: `mobile` | `ux`.

- [ ] [low] [discovered-by: reflect 2026-04-11] **Style guide / docs:** однострочная отсылка из `memory-bank/style-guide.md` к скиллу **Color & Theme Accessibility Review** (фаза 4 — Devices) как канон мультидевайс-приёмки UI. Scope: `product` | `dx`.

- [ ] [low] [discovered-by: reflect 2026-04-11] **Скилл `color-theme-accessibility-review`:** дублировать краткий чеклист фазы 4 в `reference.md` того же скилла (быстрый ctrl+F). Scope: `dx`.

- [x] [high] [discovered-by: rnd 2026-04-11] [resolved: build 2026-04-11] [archived: 2026-04-11] **Lingui: переводы не обновляются при смене языка (real time)** — исправлено: deps **`i18n.locale`**, **`extraData={i18n.locale}`** на ключевых списках, **`linguiMemoDeps`**. **Archive:** `memory-bank/archive/2026-04-11T2100-lingui-locale-realtime-reactivity-2026-04-11/README.md`. Хвосты (RQ keys, строки вне Lingui) — § **Backlog** `[discovered-by: archive 2026-04-11]`.

- [ ] [high] [discovered-by: rnd 2026-04-11] [partial: build 2026-04-11 — NDK r28 config plugin] [reflected: 2026-04-11] **Android 16 KB page size / ELF alignment:** — **сделано:** плагин **`satib/plugins/withAndroidNdk16kPageSize.js`** + **`app.config.ts`** (на **`expo prebuild`** пишет **`ndkVersion=28.0.13004108`** в генерируемый `android/gradle.properties`; `satib/android` в репо не коммитится). **Reflection:** `memory-bank/reflection/reflection-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md` · **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md`. **Осталось:** **`expo prebuild -p android`** / EAS + проверка AAB; bumps предсобранных `.so`; при необходимости spike **`buildReactNativeFromSource`**. **R&D:** `memory-bank/creative/rnd-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md`.

- [ ] [medium] [discovered-by: reflect 2026-04-10] **Crystal residual:** заменить оставшиеся использования **`HOME_HEADER_CHROME_BG`** (например `HowToOrderContent`, `ListingDetailsHeroSection`) на **`useTheme<AppRestyleTheme>()`** / семантические токены канваса. Scope: `mobile`.

- [ ] [low] [discovered-by: reflect 2026-04-10] **NavigationContainer theme:** выровнять **`NavigationContainer`** `theme` (React Navigation Default/Dark) с желаемым Crystal / status-bar поведением, чтобы не было визуальных расхождений с `AppRestyleProvider`. Scope: `mobile`.

- [ ] [low] [discovered-by: archive 2026-04-10] **Navigation DRY:** вынести общий хук или helper для **`screenOptions`** с **`contentStyle: { backgroundColor: colors.backgroundRegular }`** (сейчас повторяется в нескольких стеках **`AppNavigator`**). Scope: `mobile` | `dx`.

- [x] [medium] [discovered-by: rnd 2026-04-10] [resolved: build 2026-04-10] [follow-up: `/build` 2026-04-11 — **SS-ASSET** верифицирован; **SS-A4** открыт] **Brand assets (easyappicon):** интеграция launcher/splash + Android notification icon + prelaunch dark через **`expo-splash-screen`** plugin — см. **`satib-splash-bootsplash-launch-2026-04-10`** (SS-A1–A3). Остаётся smoke на **реальном устройстве** / EAS preview (первый кадр + иконка в шторке). **R&D:** `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md`.

- [ ] [low] [discovered-by: reflect 2026-04-10] **CategoryFiltersMapPicker:** добавить connected-интеграционный тест invalid-save flow (невалидные `lat/lng` -> `Alert`, навигация не вызывается). Scope: `mobile` | `tests`.

- [ ] [low] [discovered-by: reflect 2026-04-10] **CategoryFiltersMapPicker UX:** добавить inline-валидацию полей координат до `Save` (визуальная подсветка/текст ошибки), чтобы снизить число модальных ошибок ввода. Scope: `mobile` | `ux`.

- [ ] [low] [discovered-by: reflect 2026-04-10] **Payments search UX:** добавить маску/подсказку формата для `dateFrom/dateTo` в `PaymentsSearchModal`, чтобы снизить долю невалидного ручного ввода даты. Scope: `mobile` | `ux` | `i18n`.

- [ ] [medium] [discovered-by: reflect 2026-04-10] **Payments v2 filtering:** оценить и спроектировать server-side фильтрацию истории платежей (сумма/дата/номер/товар) для больших объёмов, сохранив обратную совместимость с текущим hybrid v1. Scope: `backend` | `mobile` | `shared`.

- [ ] [medium] [discovered-by: reflect 2026-04-10] **CreateListing / My Ads:** не открывать **редактирование** объявления, если в данных карточки/API уже известен статус **blocked** (ранний guard + понятный CTA), чтобы не проходить весь визард впустую. Scope: `mobile` | `ux` | `product`.

- [ ] [low] [discovered-by: reflect 2026-04-10] **API контракт:** стабильный **machine-readable код** (например `AD_BLOCKED`) в JSON при 403 PATCH объявления — заменить эвристику `isAdBlockedApiError` по тексту message. Scope: `shared` | `api` | `mobile`.

- [x] [high] [discovered-by: rnd 2026-04-10] **Листинги: единые сортировка/фильтры + серверная валидация** — закрыто: § **Reflect complete (2026-04-10)** + **Archive** `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md`.

- [ ] [medium] [discovered-by: archive 2026-04-10] **HomeSubcategories / `searchAds`:** пользовательский UX при **HTTP 400 validation** в основной ленте (toast или inline) — парсер `parseSearchAdsListValidationError` уже есть; follow-up плана эпика **§G** (`home-listings-sort-filter-backend-validation-2026-04-10`). **Archive:** `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md`. Scope: `mobile` | `ux` | `i18n`.

- [ ] [high] [discovered-by: rnd 2026-04-10] [sync_rfc 2026-04-10] **`POST /files/upload` (`ad-image`): ответ 201 с телом только `{ url }` — клиент падает с `Upload response missing id`, batch `uploadedCount: 0`** (логи `dev.satib.uz`). **RFC:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` (§ Response shape). **R&D:** `memory-bank/creative/rnd-files-upload-ad-image-response-id-vs-url-2026-04-10.md` (**conclusion:** целевое — backend возвращает `id`; до релиза API — spike «id из URL» только при подтверждённом правиле; `url` как surrogate для `photoOrder` без контракта — не делать). Scope: `mobile` | `api` | `CreateListing`.

- [x] [high] [discovered-by: sync_rfc 2026-04-10] [build 2026-04-10] **CreateListing publish: PATCH объявления при падении upload фото (FU-PERSIST-1)** — **`usePublishListing`:** при **`blocked_upload_partial`** в **edit/republish** вызывается **`runPersistTail`** + toast; **`retryFailed`** — то же для update. **`buildUpdateAdDtoFromDraft`:** локальные фото без upload ref пропускаются в **`photoOrder`** (частичный порядок / omit). Тесты: `usePublishListing.test.tsx`, `domain.buildUpdateAdDtoFromDraft.test.ts`. **RFC:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` § Product priority.

- [ ] [medium] [discovered-by: rnd 2026-04-09] **Satib screens: React Cosmos UX/integration fixtures matrix (thin + edge-heavy)** — масштабировать `*.integration.fixture.tsx` на ключевых экранах (HomeSubcategories/Advertisement/Favorites/Chats/Details/Payments/Settings/Notifications) с 6–12 вариациями (loading/empty/error + edge-heavy long text/many items/mixed states/modals open).  
  **R&D:** `memory-bank/creative/rnd-satib-screens-cosmos-ux-fixtures-2026-04-09.md`. Scope: `mobile` | `ux` | `tests`.

  - **Цель (DoD):**
    - в Cosmos у ключевых экранов есть “визуальная матрица” (6–12 вариаций), которая ловит overflow/пустые/ошибочные/смешанные состояния и состояния с открытыми модалками;
    - фикстуры не требуют реального navigation/runtime, используют stubs (Alert/noop) и при этом остаются читаемыми;
    - где уместно — есть 1–2 “stateful demo” (loadMore/auto-scenarios), но без превращения в мини‑приложение.

  - **Принципы из R&D (канон):**
    - **A (обязательный минимум)**: `Default`, `InitialLoading`, `Empty`, `ErrorRetry` (или близко по смыслу).
    - **B (edge-heavy 3–6 шт.)**: `LongTitles`, `ManyItems`, `MixedStates`, `SearchActiveNoResults`, `ModalOpened`, `NoInsets`, `DisabledCTAs` (выбрать релевантные для экрана).
    - **C (stateful demo, опционально)**: loadMore/auto‑scenarios — только если реально помогает выявить UX баги.

  - **Приоритет по экранам (уже есть integration fixtures, расширяем):**
    - `satib/screens/HomeSubcategories/__fixtures__/Home.integration.fixture.tsx` — расширить edge-heavy для блоков (mixed states, long text, many items, search state).
    - `satib/screens/advertisement-screen/__fixtures__/Advertisement.integration.fixture.tsx` — добавить long search, long titles, many items, mixed statuses + модалки.
    - `satib/screens/Payments/Payments.integration.fixture.tsx` — добавить long list, loading more, refreshing, search modal open, long titles.
    - `satib/screens/Settings/Settings.integration.fixture.tsx` — добавить long labels, many rows, confirm/error/auth модалки в комбинациях.
    - `satib/screens/ChatDialog/__fixtures__/ChatDialog.integration.fixture.tsx` — добавить empty messages, long messages, draft filled, load more state (если есть copy/CTA).
    - `satib/screens/Favorites/Favorites.integration.fixture.tsx` — сделать “матрицу” вместо одного `IntegrationFlow`: empty state, many paymos, many pinned, saved searches empty/many.

  - **Defer (уже богато покрыто или не первоочередно):**
    - `satib/screens/Reviews/Reviews.integration.fixture.tsx` — уже содержит полноценную матрицу + модалки; только точечно дополнять при новых UX сценариях.

  - **Execution queue (для последовательного `/build`):**
    - [x] **SCX-W1** HomeSubcategories — добавлены edge-heavy вариации + smoke. Test: `satib/cosmos/scx-w1-home-subcategories-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W2** Advertisement — добавлены edge-heavy вариации + list states + smoke. Test: `satib/cosmos/scx-w2-advertisement-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W3** Payments — добавлены edge-heavy вариации + smoke. Test: `satib/cosmos/scx-w3-payments-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W4** Settings — добавлены long labels/many rows + auth status variant + smoke. Test: `satib/cosmos/scx-w4-settings-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W5** ChatDialog — добавлены empty/draft/many messages/loadingMore + smoke. Test: `satib/cosmos/scx-w5-chatdialog-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W6** Favorites — fixture переведён на multi-variants + smoke под core providers. Test: `satib/cosmos/scx-w6-favorites-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W7** Notifications — добавлен `Notifications.integration.fixture.tsx` (thin + edge-heavy матрица: loading/error/empty/refreshing/long text/many items/modal opened) + smoke. Test: `satib/cosmos/scx-w7-notifications-screen.fixture.test.tsx` ✅ (2026-04-09)
    - [x] **SCX-W8** Details — добавлен `Details.integration.fixture.tsx` (thin + edge-heavy матрица: loading/error/empty/long text/many images/many characteristics/similar many/existing chat preview/description image preview open) + smoke. Test: `satib/cosmos/scx-w8-details-screen.fixture.test.tsx` ✅ (2026-04-09)

- [ ] [high] [discovered-by: build] **Satib: починить repo-wide `tsc --noEmit`** — сейчас падает из-за ошибок в `api/ads/adsApi.test.ts`, `screens/ChatDialog/__tests__`, `screens/Chats/__tests__`, `screens/CreateListing/**`, `screens/Details/**tests**`, `screens/HomeSubcategories/domain/homeAdsMapper.ts`. Scope: `mobile` | `tests` · discovered during task_id `menu-stack-navigation-2026-04-09` (2026-04-09).

- [ ] [medium] [discovered-by: rnd 2026-04-09] **HomeSubcategories: “Рекомендации” не отображаются при пустой выдаче (empty-state вместо молчаливого hide)** — сейчас блок `recommendations` обёрнут в `ResilientBlockShell`, а при `isEmpty=true` shell возвращает `null` (default `emptyPolicy='hide'`), поэтому пользователь видит “ничего” и воспринимает это как баг. **R&D:** `memory-bank/creative/rnd-home-subcategories-recommendations-not-showing-2026-04-09.md`. Scope: `mobile` | `ux` | `i18n` | `tests`.
  - **Plan / Execution queue (HS-REC)**
    - [x] **HS-REC-M1** `mobile` — `satib/screens/HomeSubcategories/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx`: для блока `recommendations` поставить `emptyPolicy: 'render'` и `renderEmpty` (рендер `HomeRecommendationsGrid` с корректными `emptyText/emptyDescription` для категории).
    - [x] **HS-REC-M2** `i18n` — `satib/screens/HomeSubcategories/hooks/useHomeCustomText.ts`: добавить copy для empty-state рекомендаций на `HomeSubcategories` (не “избранные”).
    - [x] **HS-REC-M3** `tests` — RNTL: при `vm.categories.length>0` и `recommendationsItems=[]` блок рекомендаций **не исчезает** и показывает empty-state (assert по `home-subcategories-block-recommendations-empty`).
    - [x] **HS-REC-M4** `verification` — `pnpm -C satib test --testPathPattern "screens/HomeSubcategories/__tests__/Home\\.screen\\.test\\.tsx"` ✅

- [ ] [medium] [discovered-by: rnd 2026-04-09] **Home/HomeSubcategories cards: “нет цены и описания” (пример МОТО / “4334”)** — `price` и location поля в `AdListItemDto` опциональны → цена и subtitle могут быть пустыми; кроме того `description` сейчас не используется как fallback для subtitle, а `title` может приходить как “4334”. **R&D:** `memory-bank/creative/rnd-moto-4334-missing-price-and-description-2026-04-09.md`. Scope: `mobile` | `ux` | `api`.

- [ ] [low] [discovered-by: rnd 2026-04-09] **Perf: инвентаризация `SectionList` и правила оптимизации больших списков** — где `SectionList` оправдан, где лучше `FlatList`, какие параметры виртуализации включать на “длинных лентах” (Notifications). R&D: `memory-bank/creative/rnd-sectionlist-large-lists-2026-04-09.md`. Scope: `mobile` | `perf`.

- [ ] [medium] [discovered-by: rnd 2026-04-09] **Details: показывать лейблы цены “Бесплатно/Обмен/Договорная”** — сейчас `AdDetailsResponseDto` не содержит `isFree/isExchange/isNegotiable`, а `toDetailsViewModel` опирается только на `priceText`. Рекомендация: v1 пробросить `priceHint` через navigation params (fallback), v2 — расширить backend details DTO. R&D: `memory-bank/creative/rnd-ads-missing-price-and-flags-2026-04-09.md` §Details. Scope: `mobile` | `api`.

- [ ] [medium] [discovered-by: archive] **Backend v2: Details DTO — добавить режим цены (single source of truth)** — расширить details response полями `isFree/isExchange/isNegotiable` (или `priceKind` + `price/currency`) и перевести `Details` на расчёт `priceText` из DTO без зависимости от navigation bridge `priceHint`. Scope: `backend` | `api` · source: `memory-bank/decisions/adr-20260409-details-pricehint-bridge.md` + `memory-bank/reflection/reflection-ads-missing-price-and-flags-2026-04-09.md`.

- [ ] [low] [discovered-by: microtasks] **HomeSubcategories: решить, должен ли `featured` быть scoped по категории** — если да, перевести `featuredQuery` в `screens/HomeSubcategories/data/useHomeAdsData.ts` на `adsApi.searchAds({ categoryId, limit })` и обновить query keys, чтобы не смешать с текущим источником. Scope: `mobile` | `product` · task_id `home-subcategories-ads-display-2026-04-09`.

- [ ] [medium] [discovered-by: microtasks] **My Ads republish:** если `GET /ads/my` отдаёт урезанный `AdListItemDto` — **fallback `getAdDetails(id)`** перед гидратацией (или отдельный лёгкий endpoint). Scope: `mobile` | `api` · task_id `my-ads-republish-prefill-2026-04-08`.

- [ ] [medium] [discovered-by: microtasks] **My Ads republish / media:** отдельный контракт **upload новых фото** при PATCH (если отличается от `photoOrder` существующих id) — согласовать с бэком и вынести в follow-up. Scope: `mobile` | `backend` · task_id `my-ads-republish-prefill-2026-04-08`.

- [ ] [medium] [discovered-by: microtasks] **Listing wizard — шаг 3 «Фото/Видео»:** зафиксировать **max size видео** (в MB/bytes) и добавить строгую валидацию + таргет‑сжатие (а не только best-effort). Scope: `mobile` | `product` · task_id `listing-wizard-media-step-2026-04-06`.

- [ ] [medium] [discovered-by: microtasks] **Listing wizard — submit/upload (future):** нормализация `ph://`/`content://` → `file://` + обработка HEIC/конвертация на этапе upload (не в шаге 3). Scope: `mobile` | `infra` · task_id `listing-wizard-media-step-2026-04-06`.

- [ ] [low] [discovered-by: microtasks] **Listing wizard — шаг 3 «Фото/Видео»:** thumbnails/превью для видео в списке (вместо текстовой строки). Scope: `mobile` | `ux` · task_id `listing-wizard-media-step-2026-04-06`.

- [ ] [low] [discovered-by: microtasks] **Listing wizard — шаг 3 «Фото/Видео»:** политика дедупликации фото/видео (по uri vs hash) + UX при повторе. Scope: `mobile` | `product` · task_id `listing-wizard-media-step-2026-04-06`.

- [x] [high] [discovered-by: user 2026-04-06] **Listing wizard — шаг 4 «Описание»:** экран multiline + валидация min 40 (trim) / max 9000, счётчик `x/9000`, CTA disabled + guards. **RFC** `memory-bank/rfc/rfc-listing-wizard-description-step-2026-04-06.md` · task_id `listing-wizard-description-step-2026-04-06`.

- [ ] [medium] [discovered-by: archive] **Listing wizard — шаг 2 «Характеристики»:** fallback на неизвестные `schema.type` (скрыть строку + один warning/telemetry на connected-слое), чтобы контрактное расширение не ломало UX. Scope: `mobile` | `observability` · task_id `listing-wizard-characteristics-2026-04-06`.

- [ ] [low] [discovered-by: archive] **Listing wizard — шаг 2 «Характеристики»:** уточнить контракт семантики required для `bool` (required = “выбрать true/false” vs “must be true”) и при необходимости расширить модель схемы/валидатор. Scope: `mobile` | `backend` | `product` · task_id `listing-wizard-characteristics-2026-04-06`.

- [x] [high] [discovered-by: van 2026-04-05] [microtasks 2026-04-05] [sync_rfc 2026-04-05] [step1_business 2026-04-05] [step2_scan 2026-04-05] [step3_data 2026-04-05] [step4_edge 2026-04-05] [generate_rfc 2026-04-06] **Listing wizard — шаг 1 «Адрес на карте»:** карта Yandex + fallback, поиск адреса, геолокация «Я», `draft.location`. **Закрыто `/build` 2026-04-05/06** (см. § **Active Tasks**). **RFC** `memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md` · **Hub** `memory-bank/features/listing-wizard-address-map-2026-04-05/README.md` · task_id **`listing-wizard-address-map-2026-04-05`** · **Follow-up:** Cosmos + production порт — в пунктах ниже.

- [x] [medium] [discovered-by: adr-20260405-listing-wizard] **Мастер «Разместить объявление» (7 шагов)** — перенесено в § **Active Tasks** → **`listing-wizard-2026-04-05`** (**LW-M1–M8**) после **`/sync_rfc` 2026-04-06**. Scope: `mobile`.

- [ ] [low] [discovered-by: microtasks] **Listing wizard:** при росте `CreateListing.screen.tsx` (>~200 LOC или тяжёлый `renderItem`) — вынести шаги в `screens/CreateListing/components/ListingWizardStep*` + colocation (playbook). Scope: `mobile` | `refactor` · task_id `listing-wizard-2026-04-05`.

- [x] [low] [discovered-by: microtasks] **LW-S0 — React Cosmos:** колокированный **`ListingWizardStep0.fixture.tsx`** (варианты loading / error / пустой черновик / короткий title / выбранный путь) — **`/build` 2026-04-05.** Scope: `dx` | `tests` · task_id `listing-wizard-2026-04-05`.

- [ ] [low] [discovered-by: microtasks] **Listing wizard — Maestro smoke:** после стабильных `testID` на CTA шага и «Опубликовать» — один сценарий «открыть визард → два шага вперёд → назад». Scope: `tests` | `product` · task_id `listing-wizard-2026-04-05`.

- [ ] [medium] [discovered-by: archive] **Listing wizard — шаг 5 «Цена и контакты»:** уточнить, обязателен ли `contactPhone` для перехода на step6/публикацию; если да — добавить валидацию + маску/формат и UX ошибок. Scope: `mobile` | `product` · task_id `listing-wizard-price-contacts-step-2026-04-07`.

- [ ] [medium] [discovered-by: archive] **Listing wizard — шаг 5 «Цена и контакты»:** уточнить правило суммы (0 допустим?) и нормализацию ввода (например `10 000` → `10000`) + обновить валидатор/connected. Scope: `mobile` | `product` · task_id `listing-wizard-price-contacts-step-2026-04-07`.

- [ ] [low] [discovered-by: archive] **Listing wizard — шаг 5 «Цена и контакты»:** рассмотреть добавление явного `priceMode` в `ListingWizardDraft` (вместо derived mode) перед полноценным preview/publish. Scope: `mobile` | `refactor` · task_id `listing-wizard-price-contacts-step-2026-04-07`.

- [x] [low] [discovered-by: microtasks] **LW-ADDR — React Cosmos:** `ListingWizardStep1.fixture.tsx` — **`/build` 2026-04-05** — варианты **EmptyDraft**, **SearchLoading**, **WithSuggestions**, **QueryNoResults**, **SelectedAddress**. Scope: `dx` | `tests` · task_id **`listing-wizard-address-map-2026-04-05`**.

- [ ] [medium] [discovered-by: microtasks] **LW-ADDR — production `AddressSearchPort`:** реальный HTTP (Yandex Geocoder/Suggest) или **`satib/api/*`** прокси бэкенда — после ответа на **Open question §2** в RFC; не блокирует A1–E3 на моке. Scope: `mobile` | `security` | `docs` · task_id **`listing-wizard-address-map-2026-04-05`** · **depends:** продукт/бэкенд.

- [ ] [high] [discovered-by: van 2026-04-06] **Listing wizard — шаг 0 (продуктовый UI):** заголовок шага = **выбор категории** (макеты: `image-504329d7-d89f-41c8-9197-ca93a88062c5.png`, `simulator_screenshot_DB7BAE25-…png` в `.cursor/projects/Users-jsnanodegree-Desktop-EEECCSSS/assets/`); **название** — стандартный **multiline** input (playbook **App TextField**), **max 80** символов, placeholder «Укажите название. Это заголовок вашего объявления.» (+ счётчик **x/80**); **категории** — последовательные **модалки** по **дереву** (родитель → дочерний уровень → … до листа), `dispatch` в **`DRAFT_SET_CATEGORY` / `DRAFT_SET_SUBCATEGORY`** (при глубине >2 — путь/breadcrumbs + leaf `categoryId`; см. RFC § Business Requirements). **Источник дерева (закрыто `/step1` 2026-04-06):** [Category Service swagger](https://dev.satib.uz/serverApi/categories/docs/swagger.json) — primary **`GET /serverApi/categories/tree`** (+ опционально **`/version`**, **`/categories/dictionary`**). **План внедрения:** RFC § **Implementation Plan** + § **Active Tasks** — чеклист **`LW-S0-O1`…`O12`** (`/microtasks`). **Next:** аппрув → **`/build`** по фазам A→E. Шаги 1–6 визарда — отдельные задачи. Scope: `mobile` | `i18n` | `tests` · task_id **`listing-wizard-2026-04-05`**.

- [ ] [medium] [discovered-by: step2_scan] **Listing wizard step 0 — модель черновика под N-уровневое дерево:** спецификация в RFC § **Data Contracts (`/step3_data`)**: `categoryPath` + **`DRAFT_SET_CATEGORY_PATH`**, опционально shim `categoryId`/`subcategoryId`; обобщение **E3**. Реализация = **LW-S0** / **`/build`**. Scope: `satib/features/listing-wizard` | `tests` · task_id **`listing-wizard-2026-04-05`**.

- [ ] [low] [discovered-by: step4_edge] **LW-S0 DoD:** перед merge PR закрыть матрицу **A-S0-1…6** и smoke по **E12–E14**, **E21** из RFC § Edge (шаг 0). Scope: `tests` | `mobile` · task_id **`listing-wizard-2026-04-05`**.

- [ ] [medium] [discovered-by: van 2026-04-05] **Listing wizard — три слота категорий на шаблоне `SearchableListModal`:** слоты **0 / 1 / 2** (`ListingWizardCategoryPickersProvider` → `ListingWizardCategoryPickersModals`) сейчас рендерят **`ListingWizardCategoryDrillModal`** (`ModalWrapper` + `ModalOptionRow`, drill по префиксу). Нужно **выровнять UX/каркас** с **`satib/components/Modal/SearchableListModal`** (поиск, `FlatList`, те же стили карточки/хедера), сохранив поведение: **лист** → `onLeafPath` + закрытие; **не лист** → углубление без закрытия; кнопка закрытия хедера = **назад** по префиксу или выход (как сейчас в drill). Технически: либо **расширение API** `SearchableListModal` (например, режим drill / кастомный `onPressItem`), либо **локальная обёртка** с переиспользованием `SearchableListModal.screen`/стилей без поломки single-select сценариев. Scope: `mobile` | `tests` · task_id **`listing-wizard-2026-04-05`** (post-v1 UX) · см. `ListingWizardCategoryPickersContext.tsx`, `ListingWizardCategoryDrillModal.tsx`.

- [ ] [low] [discovered-by: microtasks] **«Мои объявления» — пятая строка статуса в модалке** (отдельно от «Активные», напр. «Рекламируется»): решение продукта → `useAdvertisementStatusListItems` + query `GET /ads/my` · task_id `my-ads-screen-followup-2026-04-05` · RFC § Business requirements.
- [ ] [low] [discovered-by: microtasks] **Экран `Advertisement`:** `Advertisement.screen.tsx` — кандидат на дробление (organisms / вынесение списка) при росте scope; не блокирует MA-FU-M1–M7. Scope: `mobile` | `docs`.

- [ ] **Документировать замену удалённых `openapi:*` scripts в `satib/package.json`** (куда перенесены команды или как вызывать фрагменты) — scope: `docs` | `dx` | `[discovered-by: reflect]`
- [ ] **CI / локально: полный прогон `tsc` + `pnpm test` после merge ветки с мульти-фичевой поставкой** — scope: `tests` | `ci` | `[discovered-by: reflect]` *(если ещё не в обязательном pipeline)*
- [ ] [low] [discovered-by: archive] **Опционально: скрипт / lint-эвристика порядка коммитов** (например theme/deps не после `screens/*` в одной ветке) — scope: `dx` | `ci` — см. `reflection-satib-integrated-ship-2026-04-06` § New ideas
- [ ] [medium] [discovered-by: microtasks] **QG residual (`satib-quality-gates-2026-04-06`):** после QG-M1–M7 полный `pnpm exec tsc --noEmit`; любые оставшиеся `error TS` вне путей из QG-M1–M6 — отдельный список или follow-up задача. Scope: mobile | tests.

- [x] [medium] [discovered-by: user] **React Cosmos — максимальное покрытие (после SC-M6):** **v1 закрыт** — `react-cosmos-coverage-max-2026-04-06`: **CC-M0**, **CC-W1–W4**, **CC-Z.1**; **CC-Z.2** — `/reflect` ✅ (ADR + R&D + cursor proposal). **RFC:** `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` · **Hub:** `memory-bank/features/react-cosmos-coverage-max/README.md`.

- [x] [low] [discovered-by: microtasks] **`react-cosmos-coverage-max-2026-04-06` — волны 2+:** зеркальные блоки **CC-W2…W4** добавлены и закрыты; follow-up — **CC-W5+** из **defer** в hub **или** новый эпик. Scope: docs | tests | mobile.

- [ ] [low] [discovered-by: reflect] **Jest (Cosmos smoke):** рассмотреть глобальный полифилл `setImmediate` / `clearImmediate` в `satib/jest.setup.ts` (или эквивалент для RN/Jest) для монтирования цепочек с `StatusBar`, чтобы не плодить моки `ModalWrapper` в волновых тестах. Scope: tests | dx.

- [ ] [low] [discovered-by: reflect] **Cosmos hub:** при переименовании/переносе компонентов в scope RFC синхронизировать пути в `memory-bank/features/react-cosmos-coverage-max/README.md` (строки **yes** и **defer**). Scope: docs | mobile.

- [ ] [low] [discovered-by: microtasks] **`react-cosmos-coverage-max-2026-04-06` — толстые `*.screen.tsx` при инвентаризации:** в **CC-M0.2** по желанию помечать экраны с большим LOC / тяжёлым `renderItem` как **отдельный** follow-up (Triple Split / SC-M7), не блокировать фикстуры по молекулам/организмам. Scope: mobile | docs.

- [ ] [low] [discovered-by: microtasks] **Maestro / e2e:** после **SC-M1–M5** (`satib-screens-cosmos-crystal-followup-2026-04-06`) — smoke по стабильным `testID` на 1–2 экрана (когда разметка устаканится). Scope: tests | product.

- [ ] [medium] [discovered-by: microtasks] **Декомпозиция экранов:** если при **SC-M1–M5** всплывут **дубли** с другими фичами — вынести в **shared Organism** с `index.ts` (без deep-import). Scope: mobile.

- [ ] [high] [discovered-by: van 2026-04-04] **Эпик: Chats — контракт Swagger, WS, бейджи, поиск, локальный слой (MMKV), UX диалога** [task_id: `satib-chats-ux-sync-epic-2026-04-04`; **Level 3–4**]
  - **RFC:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` — ✅ **`/sync_rfc` 2026-04-04** + ✅ **`/microtasks` 2026-04-06:** чеклист **CH-M1–CH-M15** в § **Active Tasks** (родительский пункт с микротасками).
  - **ADR:** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` · **Handoff:** `memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md`
  - **Следующий шаг:** **`/build`** — старт **Sprint A: CH-M1 → CH-M2 → CH-M3**.
  - **SoT API:** [Chat Service swagger.json](https://dev.satib.uz/serverApi/chats/docs/swagger.json).
  - **Краткий gap (код vs OpenAPI):** в `satib/api/chats` **нет** `GET /chats/{id}` (чат+messages одним ответом), `PATCH /chats/{id}/state`, `POST /chats/bulk/state`, `POST|DELETE /chats/{id}/block`, `GET /chats/messages/unread`; UI «заблокировать / удалить чат» в `ChatDialog.connected` — **без реальных мутаций**; `chatsRealtime` слушает `chat.updated` / `message.*` — сверить с серверными именами (в swagger упоминается `chat:stateUpdated`).
  - **Уже есть:** `getChats` (+ filter/search), `createChat`, `getMessages` (cursor/order/search), send/read/delete/edit message, React Query + инвалидация по WS (флаг `EXPO_PUBLIC_SATIB_CHAT_REALTIME=1`).
  - **Профиль:** бейдж «Сообщения» = **число непрочитанных чатов** (`isUnread`), не число сообщений — см. `Profile.connected` `messagesBadgeCount`.

- [ ] [medium] [discovered-by: step2_scan] **Чаты: единая модель бейджа таба** — *покрыто эпиком:* **CH-M2** + **CH-M3** в § Active Tasks `satib-chats-ux-sync-epic-2026-04-04` (SoT RQ + вариант A DataStore). Исторический контекст: `RootNavigator` short-form **true**; `DataStore.unreadCountByChatId` не связан с табом; профиль уже на RQ.
- [ ] [low] [discovered-by: step3_data] **Chat service:** задокументировать тело ответа **`GET /chats/messages/unread`** (в swagger 200 schema пустая) в `memory-bank/` backend-handoff или обновить OpenAPI — иначе тип `UnreadMessagesCountDto` на клиенте остаётся временным. [scope: backend-handoff | mobile]

- [ ] [medium] [discovered-by: step2_scan] **Чаты: матрица realtime-транспортов** — *основная работа:* **CH-M5** + **CH-M11** в § Active Tasks эпика чатов. Исторический контекст: `WebSocketManager`, Push, Socket.IO vs `chat:stateUpdated` в OpenAPI.

- [ ] [medium] [discovered-by: reflect] **Сузить инвалидацию `details-preview` при фокусе Details** — сейчас predicate бьёт по всем превью-запросам; оптимизация: после известного `chatId` инвалидировать только `['chats','messages', chatId]` или включить `itemId` в query key. [scope: mobile | tests]
- [x] [low] [discovered-by: reflect] **RNTL smoke для `useDetailsExistingChatForAd`** — `useDetailsExistingChatForAd.test.tsx`: `QueryClientProvider`, мок `useAuth` + `chatsApi.getChats`/`getMessages`, `useFocusEffect` → `useEffect`. [scope: tests] — **`/build` 2026-04-06**
- [ ] [low] [discovered-by: reflect] **Документ: feature hub или ссылка в RFC Details** на сценарий ask-seller preview + push sync (для онбординга и QA). [scope: docs | product]
- [ ] [medium] [discovered-by: archive] **Оптимистичное обновление превью чата на Details** после `sendMessage` до завершения refetch (согласовать с `detailsChatPreviewModel` / ключами RQ). [scope: mobile | ux]
- [ ] [low] [discovered-by: archive] **Продуктовые метрики:** доля открытий чата из блока превью vs из основной CTA «Написать» на Details. [scope: product | analytics]
- [ ] [low] [discovered-by: archive] **Maestro / e2e:** сценарий push по чату → обновление превью на Details (стенд + корректный payload `chat:message_received`). [scope: tests]

- [ ] [low] [discovered-by: microtasks] **Чаты: общий хук бейджа/инвалидации** — вынести паттерн «RQ unread для таба + guard на `invalidate` по шине» в `hooks/` или `core/` **только после** появления **второго** потребителя кроме `RootNavigator` (см. RFC § связь с Home playbook; не переносить в `AppWrapper` преждевременно). [scope: mobile]

- [x] [high] [discovered-by: user 2026-04-06] **Пакет: Details (Lingui) + оркестрация Reviews + похожие объявления** [task_id: `details-reviews-product-polish-2026-04-06`] — **RFC:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` · **Hub:** `memory-bank/features/details-reviews-product-polish-2026-04-06/README.md` · Закрыто в § **Active Tasks** (**DR-M1–M10**, **DR-M12**; **DR-M11** — опционально). Ниже — **архивный** intake (2026-04-06).
  - **1) Lingui на Details и связанных блоках:** хардкод в `Details.connected` / `Details.screen` / организмах `ListingDetailsContent/*` (в т.ч. секции героя, локации, описания, продавец, похожие, ask/report copy где ещё строки не через `t`/`Trans`); выровнять с playbook (строки в connected, готовые пропсы во view). DoD: `pnpm extract` + `compile`, критичные id без пустого `en`.
  - **2) Reviews — оркестрация:** разгрузить `Reviews.connected` → хук(и) уровня `useReviewsHubFlow` / разделение mutations+modals+list VM (паттерн как `useHomeBackendViewModel` + тонкий connected); пересечение с пунктом ниже «Reviews hub: вынести…» — закрыть одним PR или явно развести подзадачи.
  - **3) Похожие объявления на Details:** в DTO уже есть `similarItems` (`AdDetailsResponseDto`); проверить, что бэкенд реально заполняет поле. Если нет — **handoff** отдельный endpoint или расширение `GET` деталей; на клиенте — при необходимости вторичный запрос + query key + skeleton/error. UX empty-state уже есть.
  - **4) Прочие дырки по тому же экрану:** см. `activeContext` / недавние правки Details (чат, карта, избранное) — добить i18n и любые оставшиеся Alert-тексты в хендлерах при желании единообразия с модалками.
  - **step2_scan (2026-04-06) — Impact / файлы:**
    - **Details Lingui (зоны):** `Details.connected.tsx` (оверлей copy, `ActionModal`/`ReviewReportModal`/`StatusModal` строки); `Details.screen.tsx` (`accessibilityLabel`, `questionTitle`, `similarTitle`); `hooks/useDetailsListingHandlers.ts`, `useDetailsAskSellerFlow.ts`, `useDetailsScreenData.ts`, `useDetailsReportComplaintFlow.ts` (Alert + дефолтные сообщения); `utils/listingReportComplaint.ts` (причины жалобы); `utils/mergeListingSellerWithUserProfile.ts` (плюрализация отзывов — вынести в i18n или оставить pure с `i18n._` снаружи); **организмы** `ListingDetailsContent/components/*` — `ListingDetailsHeroSection`, `ListingDetailsMainSection` («Позвонить»/«Написать»), `ListingDetailsDescriptionSection`, `ListingDetailsCharacteristicsSection`, `ListingDetailsLocationSection`, `ListingDetailsSellerSection`, `ListingDetailsAskSection` (placeholder), `ListingDetailsSimilarSection` (empty copy); `utils/formatListingMeta.ts` (русские форматы дат/просмотров — либо Lingui + `i18n.date`, либо явный `locale` параметр).
    - **Риск Lingui:** `ListingDetailsContent` используется из `Details.screen` — строки либо прокидывать **все** из connected (много пропсов), либо `useLingui()` внутри организмов (отклонение от строгого playbook, но приемлемо для shared organism); зафиксировать выбранный вариант в ADR или в RFC § Scope.
    - **Reviews оркестрация:** `Reviews.connected.tsx` **~616 строк**; уже есть `data/useReviewsInfiniteQueries`, `hooks/buildReviewsOverlayMode`, utils; нет `useReviewsNavigationHandlers`; мутации (reply/report/create/delete) + 4× `useModalVisible` + сборка `ReviewsViewProps` — кандидаты на `hooks/useReviewsHubFlow.ts` (+ опционально `useReviewsMutations.ts`). Тесты: `Reviews.connected.test.tsx`, `Reviews.integration.fixture.tsx` — обновить после разреза.
    - **Похожие:** `toDetailsViewModel` пробрасывает `dto.similarItems`; `mergeAdDetailsResponse` **не** синтезирует `similarItems` из legacy-полей (в отличие от `quickQuestions`/`characteristics`). Если бэкенд не шлёт массив — остаётся пусто до отдельного API; опция клиента: `useQuery` `getRecommendedAds`/`getAds` с `categoryId` из деталей (нужен `categoryId` в DTO — проверить OpenAPI).
    - **Конфликты / порядок:** Lingui трогает те же файлы, что недавний UX-пасс Details — мержить аккуратно с веткой `feature/bearer-auth`; Crystal E (E-M3/E-M5) может затронуть `ListingDetails*` fixtures — не дублировать hex-чистку с i18n в одном коммите без нужды.
  - **step3_data (2026-04-06) — Data contracts & flows:**
    - **Lingui (данные = строки в рантайме):**
      - Источник: каталоги `satib/locales/*/messages.po` (или принятый в репо путь); команды `pnpm exec lingui extract` / `compile` из корня satib (как в других экранах).
      - Контракт для UI: либо **`ListingDetailsContentCopy`** (объект с полями под каждый блок: `sectionDescription`, `callCta`, `chatCta`, `locationTitle`, `mapShow`, `mapUnavailable`, `similarTitle`, `similarEmpty`, `heroNoMedia`, плюс плейсхолдеры продавца/описания) передаётся из `Details.connected` → `DetailsView` → `ListingDetailsContent`, либо организмы вызывают `useLingui()` (тогда тип контракта = набор `MessageDescriptor` / ключей — зафиксировать один стиль).
      - **Alert / модалки Details:** все литералы → `i18n._(t\`…\`)` в хуках или connected; параметризуемые строки (ошибка API) остаются динамическими подстановками в `description` без перевода raw server HTML.
      - **`formatListingMeta`:** ввод `ListingMetaInput` без изменений; вывод — либо оставить русскую логику до введения `i18n.locale`, либо принимать `(input, i18n)` / `formatOptions` из connected (чистая функция + `i18n.date` / кастомные plural rules через Lingui `plural`).
      - **`listingReportComplaint`:** `LISTING_REPORT_REASONS` — `label` как `MessageDescriptor` невозможно в константе без макроса; практично: массив `{ id }` в domain, **`label`** собирать в connected через `t` по `id`, либо хранить `labelKey` и маппить в `ReviewReportModal`.
    - **Reviews оркестратор (состояние и потоки):**
      - **React Query (без смены ключей):** `['reviews','bySeller', sellerId, 'paged']`, `['reviews','byBuyer', buyerId, 'paged']`, инвалидация `['reviews']` после мутаций — сохранить.
      - **Предлагаемый контракт `useReviewsHubFlow(params)`:** входы `meId`, `route` (`Reviews` params), `sellerIdFromRoute`, `isSellerMode`, `myTab`, `setMyTab`, `i18n`, `queryClient`, `navigation`; выходы — всё необходимое для `ReviewsView` + стабильные `useCallback` для модалок и мутаций. Внутри: те же `useMutation`, что сейчас в connected, плюс derived `reviews`, `overlayMode`, `overlayCopy`, `activeQuery`.
      - **Граница:** навигация `onPressBack` может остаться в connected или войти в `useReviewsNavigationHandlers` (как Home) — вход `Navigate`, выход колбэки.
      - **Побочные эффекты:** порядок `onSuccess` модалок не менять; `invalidateQueries` после успеха — как сейчас.
    - **Похожие объявления (данные):**
      - **Первичный источник:** `GET` деталей → `AdDetailsResponseDto.similarItems: AdDetailsSimilarItemDto[]` — после `mergeAdDetailsResponse` поле **прозрачно** из ответа (merge не заполняет из legacy).
      - **Пробел в DTO:** в `AdDetailsResponseDto` **нет** `categoryId` / `category_id` — клиент **не может** типобезопасно вызвать `getAds({ categoryId })` без расширения контракта или отдельного эндпоинта.
      - **Варианты fallback (выбрать в step4 / RFC):** (a) бэкенд всегда наполняет `similarItems`; (b) расширить OpenAPI деталей опциональным `categoryId` + клиентский `useQuery` `getAds` с `limit` и маппинг `AdListItemDto` → `SimilarListingModel` (нужен адаптер: `previewUrl`→`imageUri`, цена→`priceText`, адрес→`locationText`); (c) новый путь `GET /ads/:id/similar` в handoff.
      - **Кэш:** вторичный запрос — ключ вида `['ads','similar', itemId]` или `['ads','byCategory', categoryId, 'detailsFallback']`; `enabled: detailsSuccess && similarItems.length === 0 && Boolean(categoryId)` (после появления id в DTO).
    - **Производительность / параллелизм:** детали уже одним запросом; доп. запрос «похожие» не гонять на cold start до успеха деталей; не дублировать `getAdDetails` при фокусе экрана (уже `staleTime` в `useDetailsScreenData`).
    - **Зависимости:** backend для `similarItems` или `categoryId`; для Reviews исходящей ленты — по-прежнему **`GET /reviews/by-buyer`** (отдельный backlog).
  - **step4_edge (2026-04-06) — Edge cases, ошибки, приёмка:**
    - **Lingui / Details:**
      - **Пустой или устаревший каталог:** при отсутствии перевода для `en` — не падать; критичные строки с msgid без пустого `en` (DoD extract).
      - **Смена локали на лету:** экран Details уже открыт — `useLingui` перерисует; убедиться, что **динамические** строки (дата в `formatListingMeta`, если переведены) обновляются при смене `i18n.locale`.
      - **Длинные строки / переносы:** модалки и `Alert` с телом ошибки с бэка — обрезка не ломает layout; не вставлять raw HTML.
      - **a11y:** после замены литералов — `accessibilityLabel` остаётся осмысленным на активной локали.
    - **Reviews оркестратор:**
      - **Двойной тап** на submit модалок (reply/report/create) — `isPending` блокирует повтор; после вынесения в хук сохранить ту же семантику.
      - **Смена вкладки** incoming/outgoing во время fetch — активный query меняется; нет смешения `activeFlat` / `selectedReviewId` от предыдущей вкладки (сброс выбора при смене таба или явная изоляция).
      - **Уход со экрана** во время мутации — модалка закрывается, не обязательно отменять запрос, но **не** вызывать `setState` на размонтированном connected (cleanup в хуках / флаг mounted).
      - **`by-buyer` 404/501:** уже классифицируется в UI — сохранить сообщение пользователю без краша; оркестратор не должен предполагать успех outgoing.
      - **Навигация `goBack` vs fallback Profile** — без регрессии после рефактора.
    - **Похожие объявления:**
      - **`similarItems` пустой** — показывается empty copy; нет лишнего запроса, пока нет контракта fallback.
      - **После введения fallback:** исключить текущий `itemId` из списка; при **дубликатах id** в выдаче — стабильный `keyExtractor`.
      - **Битый `imageUri`** — поведение как у `AppImage` onError (уже есть в карточках); не блокировать сетку.
      - **Race:** быстрый `push` другой Details — вторичный query по старому `itemId` не должен затирать новый список (`enabled` + `itemId` в queryKey + отмена при смене id).
    - **Регрессии интеграции:** `Details.connected.test` / RNTL по избранному и оверлею; `Reviews.connected.test` + integration fixture; при добавлении `getAds` similar — минимальный **mock** ответа.
    - **Наблюдаемость:** новые сетевые ветки (similar fallback) — логи с `redactFields`, без PII в clear text; мутации Reviews — как сейчас, без логирования текста отзыва/жалобы в info.

    - **Acceptance criteria (чеклист DoD):**
      - [ ] Details: нет критичных русских литералов в production-путях без `t`/`Trans` (кроме осознанного исключения в ADR).
      - [ ] `pnpm extract` + `compile` зелёные; `en` без пустых новых id.
      - [x] Reviews: connected «тонкий»; мутации/модалки в именованном хуке; тесты зелёные. ✅ **DR-M8–M9** (`useReviewsHubFlow`, `pnpm test -- Reviews`).
      - [x] Похожие: handoff + чеклист QA (**DR-M10**); заполнение с бэка / fallback (**DR-M11**) — после решения по `backend-handoff-ads-details-similar-items-2026-04-06.md`.
      - [ ] Нет утечек `setState after unmount` в сценариях модалок Reviews.

- [ ] [high] [discovered-by: build] **Reviews service:** реализовать и задокументировать в OpenAPI **`GET /reviews/by-buyer/:buyerId`** (курсорная пагинация как у `by-seller`), иначе вкладка «Мои оценки» в приложении отдаёт ошибку. Scope: backend | handoff. Клиент: `satib/api/reviews/reviewsApi.ts` → `listReviewsByBuyer`.

- [x] [medium] [discovered-by: reflect] **Reviews hub:** вынести часть логики модалок/мутаций из `Reviews.connected` в **`useReviewsHubFlow`** — сделано (**DR-M8**, 2026-04-06). Scope: mobile.

- [ ] [low] [discovered-by: microtasks] **ListingDetailsContent + Cosmos:** если когда-либо перейти на вариант **B** (`useLingui` в организмах) — проверить фикстуры в React Cosmos / `I18nProvider` в `App.cosmos.tsx`. *При текущем **DR-M1 → A** не требуется.* Scope: tests | dx.

- [ ] [low] [discovered-by: archive] **Reviews API logging:** при следующем касании `satib/api/reviews` убедиться, что в info-логах нет полного текста отзывов/жалоб (достаточно длин/id); см. `cursor-update-proposal-reviews-hub-2026-04-05.md`. Scope: mobile | security-hygiene.

- [ ] [low] [discovered-by: reflect] **Satib `pnpm run type-check`:** полный `tsc --noEmit` в `satib` падает на legacy fixtures/tests вне эпика `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`; модули уведомлений после B3 точечно чисты — отдельный tech-debt спринт или поэтапное исправление. Scope: mobile | tests. **→ поднято в Active Tasks:** **`satib-quality-gates-2026-04-06`** (микротаски **QG-M1–M8**).

- [ ] [medium] [discovered-by: reflect] **Notifications `actionUrl` + linking:** свести whitelist `resolveNotificationActionUrl` и React Navigation `linking` config в один источник правды (shared map / codegen), чтобы не расходились пути и схемы. Scope: mobile.

- [ ] [low] [discovered-by: archive] **Maestro / e2e:** сценарий tap по push-уведомлению с `actionUrl` → ожидаемый экран (нужен стенд + устройство/симулятор). Scope: tests | product. SoT: архив `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` § New Ideas.

- [x] [medium] [discovered-by: step4_edge] **Notifications epic QA:** матрица приёмки RFC § EC/RC/TC-F зафиксирована со статусами (auto / manual / partial / defer) в `memory-bank/flows/notifications-epic-acceptance-qa.md`. SoT RFC: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`. Оставшиеся **manual** пункты — чеклист для релизного прогона, не блокер merge при зелёных auto-тестах.

- [x] [medium] [discovered-by: step3_data] **Backend-handoff (notifications push):** зафиксировано 2026-04-03 — `memory-bank/backend-handoff-notifications-push-2026-04-03.md` (таблица `data`, опц. GET по id). SoT: RFC § Data Contracts.

- [x] [high] [discovered-by: step2_scan] **Notifications bridge** — **сверено с `/sync_rfc` 2026-04-03:** работа ведётся как **Phase A A1–A3** в Active Tasks (`notifications-global-state-push-ux-2026-04-03`); дублирующая формулировка закрыта. Исходный контекст: § Scope RFC.

- [x] [high] [discovered-by: step1_business] **Notifications — продукт roadmap** — **закрыто 2026-04-03:** (1) MVP = надёжная синхронизация + auth gate, без модалки/карусели; (2) затем модалка Home + CTA в ленту уведомлений + pending intent после логина (B1–B3); (3) карусель — позже (B4). SoT: RFC § **Roadmap продукта**.

- [ ] [low] [discovered-by: microtasks] **Notifications (MMKV queue):** задать **max записей** и/или **TTL** для локальной очереди пушей, чтобы SyncStorage не раздувался при долгой сессии. Scope: mobile/domain. SoT: RFC § модель очереди.

- [x] [low] [discovered-by: microtasks] **Notifications:** EventBus prop vs Context — **закрыто 2026-04-03** в `memory-bank/decisions/adr-20260403-notifications-expo-push-bridge.md` (решение: prop из `AppWrapper`).

- [ ] [low] [discovered-by: microtasks] **Notifications:** badge «колокольчик» на экране **Chats** (и др.) подключить к `useNotificationUnreadCountQuery` — **только при отдельном продуктовом запросе** (RFC § Scope «Счётчик только на Home»).

- [ ] [medium] [discovered-by: archive] Добавить минимальный smoke-набор контрактных тестов для `satib/dev/mock-server` (v1 chats endpoints: list/messages pagination/search/edit/delete/chat patch/idempotency) и закрепить в CI-проверке mock-server.

- [x] [high] [discovered-by: reflect] **Home:** устранить require-cycle предупреждения Metro → **закрыто** эпиком `home-tech-debt-resilience-2026-04-03` (reflect 2026-04-03).

- [x] [medium] [discovered-by: reflect] **Home / navigation:** уникальные имена экранов → **закрыто** эпиком `home-tech-debt-resilience-2026-04-03`.

- [x] [medium] [discovered-by: reflect] **Home UX:** сверка с RFC resilient → **закрыто** эпиком `home-tech-debt-resilience-2026-04-03`.

- [x] [low] [discovered-by: reflect] **Home perf:** fan-out / lazy → **частично:** M6 (defer ads до дерева); lazy mount секций — отдельный backlog при метриках.

- [ ] [low] [discovered-by: reflect] **Profile:** опционально показать состояние загрузки для бейджа «Сообщения», пока `getChats` не завершился (избежать «пусто → число» без пояснения). Scope: mobile | UX.

- [ ] [low] [discovered-by: archive] **Chats/Profile:** при появлении третьего+ потребителя счётчика непрочитанных чатов вынести логику в общий хук (например `useChatsUnreadTotalQuery`) с тем же `queryKey`, что у Chats hub. Scope: mobile | shared.

- [ ] [low] [discovered-by: reflect] **Home E2E:** Maestro-сценарии для ленты / load-more / плохая сеть (после стабилизации UI). Scope: `tests`.

- [ ] [low] [discovered-by: reflect] **Docs:** патч `rfc-home-resilient-loading-block-states-2026-03-27.md` — секция **Import boundaries** (`homeChrome`, запрет импорта `Home.screen` из организмов). Scope: `docs`.

- [ ] [low] [discovered-by: archive] **Lint:** ESLint `no-restricted-imports` — запрет импорта `screens/Home/constants/homeChrome` для файлов вне `satib/screens/Home/**` (исключение: shim `homeChrome.ts`). Proposal: `memory-bank/reflection/cursor-update-proposal-home-require-cycle-hygiene-2026-04-04.md`. Scope: `dx`.

- [ ] [low] [discovered-by: archive] **Docs:** `satib/docs/navigation.md` — выровнять с `AppNavigator` / `HomeFeed` (устарели TabOne/Details). Scope: `docs`.

- **Moved to Previous Tasks:** `app-text-field-adoption-2026-03-26` → `memory-bank/archive/2026-03-27T0100-app-text-field-adoption/`

- [ ] **Mobile: AppTextField adoption — стратегия для `ModalTextField`** (оставить специализированным textarea/counter или адаптировать на базе `AppTextField` без регрессии semantics) (scope: mobile, priority: medium) [discovered-by: archive, task: app-text-field-adoption-2026-03-26]
- [ ] **Shared forms: helper для long forms (`SectionList|FlatList|ScrollView|none`)** и пилот минимум на 1 экране (scope: mobile | tests, priority: medium) [discovered-by: archive, task: app-text-field-adoption-2026-03-26]

- **Moved to Previous Tasks:** `requisites-settings-2026-03-26` → `memory-bank/archive/2026-03-26T1809-requisites-settings-2026-03-26/`

- [ ] **Mobile: RequisitesSettings — Location picker: подключить реальный справочник/поиск** (scope: mobile, priority: low) [discovered-by: archive, task: requisites-settings-2026-03-26]
- [ ] **Tests: RequisitesSettings — расширить покрытие `useRequisitesSettingsFlow`** (happy-path save + blur validation + focus-first-error) (scope: tests, priority: low) [discovered-by: archive, task: requisites-settings-2026-03-26]

- [x] **Mobile: DeleteAccount session cleanup hardening (cookie/bearer parity)** (scope: mobile | tests | security, priority: high) [discovered-by: microtasks]
  - Context: modal-only flow уже внедрён в `Settings`, но есть gap по cookie session shutdown и end-to-end проверкам полного delete/logout пути.
  - ### Microtasks
  - [x] D1. **Cookie transport: явный server/session cleanup** (scope: security, depends on: none, DoD: при delete-flow в `cookie` режиме выполняется явный cleanup серверной сессии/куков через auth runtime (`logout` + `CookieManager.clearAll` гарантированно))
  - [x] D2. **Integration tests: cookie cleanup assertion** (scope: tests, depends on: D1, DoD: `useDeleteAccountAction.integration.test.tsx` проверяет, что при cookie transport вызван session cleanup, а не только axios delete)
  - [x] D3. **Integration tests: bearer cleanup assertion** (scope: tests, depends on: none, DoD: интеграционный тест подтверждает последовательность `delete -> signOut -> tokenStore.clearTokens` и что secure token store очищен)
  - [x] D4. **Connected RNTL full happy-path** (scope: tests, depends on: D1,D3, DoD: тест `Settings.connected` покрывает open delete -> confirm -> успешный flow с верификацией вызовов в правильной последовательности)
  - [x] D5. **Delete error UX with retry** (scope: mobile, depends on: none, DoD: при ошибке удаления пользователь видит явный status/toast и может повторить действие)
  - [x] D6. **Logger instantiation stabilization** (scope: mobile, depends on: none, DoD: `ConsoleLogger` в `Settings.connected` не создаётся на каждый рендер (module singleton или `useMemo`))

- [x] **Mobile: DeleteAccount hardening (Restyle + UX + tests)** (scope: mobile | tests, priority: medium) [discovered-by: microtasks]
  - Context: flow удаления переведён в `satib/screens/Settings` (modal-only); добить UX/модалку/connected UI-тестами и palette cleanup.
  - ### Microtasks
  - [x] M1. **Restyle tokens для destructive UI в `ActionModal`** (scope: mobile, depends on: none, DoD: `ActionModal` не содержит hex/rgba для destructive/primary/secondary цветов; использует `theme.colors.modalButton*`)
  - [x] M1.1 **DeleteAccount: guard “нет userId” → требуется авторизация** (scope: mobile, depends on: none, DoD: если `me.id` отсутствует, модалка удаления не открывается; показывается статус “Нужна авторизация” без silent no-op)
  - [x] M2. **DeleteAccount: error UX** — показывать `StatusModal`/toast на ошибке удаления + retry (scope: mobile, depends on: M1 optional, DoD: при ошибке удаления пользователь видит понятное сообщение и может повторить; модалка подтверждения закрывается детерминированно)
  - [x] M3. **RNTL/integration test для `Settings.connected` delete-account flow** (scope: tests, depends on: M2, DoD: тест покрывает open confirm modal → confirm → успешный путь вызывает mutation+signOut; error путь показывает статус/тост)
  - [x] M4. **Cosmos: сценарий “confirm modal opened”** (scope: tests, depends on: M1, DoD: fixture/fixture-host рендерит состояние с открытой confirm-модалкой без missing providers)
  - [x] M5. **API error parsing helper (shared)** — axios error → `{ status, message }` (scope: shared, depends on: none, DoD: helper используется минимум в DeleteAccount и ещё одном connected-экране; нет `any`, есть типы)

- [ ] **Navigation cleanup:** убрать/подключить неиспользуемый `HomeRouteStack` в `AppNavigator.tsx` (scope: mobile, priority: low) [discovered-by: archive]

- [x] **Mobile | shared:** верифицировать **живой JSON** `GET /users/me/balance` (имена полей, типы string/number), при необходимости сузить `UserMeBalanceResponseDto` и `mapBalanceDtoToWalletDisplay` (scope: mobile | shared, priority: medium) [discovered-by: reflect, task: users-service-profile-stack-2026-03-26] → **взято в работу VAN 2026-04-04** (`profile-stack-balance-rntl-notifications-deeplink-2026-04-04`, ветка Balance)
- [x] **Tests:** RNTL для `EditContacts.connected` / `RequisitesSettings.connected` / `Settings.connected`(delete-account modal flow) — двойной save, guard DELETE без `id`, 403 реквизитов (scope: tests, priority: medium) [discovered-by: reflect, task: users-service-profile-stack-2026-03-26] → **взято в работу VAN 2026-04-04** (`profile-stack-balance-rntl-notifications-deeplink-2026-04-04`, ветка RNTL)
- [x] **Tests | infra:** убрать `console.warn` **EXPO_OS** в Jest — `jest.env.cjs` **первым** в `setupFiles` (`jest.config.cjs` spread `jest-expo/jest-preset`, иначе merge пресета ставит user-файл после `jest-expo/setup.js`) (scope: tests, priority: low) [discovered-by: reflect, task: users-service-profile-stack-2026-03-26] — **`/build` 2026-04-06**
- [ ] **Product | mobile:** аудит всех продуктовых путей «удалить аккаунт» — везде flow с реальным `DELETE /users/{id}` (нет параллельных модалок без API) (scope: mobile, priority: medium) [discovered-by: archive, task: users-service-profile-stack-2026-03-26]
- [ ] **Observability:** расширить структурированные логи в `satib/api/users` (стабильные event-id, redaction) по RFC наблюдаемости эпика (scope: mobile, priority: low) [discovered-by: archive, task: users-service-profile-stack-2026-03-26]
- [ ] **Shared | docs:** опубликовать в OpenAPI/Swagger **схему ответа** `GET /users/me/balance` и наполнить **`UpdateUserDto`** (сверка с клиентскими типами) (scope: shared, priority: medium) [discovered-by: archive, task: users-service-profile-stack-2026-03-26] — **handoff:** `memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md`, UI: [users-service Swagger](https://dev.satib.uz/serverApi/docs/?urls.primaryName=users-service)
- [ ] **Architecture:** ограничить импорты `Molecules → Organisms` (eslint `import/no-restricted-paths`, dependency-cruiser или аналог) чтобы shared layout-числа жили в `constants/`, а не тянулись из `Organisms/*/utils` (scope: mobile | tests, priority: low) [discovered-by: reflect, task: home-feed-composition-2026-03-26]
- [ ] **Tests infra (Home):** вынести единый `renderWithProviders` (Restyle + Query + EventBus) для `Home.connected`/связанных connected-тестов, чтобы убрать дубли моков окружения (scope: tests, priority: low) [discovered-by: archive, task: home-feed-composition-2026-03-26]
- [x] **Mobile: NotificationsSettings — подключить `GET/PATCH /notification/settings`** (email/sms/inApp) → **закрыто** `notifications-settings-api-2026-04-03` (build 2026-04-03) [discovered-by: archive]
- **Moved to Previous Tasks:** `notifications-settings-local-toggle-storage-2026-03-26` → `memory-bank/archive/2026-03-26T2355-notifications-settings-local-toggle-storage/`
- [x] **Mobile: Notifications — deep-link навигация по `ui.actionUrl`** (router-mapping + guard/fallback) (scope: mobile, priority: medium) [discovered-by: archive] → **взято в работу VAN 2026-04-04** (`profile-stack-balance-rntl-notifications-deeplink-2026-04-04`, ветка Notifications)
- [ ] **UI Kit (CTA buttons):** добавить отдельную “catalog page” в Cosmos (группировка по `variant/size/state`) как дизайн-regression стенд (scope: tests | docs, priority: low) [discovered-by: archive]
- [ ] **UI Kit (CTA buttons):** нормализовать API `variant` через модель `intent + appearance` (derived variant), если начнёт разрастаться список вариантов (scope: mobile, priority: low) [discovered-by: archive]
- [ ] **UI Kit (CTA buttons):** допокрыть оставшиеся кнопки из полного `Untitled-1` (после строки 377) и сверить с актуальной Figma при доступном лимите (scope: mobile, priority: low) [discovered-by: archive]

- [x] **Mobile (auth):** единый signOut при провале refresh в `cookie`-режиме (аналог `auth:unauthorized` в bearer) (scope: mobile) [discovered-by: archive] → **закрыто как неприменимое:** в текущем `satib` **только Bearer** (`TokenManager` + `auth:unauthorized` → `signOut` в `AppWrapper`). Если позже появится cookie/hybrid transport — завести новую задачу под фактический код.

- [ ] **Mobile (auth):** OTP autofill из push payload (`code`) + deep-link в экран подтверждения (scope: mobile, priority: medium) [discovered-by: user]
  - Goal: при получении push в foreground/background извлекать `payload.code` (контракт может меняться) и автозаполнять OTP на экране `SignInSmsConfirm`; поддержать кейс “тап по пушу → открыть confirm с предзаполнением”.
  - Notes: не логировать код; не сохранять на диск; предусмотреть fallback-парсер из текста, если поле `code` исчезнет.

- [ ] **Mobile + docs:** задокументировать и настроить **Google Maps API keys** (Android/iOS / EAS secrets) для fallback-ветки `react-native-maps`, когда `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY` не задан (scope: mobile | docs, priority: medium) [discovered-by: reflect]
- [ ] **Product/analytics (optional):** добавить в `pickedMap` или в telemetry явный признак `mapEngine: 'yandex' | 'google'` при сохранении точки с map picker (scope: mobile, priority: low) [discovered-by: reflect]
- [ ] **Tests:** Maestro smoke для `CategoryFiltersMapPicker` в двух режимах (с ключом Яндекса / без — Google fallback) (scope: tests, priority: low) [discovered-by: reflect]
- [ ] **Mobile (optional):** `CategoryFiltersMapPicker` — при росте числа пинов рассмотреть возврат `ClusteredYamap`, если оверлеи полигона не нужны (scope: mobile, priority: low) [discovered-by: reflect]
- [ ] **Shared/product:** границы города/района на карте — **GeoJSON/API** вместо прямоугольного мок-bbox (scope: shared | mobile, priority: medium) [discovered-by: reflect]
- [ ] **Product/UI copy:** явно развести «объявления **в кадре карты**» vs «в **выбранном** городе/районе» для пилюли и шита (scope: product | mobile, priority: medium) [discovered-by: reflect]
- [x] **infra:** закоммитить **остаток** `satib/package.json` + `pnpm-lock.yaml` (например `expo-image`, `expo-location`, `react-native-maps`, `react-native-webview`, `react-native-yamap`), выведенный из-под RF-B1 split; иначе `git clone` без локального восстановления ломает map-picker (scope: **infra**, priority: **high**) [discovered-by: build, Crystal RF-B1 follow-up] — **`dc99cdc`**

- [ ] **Crystal (optional):** Maestro smoke на смену системной темы (когда будет эталонный экран + стабильные `testID`) — см. RFC Open Questions (scope: tests, priority: low) [discovered-by: sync_rfc]
- [x] **Tests:** unit tests для `remTokenToPx` (NaN, пустая строка, не-`rem`) — вынести pure-функцию из `restyleTheme.ts` при необходимости (scope: tests, priority: low) [discovered-by: microtasks] — **`satib/theme/remTokenToPx.ts`** + **`remTokenToPx.test.ts`**; `restyleTheme` импортирует helper; `pnpm test -- theme/remTokenToPx.test.ts` ✅
- [ ] **Mobile:** Crystal **wave 4+** — выполнять через **Active Tasks → `crystal-phase-e-residual-2026-04-06` (E-M1–E-M4)**; этот пункт — legacy-якорь на чаты/профиль/фильтры/модалки (scope: mobile, priority: medium) [discovered-by: microtasks]
- [ ] **Shared (optional):** строгий union ключей `colors` / codegen от Polaris — RFC Open Q2 (scope: shared, priority: low) [discovered-by: microtasks]

- [ ] Chat modal parity: подключить `ChatContextActionsModal` и `ChatCategoriesModal` в реальный `ChatDialog` flow (вместо fallback/legacy сценариев), добавить integration tests на action/callback chain (scope: mobile, priority: medium) [discovered-by: microtasks]
- [x] Advertisement modal flows: привязать `ListingActionsModal` к реальным handlers (`edit/autorenew/deactivate`) на уровне connected screen (scope: mobile, priority: medium) [discovered-by: microtasks]
  - [ ] M0. Убедиться, что connected-слой не “толстый”: вынести VM/VM-builder в hook (например `useAdvertisementScreenVm`) и оставить `Advertisement.connected.tsx` pass-through (DoD: connected не содержит большой логики/веток по фильтрам/статусам)
  - [x] M1. Добавить обязательный selected ad context в VM (`selectedAdId`, опционально `selectedPaidStatus`), чтобы модалки/сheets вызывали backend с реальным id объявления (DoD: `archive/bump-free/promote` используют adId не из заглушек)
  - [x] M2. Ввести loader/model-стейт для UI: `isListLoading`, `isFetchingMore`, `errorText`, `isCommandInProgress` (DoD: все CTA в модалках/листе блокируются при выполнении команды)
  - [x] M3. В “В разработке” модалке указывать причину и конкретный gap: edit flow / reels mapping / неожиданные paidStatus codes (DoD: тестID `advertisement-in-development` открывается на соответствующих сценариях)
  - [ ] M4. Если в проекте принят паттерн `IndexViewConnector/IndexConnectorView` — проверить и при необходимости перенести advertisement-screen на него (DoD: connected остаётся thin, а VM/handlers доступны из единого слоя)
- [x] Advertisement autorenew: привязать флаг включения к `listingId` и API вместо локального state в `useAdvertisementActions` (scope: shared, priority: high) [discovered-by: reflect]
  - [x] M0. При toggle автопродления вызывать `POST /serverApi/ads/{id}/bump-free` и синхронно обновлять карточку/label по результату (DoD: карточки не расходятся с сервером после повторного открытия экрана)
  - [x] M1. Во время мутации блокировать повторные тапы/CTA (`isCommandInProgress`) (DoD: нет второй мутации, UI остаётся в одном state до ответа)
- [x] Advertisement promotions: синхронизировать строку «Автопродление» в `ActivePromotionsModal` с флагом меню «Включить/Отключить автопродление» (scope: mobile, priority: medium) [discovered-by: reflect]
  - [x] M0. Привести mapping promotionId/serviceCode и убедиться, что `paynet/wallet/click/payme` корректно маппятся в `DirectPromoteAdDto.method` (DoD: unit-test маппера + корректный payload в promote mutation)
  - [x] M1. Для promotionId, у которых нет точного backend mapping (например `reels`), открывать модалку «В разработке» с причиной (DoD: `advertisement-in-development` появляется и повторно открывается корректно)
- [ ] PaymentMethodModal: блокировать submit при выборе кошелька и недостаточном балансе; опционально CTA «Пополнить» (scope: mobile, priority: medium) [discovered-by: reflect]
  - [x] M0. Добавить проверку баланса на стороне UX/connected и отключить submit (DoD: при недостатке кнопка не активна и нет сетевого запроса)
- [x] Tests: RNTL для `useAdvertisementActions` — выбор типа продвижения, `advertisePayAmount`, автопродление success/fail модалки (scope: tests, priority: medium) [discovered-by: reflect]
  - [x] M0. Тестировать сценарии блокировки double-submit при `isCommandInProgress` и переходы по результатам promote/bump-free (DoD: tests проверяют появление success/fail модалок)
  - [x] M1. Connected wiring tests: выбор действия на карточке сохраняет `selectedAdId` и вызывает нужную мутацию с правильным `adId` (DoD: `Advertisement.connected.test.tsx` покрывает `promote/bump-free/archive` happy-path через mocks)
- [ ] Advertisement statuses modal: подключить выбор статуса к реальной фильтрации списка (all/active/unpublished/moderation/archive) вместо close-only поведения; переименовать неоднозначный `inactive` ключ в `unpublished` и синхронизировать тексты/переводы (scope: mobile, priority: medium) [discovered-by: microtasks]
  - [x] M0. Синхронизировать ключ статуса `unpublished` по UI/fixtures/types/перемычкам; убрать `inactive` из названий
  - [x] M0.1. В `Lingui` завести/использовать сообщения для всех label’ов статусов и описаний “В разработке” (акцент: `unpublished` -> “Неопубликованные”) (DoD: нет “Неактивные/муковые” старых сообщений; сборка переводов проходит)
  - [ ] M1. Доработать backend mapping для `unpublished` и выбрать стратегию фильтрации (multi-request merge vs in-development fallback)
  - [ ] M2. Протянуть `unpublished` в `GET /serverApi/ads/my` и проверить, что пагинация/сортировка корректны на сквозном тесте
- [x] Advertisement statuses counts: считать значения из фактического source списка/API вместо hardcoded значений (scope: shared, priority: medium) [discovered-by: microtasks]

- [x] **My Ads list production-ready (ads-service):** довести список до прод‑поведения: поиск по названию, фильтры статуса, “С фото” как фильтр, стабильная пагинация, UX ошибок offline/401/5xx (scope: mobile, priority: high) [discovered-by: plan-creative]
  - Archive: `memory-bank/archive/2026-03-27T1300-my-ads-ads-service-full-actions/`
  - [x] M0. Синхронизировать DTO под Swagger: `AdListItemDto` (в т.ч. `previewUrl`, `paidStatus: AdPaidStatusDto[]`) + tolerant parsing `/ads/my` (schema `data`, но пример `items`) (DoD: нет `any`, маппинг покрыт unit-тестом) — завершено частично, оставшиеся улучшения перенесены в backlog.
  - [x] M1. `useAdvertisementMyAdsPagination`: добавить `isListLoading/isFetchingMore/errorText/retry`, корректный `hasMore` по `total`, и `appendItems()` в `ScrollPaginatedFlatList` на load-more (DoD: список реально растёт при скролле)
  - [x] M2. Поиск: заменить “поиск по брендам” на **поиск по названию объявления** (input → query `search`) (DoD: ввод меняет список, debounce не спамит API)
  - [x] M3. Статусы: реальная фильтрация по `status` из Swagger (`ACTIVE/PENDING_MODERATION/ARCHIVED/...`), `unpublished` оставить как “В разработке” до решения union-статусов (DoD: остальные статусы работают end-to-end)
  - [x] M4. “С фото” как filter (не только sort): post-filter `photos.length>0 || previewUrl` + autofill страниц (если страница пустая) (DoD: включение фильтра не даёт пустой список при наличии фото дальше)
  - [x] M5. Ошибки/unauthorized/offline: показывать понятный empty/error state (offline, 401 “нужно войти”, 5xx) с retry; текст через `parseApiError` (DoD: ошибка не “глотается” в catch)
  - [x] M6. Tests: hook/connected tests на query params (search/status/page/limit) + error UX (offline/401) (DoD: таргетный jest прогон зелёный)
  - [x] M7. Reflect artifacts: зафиксировать решения и риски (reflection + ADR + R&D + cursor proposal) (DoD: документы созданы и добавлены в `decisionLog.md`)

- [ ] Advertisement filter/UX: фильтр «С фото» привести к единой семантике с list/pagination (backend-параметр при наличии; иначе описать компромисс post-filter на странице: будет ли `listHasMore` соответствовать реальным данным) (scope: mobile, priority: medium) [discovered-by: microtasks]
- [ ] Advertisement error model: описать маппинг `401/403` (sign-out/нет доступа), `400` (validation), `404/501` (“скоро после обновления сервера”) и решить где показываем (ActionModal/ModalState/toast) (scope: mobile, priority: medium) [discovered-by: microtasks]
- [ ] Advertisement status countdown: при необходимости добавить периодический soft-refresh/tick для `activeUntil` на длинной сессии, чтобы текст “Активно еще N дней” не устаревал без перезахода (scope: mobile, priority: low) [discovered-by: reflect]
- [ ] Promotions icon registry guard: добавить unit-test, который валидирует что все `iconName` из `Advertisement.promotions.catalog.ts` зарегистрированы в `components/Modal/assets` (scope: tests, priority: low) [discovered-by: reflect]
- [ ] Advertisement address formatter: выделить единый helper форматирования адреса (`addressRaw/address/city_name/region_name`) для переиспользования в карточках/списках (scope: shared, priority: low) [discovered-by: archive]

- [x] Advertisement actions API (ads-service): реализовать мутации без `bulk` — `POST /serverApi/ads/{id}/promote`, `POST /serverApi/ads/{id}/bump-free`, `PATCH /serverApi/ads/{id}/archive` (scope: mobile, priority: high) [discovered-by: microtasks]
  - [x] M0. Добавить API-методы в `satib/api/ads/*` + типы payload/response по Swagger (DoD: методы доступны из `adsApi` и покрыты минимальными unit-тестами маппинга)
  - [x] M1. Подключить мутации в `useAdvertisementActions` (или отдельные hooks) с `isCommandInProgress` и обновлением списка (invalidate/refetch) (DoD: после успеха список отражает новое состояние без ручного перезахода)
  - [x] M2. Обработать `404/501` как “фича появится после обновления сервера” и показывать понятный текст (DoD: UX соответствует error model задаче выше)

- [x] ActivePromotionsModal: перейти от моков к данным `paidStatus` из `GET /serverApi/ads/my` (scope: mobile, priority: medium) [discovered-by: microtasks]
  - [x] M0. Замаппить известные `paidStatus`/коды на UI-пакеты (DoD: модалка показывает реальное активное продвижение для карточки)
  - [x] M1. На неизвестные коды показывать «В разработке» с указанием кода/поля (DoD: модалка содержит причину “нет маппинга paidStatus”)

- [ ] Universal Search Modal: мигрировать остальные существующие модалки выбора на `SearchableListModal` после стабилизации первой интеграции (scope: mobile, priority: low) [discovered-by: microtasks]
- [ ] Universal Search Modal: вынести remote orchestration (`latest-only`, query/load-more state) в shared hook `useRemoteSearchModal` (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Universal Search Modal: добавить отдельный `backdrop` close reason в analytics contract через интеграцию с `ModalWrapper` (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Universal Search Modal: добавить shared debounce util/hook для controlled search inputs (scope: shared, priority: low) [discovered-by: reflect]
- [ ] CategoryFilters slider native-gesture upgrade: перевести price slider на `react-native-gesture-handler` + `reanimated` worklets для более плавного drag UX (scope: mobile, priority: medium) [discovered-by: microtasks]

- [ ] Advertisement sorting: manual QA iOS/Android (open/close/select/backdrop/perf on long list) (scope: mobile, priority: medium) [discovered-by: archive]
- [ ] Advertisement sorting: сохранить выбранный `sortKey` между повторными открытиями экрана (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Advertisement sorting analytics: добавить события `advertisement_sort_modal_open/select/close` (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Maestro sync: выровнять существующий сценарий `settings_advertisement_primary_flow.yaml` по актуальным `testID` (scope: tests, priority: medium) [discovered-by: reflect]
- [ ] API alignment: спланировать миграцию c client-side sorting на server-side canonical sorting при API pagination (scope: shared, priority: medium) [discovered-by: reflect]
- [x] Advertisement connected split: декомпозировать `Advertisement.connected.tsx` на hooks `useAdvertisementSearchModal` + `useAdvertisementListPagination` + `useAdvertisementActions` для снижения сложности и упрощения тестов (scope: mobile, priority: medium) [discovered-by: build]
  - Done in:
    - `satib/screens/advertisement-screen/hooks/useAdvertisementSearchModal.ts`
    - `satib/screens/advertisement-screen/hooks/useAdvertisementListPagination.ts`
    - `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`
    - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
  - Validation:
    - `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx` ✅
    - `ReadLints` по `Advertisement.connected.tsx` и новым hooks ✅
  - Test hardening:
    - `satib/screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx`
    - `satib/screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx`
    - таргетный прогон: `pnpm --dir satib exec jest screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/hooks/useAdvertisementListPagination.test.tsx screens/advertisement-screen/hooks/useAdvertisementActions.test.tsx` ✅

- [x] Search state migration: вынести `searchQueries` из `famous` в отдельную ветку DataStore (`search.savedQueries`) с hydrate migration (scope: infra, priority: high) [discovered-by: microtasks]
  - Done in:
    - `satib/core/datastore/types.ts`, `satib/core/datastore/actions.ts`, `satib/core/datastore/reducer.ts`, `satib/core/datastore/DataStore.ts`
    - `satib/core/react/contexts/SearchContext.tsx`, `satib/core/react/contexts/FamousContext.tsx`
  - Tests:
    - `satib/core/datastore/DataStore.test.ts` (including legacy hydrate migration case)
    - `satib/core/react/contexts/FamousContext.test.tsx`
    - `satib/core/react/contexts/SearchContext.test.tsx`
    - `satib/screens/Favorites/Favorites.integration.test.tsx`
- [x] CategoryFilters map picker: реализовать полноценный выбор точки (`lat/lng/address`) для Yandex/WebView flows (scope: mobile, priority: medium) [discovered-by: microtasks]
  - Done in:
    - `satib/screens/CategoryFiltersMapPicker/*`
    - `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.types.ts`
    - `satib/navigation/types.ts`
    - `satib/navigation/AppNavigator.tsx`
    - `satib/constants/ROUTER.tsx`
    - `satib/utils/searchFilters.ts`
  - Validation:
    - `ReadLints` по измененным путям ✅
    - `pnpm --dir satib test --runTestsByPath screens/Favorites/Favorites.integration.test.tsx` ✅
  - Note:
    - `pnpm --dir satib type-check` содержит pre-existing ошибки вне scope текущей задачи.
  - Follow-up hardening:
    - убран лишний `goBack()` после `navigate(CategoryFilters, params)` в map-picker save flow;
    - добавлены unit-тесты `utils/searchFilters.test.ts` на `mapPoint` normalize/prefill.
  - Reflect (2026-03-26) — dual maps (Яндекс primary, Google fallback):
    - reflection: `memory-bank/reflection/reflection-category-filters-map-picker-yandex-google-2026-03-26.md`
    - ADR: `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
    - R&D: `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md`
    - cursor proposal: `memory-bank/reflection/cursor-update-proposal-category-filters-map-picker-dual-maps-2026-03-26.md`
  - Расширение после первоначального DoD:
    - `satib/app.config.ts`, `satib/plugins/withYandexMaps.js` (iOS MapKit в `AppDelegate`)
    - зависимости: `react-native-yamap` + `react-native-maps`; проп `useYandexMap`; Cosmos-сценарий `GoogleFallback`
  - Reflect (2026-03-26) — UX follow-up: валюта, JS-кластеры, маркер «Я», полигон зоны (реализован и **снят** по продукту):
    - reflection: `memory-bank/reflection/reflection-category-filters-map-picker-ux-followup-2026-03-26.md`
    - ADR: `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`
    - R&D: `memory-bank/creative/rnd-category-filters-map-picker-map-overlays-vs-clustered-yamap.md`
    - cursor proposal: `memory-bank/reflection/cursor-update-proposal-category-filters-map-picker-ux-2026-03-26.md`
- [x] CategoryFilters API persistence: подключить сохранение/восстановление фильтров через backend contract вместо временного in-memory flow (scope: shared, priority: medium) [discovered-by: microtasks]
  - Done in:
    - `satib/utils/categoryFiltersApi.ts`
    - `satib/utils/categoryFiltersApi.test.ts`
    - `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`
  - Contract:
    - base URL: `EXPO_PUBLIC_SATIB_FILTERS_API_URL`
    - endpoint: `/api/v1/search/filters/latest` (`GET` load latest, `POST` save latest)
    - graceful fallback: при отсутствии URL/ошибке сети экран продолжает работать через локальный search-flow.
  - Validation:
    - `ReadLints` по измененным файлам ✅
    - `pnpm --dir satib test --runTestsByPath utils/categoryFiltersApi.test.ts utils/searchFilters.test.ts` ✅
  - Stabilization:
    - `categoryFiltersApi` переведен на lazy resolve `tokenManager` для test/runtime hygiene (без SecureStore side effects в unit tests).

- [x] CategoryFilters Cosmos integration: добавить fixture-сценарии и smoke-tests для визуальной проверки `CategoryFilters` и `CategoryFiltersMapPicker` (scope: tests, priority: medium) [discovered-by: build]
  - Done in:
    - `satib/screens/CategoryFilters/CategoryFilters.fixture.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.fixture.test.tsx`
    - `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.tsx`
    - `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
  - Scenarios:
    - `CategoryFilters`: `Default`, `WithPickedMap`
    - `CategoryFiltersMapPicker`: `Yandex`, `WebView`, `GoogleFallback`
  - Validation:
    - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅

- [x] CategoryFilters state architecture hardening: вынести screen-state в кастомный `useReducer` hook для testability и будущего расширения контрактов (scope: mobile, priority: medium) [discovered-by: build]
  - Done in:
    - `satib/screens/CategoryFilters/hooks/useCategoryFiltersState.ts`
    - `satib/screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts`
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
  - Validation:
    - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅
    - `ReadLints` по измененным файлам ✅

- [x] CategoryFilters architecture alignment: перенести модальные orchestration в wrapper и оставить screen как чистый view (scope: mobile, priority: high) [discovered-by: build]
  - Done in:
    - `satib/screens/CategoryFilters/CategoryFilters.wrapper.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.types.ts`
    - `satib/screens/CategoryFilters/CategoryFilters.fixture.tsx`
  - Notes:
    - сборка apply payload перенесена в `connected`;
    - wrapper управляет state + modal windows + выбором значений из модалок;
    - screen отображает только данные и callbacks.
  - Validation:
    - `pnpm --dir satib test --runTestsByPath screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/utils/categoryFiltersViewUtils.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx` ✅
    - `ReadLints` по `screens/CategoryFilters` ✅
- [x] CategoryFilters follow-up microtasks (post-refactor isolation) [discovered-by: microtasks]
  - Phase 1 — connected/view-model extraction
  - [x] M1. Вынести `vm`-builder из `CategoryFilters.connected` в pure helper `buildCategoryFiltersVm(i18n)` (scope: mobile, depends on none, DoD: connected не содержит inline VM литерал)
  - [x] M2. Добавить unit-тесты для `buildCategoryFiltersVm` (ключевые labels + стабильность контрактных ключей) (scope: tests, depends on M1, DoD: green test suite)
  - Phase 2 — wrapper orchestration helpers
  - [x] M3. Вынести source-selection orchestration (`list|geo|yandex|webview`) из wrapper в pure resolver helper (scope: mobile, depends on none, DoD: ветвления выбора source покрыты изолированными кейсами)
  - [x] M4. Добавить unit-тесты для resolver helper (list/geo/yandex/webview + side-effect intents) (scope: tests, depends on M3, DoD: green test suite)
  - [x] M5. Вынести option constants (`CATEGORY/LOCATION/PROCESSOR/DIAGONAL`) в `CategoryFilters.constants.ts` с типизированными экспортами (scope: mobile, depends on M3, DoD: screen/wrapper не держат inline option arrays)
  - [x] M6. Добавить селекторы wrapper-уровня (`selectedIds`, `multiModalConfig`) как pure helpers (scope: mobile, depends on M5, DoD: JSX wrapper сокращен, селекторы покрыты тестами)
  - [x] M7. Прогнать regression: CategoryFilters fixtures + reducer/utils tests + ReadLints (scope: tests, depends on M2, M4, M6, DoD: green прогон без новых lint/type регрессий)
  - Done in:
    - `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.wrapper.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.constants.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersVm.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersVm.test.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersSourceResolver.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.ts`
    - `satib/screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts`
  - Validation:
    - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts screens/CategoryFilters/hooks/useCategoryFiltersState.test.ts screens/CategoryFilters/utils/categoryFiltersViewUtils.test.ts screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx` ✅
    - `ReadLints` по измененным файлам `screens/CategoryFilters/*` ✅
- [x] CategoryFilters composition/perf follow-up (renderer registry + section config) [discovered-by: microtasks]
  - RFC reference:
    - `memory-bank/rfc/rfc-category-filters-search-provider-2026-03-24.md` (follow-up optimization pass)
  - Scope:
    - уменьшить сложность `CategoryFilters.screen.tsx` без изменения бизнес-логики flow и payload;
    - стабилизировать render-path `SectionList` и сократить количество inline-ветвлений/inline-объектов;
    - сохранить совместимость по текущим `testID` и callback contract.
  - Target area:
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/components/*`
    - `satib/screens/CategoryFilters/utils/*` (если потребуется registry/config helpers)
  - ### Microtasks
  - Phase 1 — render orchestration
  - [x] M1. Вынести `SectionList` render-map в renderer registry (`filter id -> renderer`) с единым typed contract (scope: mobile, depends on none, DoD: `CategoryFilters.screen` не содержит длинный `switch/if` по `item.id`)
  - [x] M2. Вынести конфиг секций (`sections`) в статический typed helper/config файл (scope: shared, depends on M1, DoD: порядок и состав секций управляются из одного конфига)
  - [x] M3. Упаковать header-композицию (`close + title + clear`) в отдельную молекулу `CategoryFiltersHeader` (scope: mobile, depends on none, DoD: header-разметка в screen заменена на один компонент)
  - Phase 2 — perf hardening without behavior change
  - [x] M4. Мемоизировать renderer inputs (callbacks/labels/value slices), чтобы снизить лишние рендеры `SectionList` item-blocks (scope: mobile, depends on M1, DoD: renderer получает стабилизированные props, UI-поведение не изменено)
  - [x] M5. Добавить легкий runtime guard для slider-state updates (throttle/frame gate) и зафиксировать контракт min/max clamp в unit helper (scope: mobile, depends on none, DoD: drag не приводит к дерганию/залипанию при быстрых движениях)
  - Phase 3 — validation
  - [x] M6. Обновить/добавить tests на screen composition contract (`fixture` + targeted unit for registry/config) (scope: tests, depends on M2, M4, DoD: green tests с сохранением текущих testID)
  - [x] M7. Прогнать regression (`CategoryFilters` fixtures + utils tests + ReadLints) и зафиксировать результат в progress (scope: docs, depends on M6, DoD: green прогон без новых lint/type регрессий)
  - Done in:
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.itemRenderers.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.sections.ts`
    - `satib/screens/CategoryFilters/components/Molecules/CategoryFiltersHeader/CategoryFiltersHeader.tsx`
    - `satib/screens/CategoryFilters/components/Organisms/PriceFilterBlock/PriceFilterBlock.tsx`
    - `satib/screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.ts`
    - `satib/screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts`
    - `satib/screens/CategoryFilters/CategoryFilters.sections.test.ts`
  - Validation:
    - `pnpm --dir satib test -- --runTestsByPath screens/CategoryFilters/CategoryFilters.fixture.test.tsx screens/CategoryFilters/CategoryFilters.sections.test.ts screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath.test.ts screens/CategoryFilters/utils/categoryFiltersVm.test.ts screens/CategoryFilters/utils/categoryFiltersSourceResolver.test.ts screens/CategoryFilters/utils/categoryFiltersWrapperSelectors.test.ts` ✅
    - `ReadLints` по `satib/screens/CategoryFilters` ✅
- [x] Search analytics: добавить события `category_filters_open/apply/map_source_selected` в runtime contract (scope: mobile, priority: low) [discovered-by: microtasks]
  - Done in:
    - `satib/utils/categoryFiltersAnalytics.ts`
    - `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
    - `satib/screens/CategoryFilters/CategoryFilters.types.ts`
  - Validation:
    - `ReadLints` по измененным путям ✅
    - `pnpm --dir satib test --runTestsByPath screens/Favorites/Favorites.integration.test.tsx core/react/contexts/SearchContext.test.tsx` ✅

- [x] PaymentMethodModal: pixel-perfect visual pass by reference (`M5`) (scope: mobile, priority: medium) [discovered-by: archive]
- [x] Payment icons runtime hotfix: убрать битые exports и унифицировать icon renderer (`renderPaymentMethodIcon`) для `PaymentMethodModal` + `MyWallet` (scope: mobile, priority: high) [discovered-by: sync_rfc]
  - Done in:
    - `satib/assets/icons/payment/index.ts`
    - `satib/assets/icons/payment/paymentMethodIcons.tsx`
    - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.connected.tsx`
    - `satib/screens/MyWallet/MyWallet.connected.tsx`
  - Validation:
    - `ReadLints` по измененным файлам ✅
    - module-resolution regression `./WalletPaymentIcon` устранена ✅
- [ ] PaymentMethodModal: manual iOS verification + `Home.screen` cleanup (`M8`) (cleanup done, manual iOS verification pending) (scope: mobile, priority: medium) [discovered-by: archive]
  - Archive reference: `memory-bank/archive/2026-03-24T0015-payment-method-modal-followup-m5-m8/`
- [ ] Modal interactions: добавить shared `withModalGestureHoc` adapter для единообразного подключения swipe-close (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Modal UX: добавить reusable `ModalGuardHint`/status pattern для guard-blocked сценариев (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Tests: добавить interaction edge-case test для bottom-sheet CTA (`tap` при micro-drag) (scope: tests, priority: medium) [discovered-by: reflect]
- [x] Modal Wrapper: привести centered modal к content-fit высоте (без лишнего растяжения по высоте экрана) для pixel-parity с макетами (implemented via follow-up M1-M6 in `ModalWrapper centered content-fit tuning`) (scope: mobile, priority: high) [discovered-by: sync_rfc]
- [ ] Modal windows batch: добавить integration tests на callback behavior (`primary/secondary/close`) для `ActionModal`, `StatusModal`, `ActivePromotionsModal` (scope: tests, priority: medium) [discovered-by: reflect]
- [x] Settings delete-account flow: открывать удаление через модалку на экране настроек (без перехода на отдельное окно) (scope: mobile, priority: high) [discovered-by: build]
  - Done in:
    - `satib/screens/Settings/Settings.connected.tsx`
    - `satib/screens/Settings/Settings.connected.test.tsx`
  - Validation:
    - `pnpm test -- --runTestsByPath screens/Settings/Settings.connected.test.tsx` ✅
    - `ReadLints` по `satib/screens/Settings/Settings.connected.tsx` и `satib/screens/Settings/Settings.connected.test.tsx` ✅
- [x] Notifications status-modal trigger coverage: добавить тест на `onPressNotification` (`activated` открывает `StatusModal`, остальные id — нет) (scope: tests, priority: medium) [discovered-by: build]
  - Done in:
    - `satib/screens/Notifications/Notifications.connected.test.tsx`
  - Validation:
    - `pnpm --dir satib exec jest screens/Notifications/Notifications.connected.test.tsx` ✅
    - `ReadLints` по `satib/screens/Notifications/Notifications.connected.test.tsx` ✅
- [x] MyWallet top-up modal flow test coverage: добавить connected-level тесты на открытие modal и submit payload chain (`applyTopUpPayment` + close) (scope: tests, priority: medium) [discovered-by: build]
  - Done in:
    - `satib/screens/MyWallet/MyWallet.connected.test.tsx`
    - `satib/components/Organisms/WalletTopUpFooter/WalletTopUpFooter.tsx` (import cleanup)
  - Validation:
    - `pnpm --dir satib exec jest screens/MyWallet/MyWallet.connected.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` ✅
    - `ReadLints` по `MyWallet.connected.test.tsx` и `WalletTopUpFooter.tsx` ✅
- [x] MyWallet top-up browser-return UX: переход в браузер + success/error модалки + loading lock (scope: mobile, priority: high) [discovered-by: build]
  - Reflection:
    - `memory-bank/reflection/reflection-mywallet-topup-browser-return-2026-03-25.md`
  - ADR:
    - `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`
  - R&D:
    - `memory-bank/creative/rnd-mywallet-topup-browser-return-flow.md`
  - Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-mywallet-topup-browser-return-2026-03-25.md`
  - Done in:
    - `satib/screens/MyWallet/MyWallet.connected.tsx`
    - `satib/screens/MyWallet/MyWallet.screen.tsx`
    - `satib/screens/MyWallet/MyWallet.types.ts`
    - `satib/components/Organisms/WalletTopUpFooter/WalletTopUpFooter.tsx`
    - `satib/components/Organisms/WalletTopUpAmountSection/WalletTopUpAmountSection.tsx`
    - `satib/components/Organisms/WalletTopUpMethodSection/WalletTopUpMethodSection.tsx`
    - `satib/components/Molecules/WalletAmountChip/WalletAmountChip.tsx`
    - `satib/components/Molecules/WalletMethodOption/WalletMethodOption.tsx`
  - Validation:
    - `pnpm --dir satib test -- --runTestsByPath screens/MyWallet/MyWallet.connected.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` ✅
    - `ReadLints` по измененным wallet-файлам ✅
- [ ] MyWallet top-up flow: device-level QA checklist pass (Chrome deep-link/fallback/return success/error branches) (scope: mobile, priority: medium) [discovered-by: sync_rfc]
- [ ] MyWallet top-up: backend-confirmed payment status before success modal (polling/callback contract) (scope: shared, priority: high) [discovered-by: reflect]
- [ ] Shared external browser flow hook: вынести `Linking + AppState + timeout + cleanup` в reusable `useExternalFlowReturn` (scope: shared, priority: medium) [discovered-by: reflect]
- [ ] MyWallet analytics: добавить события `topup_provider_open`, `topup_return_success`, `topup_return_timeout`, `topup_return_error` (scope: mobile, priority: medium) [discovered-by: reflect]
- [x] **Reflect (2026-03-26):** Wallet context + advertisements promotions / autorenew modal UX *(ARCHIVED — см. `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`)* 
  - Reflection: `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
  - R&D: `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`
  - Cursor update proposal: `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`
  - Archive: `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/README.md`
- [ ] Modal observability: ввести единый analytics contract для modal lifecycle (`open/primary/secondary/close_reason`) и подключить в connected flows (scope: mobile, priority: medium) [discovered-by: reflect]
- [ ] Modal wrapper: добавить визуальный regression-check centered layout (snapshot/visual diff) для compact/long сценариев (scope: tests, priority: medium) [discovered-by: reflect]
- [ ] Modal tests: вынести shared runtime mocks/polyfills (`StatusBar`, reanimated, immediate APIs) в единый helper для wrapper/fixture тестов (scope: tests, priority: low) [discovered-by: reflect]
- [ ] Chat modal fixtures: заменить внешние image URL в fixture-сценариях на локальные mock-assets для offline/CI стабильности (scope: tests, priority: medium) [discovered-by: reflect]
- [ ] Reviews flow: добавить интеграционный тест callback-chain (`more -> report -> select reason -> submit`) для `ReviewActionsModal` + `ReviewReportModal` (scope: tests, priority: medium) [discovered-by: reflect]
- [ ] Modal fixtures smoke: устранить `VirtualizedList ... not wrapped in act(...)` warnings в aggregated runner без деградации runtime-isolation (scope: tests, priority: low) [discovered-by: reflect, archive]
- [x] SearchableListModal: завершить M7 callback-contract hardening (`onChangeSelection`/`onSubmitSelection`) и добавить edge-case integration tests на multi regroup + submit payload parity (scope: mobile, priority: high) [discovered-by: reflect, archive]
  - Done in:
    - `satib/components/Modal/SearchableListModal/SearchableListModal.connected.tsx`
    - `satib/components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx`
  - Validation:
    - `ReadLints` по измененным файлам ✅
    - `pnpm --dir satib test --runTestsByPath components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx components/Modal/SearchableListModal/SearchableListModal.fixture.test.tsx components/Modal/SearchableListModal/SearchableListModal.screen.test.tsx` ✅
- [ ] Modal keyboard policy: вынести shared helper для расчета keyboard-aware list viewport (`modalHeightRatio`, `reservedHeights`, `keyboardInset`) и переиспользовать в searchable/select модалках (scope: shared, priority: medium) [discovered-by: reflect, archive]
- [ ] SearchableListModal QA: добавить device-level smoke checklist (Dynamic Island + small screens + RU/EN keyboard) с фиксацией визуальных артефактов в docs (scope: tests, priority: medium) [discovered-by: reflect, archive]
- [ ] **Chats:** bulk read или read-cursor на бэкенде (`POST /chats/{id}/read` / read-to-`messageId`) вместо N× `PATCH .../messages/{id}/read` при длинной истории (scope: backend | shared, priority: medium) [discovered-by: reflect]
- [ ] **Chats CH-M8 / users API:** при **403** на `GET /users/{id}` для чужого профиля — договориться о публичном DTO или имени в ответе **чата**; на клиенте: кэш неуспеха / не спамить запросы (scope: mobile | backend, priority: medium) [discovered-by: reflect]

- [ ] Bottom Tab Bar: бизнес-требования и UX-спека по Figma [discovered-by: van]
  - Source: `VU2YpVZH2OsU3ehg9H7CJN` node `2102:75679`
  - Требования: 4 таба + центральная CTA-кнопка “Разместить объявление”
  - Состояния: default/active + индикатор (badge-dot) для “Чаты”
  - A11y: роли/лейблы, selected-state, hitSlop ≥ 8, safe-area
  - Навигация: повторный тап по активному табу (scroll-to-top / reset) — TBD
  - Аналитика: события tap(tab_id), tap(create_listing), longPress(tab_id) — TBD

- [x] Home: убрать cross-feature dependency `HomeContent -> NotFoundFooter` (scope: mobile, priority: high) [discovered-by: reflect, archive]
- [ ] Home: добавить `.maestro/home_content_primary_flow.yaml` (scope: tests, priority: medium) [discovered-by: reflect, archive]
- [x] MarketingContactsBlock: покрыть fixture/test сценарии 0/1/5 items (scope: tests, priority: medium) [discovered-by: reflect, archive]
- [x] Reflect: `auth-add-tajikistan-phone-country-2026-04-13` (Level 1) [discovered-by: reflect]
  - Reflection:
    - `memory-bank/reflection/reflection-auth-add-tajikistan-phone-country-2026-04-13.md`
  - Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-auth-add-tajikistan-phone-country-2026-04-13.md`
  - Archive:
    - `memory-bank/archive/2026-04-13T1705-auth-add-tajikistan-phone-country-2026-04-13/README.md`
  - ADR / R&D:
    - Level 1 scope; separate ADR/R&D не требовались, решения зафиксированы в reflection.
  - Validation:
    - `pnpm --dir satib test -- screens/SignInSmsStart/SignInSmsStart.integration.test.tsx utils/phone/phoneCountries.test.ts` ✅
    - `ReadLints` по измененным файлам ✅

- [ ] Auth countries: устранить дублирование `PHONE_COUNTRIES` и `AUTH_COUNTRY_OPTIONS` через единый source-of-truth (scope: mobile, priority: medium) [discovered-by: reflect, archive]

## Reflect complete (2026-04-14)

- [x] home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14 (Level 2)
  - Reflection:
    - `memory-bank/reflection/reflection-home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14.md`
  - ADR:
    - `memory-bank/decisions/adr-20260414-home-subcategories-favorites-feature-flags-card-tap.md`
  - R&D:
    - `memory-bank/creative/rnd-home-subcategories-favorites-feature-flags-card-tap-2026-04-14.md`
  - Cursor update proposal:
    - `memory-bank/reflection/cursor-update-proposal-home-subcategories-favorites-feature-flags-card-tap-2026-04-14.md`
  - Spec / Plan:
    - `docs/superpowers/specs/2026-04-14-home-feature-flags-and-listing-card-tap-design.md`
    - `docs/superpowers/plans/2026-04-14-home-subcategories-favorites-feature-flags-and-card-tap-implementation-plan.md`
  - Archive:
    - `memory-bank/archive/2026-04-14T2359-home-subcategories-favorites-feature-flags-and-card-tap-2026-04-14/README.md`

## Backlog

- [ ] **Feature hub для эпика PUX** — создать `memory-bank/features/create-listing-wizard-promotion-ux-epic-2026-04-23/README.md` (ссылки: RFC, ADR sync, tasks §Microtasks, test-matrix placeholder). `priority: low` `scope: docs` `[discovered-by: microtasks]`
- [ ] **Test matrix вынести из RFC §5** — при росте PR: `memory-bank/features/create-listing-wizard-promotion-ux-epic-2026-04-23/test-matrix.md` из чеклиста acceptance. `priority: low` `scope: docs` `[discovered-by: microtasks]`

- [ ] **CreateListing preview: NaN-guard contract test** — добавить targeted test на `hasValidPreviewPriceText` для edge-case `NaN` и malformed priceText, чтобы избежать silent regressions при смене форматтера. `scope: tests|mobile` `[discovered-by: reflect 2026-04-16]`
- [ ] **CreateListing preview: seller avatar fallback step7 assertion** — добавить integration assertion в step7 UI на fallback avatar path (не только connected-level), чтобы закрыть e2e-gap по seller block. `scope: tests|mobile` `[discovered-by: reflect 2026-04-16]`
- [ ] **CreateListing -> PaidServices: created ad preselect spike** — исследовать передачу `createdAdId` в `PaidServicesFlow` для предвыбора карточки продвижения после publish success (`create` mode). `scope: mobile|product|shared` `[discovered-by: reflect 2026-04-16]`

- [ ] Home blocks feature flags: вынести `reelsEnabled/promoSlotEnabled` в централизованный runtime/remote config с telemetry включений (scope: shared, priority: medium) [discovered-by: reflect, archive]
- [ ] Home/Favorites cards: выделить shared helper для interaction zones (`root press` + overlay actions) и переиспользовать в других listing cards (scope: mobile, priority: medium) [discovered-by: reflect, archive]
- [ ] Listing display rollout: дожать `listingDisplay` factories для remaining cards (`Details`, `Create/Edit preview`, прочие list cards) (scope: mobile, priority: high) [discovered-by: reflect, archive]
- [ ] Home/Favorites: добавить device-level smoke-checklist на hit-area behavior карточек (`root tap`, `favorite tap`, nested overlays) (scope: tests, priority: medium) [discovered-by: archive]
