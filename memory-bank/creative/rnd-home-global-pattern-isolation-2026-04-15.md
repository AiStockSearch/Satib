# R&D: Home global pattern isolation

**Date:** 2026-04-15  
**Task:** home-global-pattern-isolation-2026-04-15  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Какие паттерны из `satib/screens/Home` стоит изолировать в глобальные reusable-модули, чтобы ускорить delivery на других экранах без нарушения текущих ADR по Home?

## Constraints (non-negotiable)
- Stack: Go backend (gRPC/HTTP, DB, infra) + React Native/Expo + TypeScript; navigation via React Navigation.
- Home остаётся в Triple Split (`Home.connected.tsx` + `Home.screen.tsx` + hooks/domain/data split), без возврата к монолитному screen-layer.
- Не ломаем уже принятые решения по Home: block config tuple, critical-first loading/SWR, boundary hooks.
- Новые общие абстракции не должны вводить deep-import между feature internals.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260331-blocks-registry-simplification.md`
  - `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
  - `memory-bank/decisions/adr-20260413-home-critical-first-loading-and-swr.md`
  - `memory-bank/decisions/adr-20260404-metro-import-boundary-home-chrome.md`

## Options

### Option 1 — Keep patterns local in Home
Ничего не выносить. Оставить `createHomeBlocksRenderers`, `homePerfEvents`, `homeBlockVisibility` и feature-specific navigation boundaries внутри Home.

Implementation sketch:
- продолжать копировать паттерны вручную в другие экраны;
- ограничиться локальными тестами Home.

### Option 2 — Selective extraction of stable cross-screen patterns (recommended)
Вынести только стабильные и уже доказанные паттерны, оставив Home-specific VM и маппинг внутри feature.

Implementation sketch:
- Extract A: `screen block composition` primitives:
  - общий `BlockVisibilityPolicy<K>` helper (generic flags -> visible kinds);
  - общий `createBlockRenderers` contract around `BlocksSectionListRenderers<K>`.
- Extract B: `screen perf event contract`:
  - `createScreenPerfEventBuilder({ screen, allowedEvents })` в shared perf utils;
  - Home использует конкретную event-map, другие экраны получают тот же строгий contract.
- Extract C: `navigation as API hook contract`:
  - типовой helper/guide для callbacks-first hooks (`onNavigateToX`), без прямой навигации в domain hooks.
- Do not extract:
  - `mapAdToHomeItem`/listing display VM specifics (остаются в Home domain);
  - конкретные блоки Home (`featured`, `accordion`, `recommendations`) и их UI components.

### Option 3 — Build a full global "Screen Blocks Platform"
Сделать единый DSL/framework для всех block-based экранов (Home, RealEstateCategory, future feeds) с жестким runtime-контрактом, фабриками, telemetry и lifecycle orchestration.

Implementation sketch:
- shared platform package c registry DSL;
- migration Home + RealEstateCategory + HomeSubcategories to new engine.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Нейтрально | Нейтрально | Нейтрально |
| Go/RN compatibility | Полная | Полная | Полная |
| Performance | Локально в Home | Переиспользуемый выигрыш через shared perf contract | Потенциально высокий, но с риском regressions |
| Maintainability | Низкая (копипаст по экранам) | Высокая (извлекаем только зрелые паттерны) | Средняя (большой platform overhead) |
| Docker/CI impact | Минимальный | Небольшой (добавятся shared tests/contracts) | Существенный (миграционный хвост, больше CI surface) |
| Time to implement | Низкое | Среднее | Высокое |

## Recommendation
**Option 2** is recommended.

Rationale: в Home уже есть зрелые паттерны с подтверждёнными ADR, но не все из них универсальны. Selective extraction позволяет переиспользовать действительно стабильные части (block visibility contract, renderer wiring contract, perf event schema, navigation-as-API boundary) без переусложнения и без нарушения существующей feature autonomy. Option 1 оставляет долг и дублирование при масштабировании на другие block-driven экраны. Option 3 архитектурно интересен, но преждевременен и конфликтует с текущей прагматичной стратегией упрощения (`adr-20260331`).

## Candidate patterns to isolate globally
- **Block visibility policy contract** (`kind + flags -> visible kinds`) как generic helper в shared screen utils.
- **Renderer map contract** вокруг `BlocksSectionListRenderers<K>` и defensive missing-renderer policy.
- **Perf event builder contract** (strict event union + payload sanitizer) как reusable utility для экранов.
- **Navigation boundary hook pattern** (callbacks-first + helper navigation layer) как shared guideline/helper.

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-home-critical-first-loading-2026-04-13.md` (follow-up architecture hardening / shared patterns).
- Creates/updates ADR: рекомендуется новый ADR на scoped extraction (Option 2), если начинаем вынос в `shared/screens` или `core/screenPatterns`.
- Contradicts existing ADR: NO.

## References
- `satib/screens/Home/Home.connected.tsx`
- `satib/screens/Home/Home.screen.tsx`
- `satib/screens/Home/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx`
- `satib/screens/Home/homeBlocksConfig.ts`
- `satib/screens/Home/domain/homeBlockVisibility.ts`
- `satib/screens/Home/perf/homePerfEvents.ts`
- `satib/screens/Home/hooks/useHomeNavigationHandlers.ts`
- `satib/components/Organisms/BlocksSectionList/BlocksSectionList.tsx`
