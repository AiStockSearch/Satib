# ADR: ListingDetailsContent — граница Lingui (copy-props vs useLingui)

**Status:** Accepted  
**Date:** 2026-04-06  
**RFC:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md`  
**Closed by:** `/build` microtask **DR-M1** (2026-04-06)

## Context

`ListingDetailsContent` — shared organism, встраивается в `Details.screen`. Playbook Carelink предпочитает строки в connected-слое и готовый copy во view.

## Decision drivers

- Соответствие Triple Split vs практичность для большого числа подписей.
- React Cosmos: наличие `I18nProvider` в фикстурах при `useLingui` внутри организмов.
- Тестируемость без провайдера при варианте «все строки пропсами».

## Options

### A — Copy object (или сегменты) из `Details.connected`

- **Плюсы:** строгий playbook; view/organisms остаются «тупыми»; проще unit-тесты без Lingui.
- **Минусы:** много полей в пропсах; риск рассинхрона имён.

### B — `useLingui()` внутри организмов `ListingDetailsContent`

- **Плюсы:** меньше boilerplate; локализация рядом с разметкой секции.
- **Минусы:** i18n в слое organism; фикстуры Cosmos должны оборачивать провайдером.

## Decision

**Принят вариант A.** Все **UI chrome** строки секций `ListingDetailsContent` (заголовки блоков, CTA «Позвонить»/«Написать», плейсхолдеры пустых состояний, подписи карты и т.д.) собираются в **`Details.connected`** через Lingui (`t` / `Trans` / готовые строки), передаются вниз **одним сгруппированным пропом** (рабочее имя: `ListingDetailsUiCopy` или несколько сегментов по секциям — на усмотрение **DR-M5**, без смешения с доменными данными объявления).

**Обоснование:** уже существуют пропы `questionTitle`, `similarTitle` и др. снаружи; organism остаётся презентационным; фикстуры Cosmos продолжают подставлять **готовый русский/английский текст** без обязательного `I18nProvider` в дереве фикстуры.

## Consequences

- **DR-M2–M7:** Lingui в хуках/connected; **DR-M5:** расширить типы `ListingDetailsContent` + проброс copy; секции **не** вызывают `useLingui()` для chrome.
- **Cosmos:** отдельный `I18nProvider` для этого организма **не обязателен** (в отличие от варианта B).
- Пункт Backlog «ListingDetailsContent + Cosmos / I18nProvider при B» — **не актуален** при соблюдении A; оставить в Backlog как напоминание только если позже откатим стратегию (новый ADR).

## Rationale snapshot

- Согласование с `satib-home-screen-playbook` / Triple Split.
- Меньше скрытых зависимостей от контекста i18n в UI Kit organism.
