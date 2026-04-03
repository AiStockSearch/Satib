# ADR: ListingDetailsContent — граница Lingui (copy-props vs useLingui)

**Status:** Proposed (финальное решение — microtask **D1** эпика `details-reviews-product-polish-2026-04-06`)  
**Date:** 2026-04-06  
**RFC:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md`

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

**Pending.** Выбрать **один** вариант в **D1**; затем обновить этот ADR: **Status → Accepted**, кратко зафиксировать последствия для `App.cosmos.tsx` и тестов.

## Consequences

- После Accepted: все новые строки Details следуют выбранной границе; смежные PR (Crystal E fixtures) не дублируют противоречащие подходы.
