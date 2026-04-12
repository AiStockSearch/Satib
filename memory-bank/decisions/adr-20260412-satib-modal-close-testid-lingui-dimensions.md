# ADR — Satib: `ModalAppHeader.closeButtonTestID`, Lingui для секций `SearchableListModal`, resize списка

## Status

Accepted (2026-04-12)

## Context

1. **`ModalAppHeader`** формировал **`testID`** только как **`${testIDPrefix}-close-button`**. Потребители передавали уже полный **`closeButtonTestID`** (например **`sorting-modal-close-button`**), а экран выводил «префикс» через **`replace('-button', '')`**, что давало **`sorting-modal-close`** и итоговый id **`sorting-modal-close-close-button`** — ломало Maestro/RNTL и расходилось с контрактом **`closeButtonTestID`**.

2. В **`SearchableListModal.screen`** оставались **хардкод-русские** заголовки секций multi-select — нарушение границы Lingui (должно быть в Connected).

3. **`Dimensions.get('window').height`** без подписки на **`change`** давал неверную **`maxHeight`** списка после поворота.

## Decision

1. Расширить **`ModalHeaderProps`** опциональным **`closeButtonTestID?: string`**. В **`ModalAppHeader`**: **`testID = closeButtonTestID ?? (testIDPrefix ? \`${testIDPrefix}-close-button\` : undefined)`** — обратная совместимость с **`testIDPrefix='header'`** и т.п.

2. В **`SearchableListModal`**: строки **`multiSelectedSectionTitle`** / **`multiUnselectedSectionTitle`** обязательны на **`ScreenProps`**, значения — **`i18n._(t\`…\`)`** в **`SearchableListModalConnected`**.

3. Подписка на **`Dimensions.addEventListener('change', …)`** с хранением **`windowHeight`** для расчёта **`listMaxHeight`**.

## Alternatives considered

| Option | Почему не выбрано |
|--------|------------------|
| Только нормализовать строку префикса (**endsWith(`-close-button`)**) | Не покрывает id без суффикса **`-close-button`** (**`language-modal-close`**) |
| Перенести секции в **`t` внутри screen** | Нарушает playbook: Lingui в Connected |

## Consequences

**Плюсы:** стабильные **`testID`**, единый источник правды для закрытия, корректный resize, i18n на границе слоя.

**Минусы:** ещё один опциональный проп в публичном API молекулы — документировать в шаблонах модалок.

## Relations

- **Связано:** **`adr-20260412-satib-sort-ui-unified-feature-layer.md`** (канон **`SortingModal` → `SearchableListModal`**); **`adr-20260324-universal-search-modal-architecture.md`** (контекст универсального списка).
- **Код:** `satib/components/Molecules/Modal/ModalAppHeader.tsx`, `satib/components/Molecules/Modal/types.ts`, `satib/components/Modal/SearchableListModal/*`, `satib/wrapper/Modal/wrapper.modal.tsx`, `satib/wrapper/AppHeader/AppHeader.tsx`.

## References

- Reflection: `memory-bank/reflection/reflection-satib-modal-ui-review-hardening-2026-04-12.md`
