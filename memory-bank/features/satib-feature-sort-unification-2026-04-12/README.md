# Feature hub: Sort UI unification (`satib-feature-sort-unification-2026-04-12`)

**Status:** ✅ **закрыт** (**FS-0…FS-9**, верификация Jest 2026-04-12)  
**R&D:** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md`  
**План:** `memory-bank/tasks.md` → § **План — Feature Sort: унификация UI сортировки**

## Document links

| Документ | Назначение |
|-----------|------------|
| [modal-data-map.md](./modal-data-map.md) | Карта surface → state → options → handlers → mappers / query |
| `memory-bank/reflection/reflection-sort-modals-as-is-2026-04-12.md` | As-is по трём UI-узлам + риски миграции |
| `memory-bank/reflection/reflection-satib-feature-sort-unification-2026-04-12.md` | Reflection эпика (после FS-9) |
| `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md` | ADR: Feature `sort` + канон `SortingModal` |
| `memory-bank/reflection/cursor-update-proposal-satib-feature-sort-unification-2026-04-12.md` | Предложения для `.cursor` |
| `memory-bank/reflection/cursor-update-proposal-satib-feature-sort-unification-2026-04-12-fs9.md` | Чеклист закрытия FS-9 (gate) |
| `memory-bank/reflection/reflection-satib-modal-ui-review-hardening-2026-04-12.md` | Post–FS-9 / code-reviewer: `ModalAppHeader.closeButtonTestID`, Lingui секций, resize, `ModalWrapper` chrome |
| `memory-bank/decisions/adr-20260412-satib-modal-close-testid-lingui-dimensions.md` | ADR: явный testID закрытия + Lingui граница + Dimensions |
| `memory-bank/archive/2026-04-12T2345-satib-modal-ui-review-hardening-2026-04-12/README.md` | **Archive (immutable):** post–FS-9 / code-reviewer полировка модалки списка и AppHeader |

## Канон кода (целевой)

- **`satib/components/Feature/sort/`** — типы, фабрики surfaces, билдеры опций (публичный API через `index.ts`). ✅ scaffold (**FS-2**, 2026-04-12).
- Модалка выбора — развитие существующего стека в **`satib/components/Modal/`** (без второго `ModalWrapper` в Feature).

## Execution queue

См. **`memory-bank/tasks.md`** — **FS-0…FS-9**.
