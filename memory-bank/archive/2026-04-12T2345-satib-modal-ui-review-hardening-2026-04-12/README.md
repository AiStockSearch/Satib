# TASK ARCHIVE: Satib — полировка модалки списка и AppHeader после code-reviewer

## METADATA

- **Task ID:** `satib-modal-ui-review-hardening-2026-04-12`
- **Dates:** 2026-04-12 (`/build` правки H/M/L → `/reflect` → `/archive`)
- **Complexity:** Level 2 (несколько модулей + ADR + R&D; follow-up к эпику sort)
- **Archive path:** `memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/`

## SUMMARY

Закрыт технический долг после **code-reviewer**: стабильные **`testID`** для кнопки закрытия (**`ModalAppHeader.closeButtonTestID`**), Lingui для заголовков секций multi-select на границе **Connected**, подписка на изменение размера окна для **`listMaxHeight`**, мемоизация **`ModalScrollContext`** и стабильный **`onShow`** в **`ModalWrapper`**, **`StatusBar`** через **`useColorScheme`**, уход от инлайн-стилей в **`AppHeader`**, **`titleTestID`** у **`AppHeaderTitleDefaultLeft`**.

## PROBLEM

- Двойной суффикс **`…-close-close-button`** из-за неверной эвристики префикса.
- Строки секций в **View** без Lingui.
- Список не пересчитывал высоту при rotation; лишние ре-рендеры из нестабильного контекста/колбэков.

## REQUIREMENTS

- Сохранить контракт **`closeButtonTestID`** у потребителей (**`SortingModal`**, **`MenuHome`**, тесты).
- Playbook: Lingui в **Connected** для пользовательских строк.
- Jest: таргетные suite зелёные.

## IMPLEMENTATION

| Зона | Файлы (ключевые) |
|------|------------------|
| Молекула заголовка модалки | `satib/components/Molecules/Modal/types.ts`, `ModalAppHeader.tsx`, `ModalAppHeader.test.tsx` |
| Список с поиском | `SearchableListModal.types.ts`, `SearchableListModal.connected.tsx`, `SearchableListModal.screen.tsx`, `SearchableListModal.screen.test.tsx` |
| Обёртка модалки | `satib/wrapper/Modal/wrapper.modal.tsx` |
| Шапка приложения | `satib/wrapper/AppHeader/AppHeader.tsx`, `parts/AppHeaderTitleDefaultCenter.tsx` |
| Интеграция сортировки | `SortingModal.integration.test.tsx` (ожидание **`sorting-modal-close-button`**) |

## TESTING

- **Jest (на момент закрытия):** `SearchableListModal`, `SortingModal`, `ModalAppHeader`, `wrapper/Modal`, `AppHeader` — зелёно; интеграция **`SortingModal`** — исправлен **`testID`** закрытия.
- **Команда (рекомендация повторить после merge):**  
  `pnpm --dir satib exec jest satib/components/Modal/SearchableListModal satib/components/Modal/SortingModal satib/components/Molecules/Modal/ModalAppHeader.test.tsx satib/wrapper/Modal satib/wrapper/AppHeader/AppHeader.test.tsx`

## LESSONS LEARNED

- Не собирать **`testID`** через **`String.replace`** от «похожих» суффиксов — либо явный полный id, либо канонический префикс + суффикс.
- Для **`maxHeight`** от высоты экрана учитывать **rotation** (**`Dimensions`** subscription или **`useWindowDimensions`**).

## IMPACT

- **Maestro / RNTL:** стабильнее селекторы закрытия модалок.
- **UX:** корректнее высота списка при повороте; статус-бар ближе к тёмной/светлой схеме ОС.
- **Архитектура:** дополнение к ADR эпика sort; канонические файлы остаются в `memory-bank/` (архив — **снапшоты**).

## RELATED FLOW

- Связано с выбором сортировки (**`SortingModal`** → **`SearchableListModal`**); отдельный **flow-check** не требовался.

## REFERENCES

- **Reflection (канон):** `memory-bank/reflection/reflection-satib-modal-ui-review-hardening-2026-04-12.md`
- **ADR (канон):** `memory-bank/decisions/adr-20260412-satib-modal-close-testid-lingui-dimensions.md`
- **R&D (канон):** `memory-bank/creative/rnd-satib-modal-chrome-statusbar-dimensions-2026-04-12.md`
- **Cursor proposal (канон):** `memory-bank/reflection/cursor-update-proposal-satib-modal-ui-review-hardening-2026-04-12.md`
- **Hub эпика sort:** `memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`
- **Снапшоты в этой папке:** `reflection-*-snapshot.md`, `adr-*-snapshot.md`, `rnd-*-snapshot.md`, `cursor-update-proposal-*-snapshot.md`, `tasks-*-excerpt.md`, `progress-*-excerpt.md`
