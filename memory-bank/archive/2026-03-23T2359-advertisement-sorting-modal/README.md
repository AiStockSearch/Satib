# TASK ARCHIVE: Advertisement Sorting Modal

## METADATA
- Task ID: `advertisement-sorting-modal`
- Dates: 2026-03-23
- Complexity: L2
- Archive path: `memory-bank/archive/2026-03-23T2359-advertisement-sorting-modal/`
- Archive type: checkpoint archive (implementation complete, manual QA extracted to backlog)

## SUMMARY
В задаче реализован модальный UX сортировки для экрана объявлений: `SortingModal` интегрирован в `Advertisement`, добавлен domain contract сортировки, выделен pure helper, расширено тестовое покрытие (unit/integration) и добавлен Maestro primary flow.

## PROBLEM
На экране `Advertisement` отсутствовал завершённый пользовательский flow сортировки: была кнопка фильтра без детерминированной логики изменения порядка карточек и без стабильного тестового контура.

## REQUIREMENTS
- Показать modal выбора сортировки по макету.
- Закрывать modal по кнопке/бекдропу/выбору опции.
- Подключить сортировку списка в connected-слое.
- Отражать выбранную сортировку в `filterLabel`.
- Покрыть логику unit/integration тестами.

## IMPLEMENTATION
- Добавлен `SortingModal` (`connected/screen/styles/types/index`) и экспорт в `components/Modal`.
- Введён `AdvertisementSortKey` и optional sortable fields (`createdAt`, `score`, `hasPhoto`).
- Реализован `sortAdvertisements(items, sortKey)` в отдельном util.
- В `Advertisement.connected` добавлены:
  - `selectedSortKey`,
  - mapping option id -> sort key,
  - derived sorted list,
  - label `Сортировать по: ...`.
- Добавлены/расширены тестовые артефакты + Maestro flow.

## TESTING
- Unit tests:
  - `satib/screens/advertisement-screen/Advertisement.sorting.utils.test.ts`
- Integration tests:
  - `satib/components/Modal/SortingModal/SortingModal.integration.test.tsx`
  - `satib/screens/advertisement-screen/Advertisement.connected.test.tsx`
  - `satib/screens/advertisement-screen/Advertisement.screen.test.tsx`
- Fixture:
  - `satib/components/Modal/SortingModal/SortingModal.fixture.tsx`
- Maestro:
  - `satib/maestro/advertisement_sorting_primary_flow.yaml`

Verification command:
- `pnpm test -- --runTestsByPath components/Modal/SortingModal/SortingModal.integration.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx screens/advertisement-screen/Advertisement.sorting.utils.test.ts` ✅

## LESSONS LEARNED
- Для sorting-flow на list-экране полезно фиксировать fallback-поведение при неполных данных.
- Screen tests с nested navigation-aware items требуют изоляции item-компонента.
- При изменениях `testID` важно сразу синхронизировать `.maestro` сценарии.

## IMPACT
- Затронуты: `Advertisement` flow, modal layer, тестовая инфраструктура экрана.
- Архитектурно: зафиксирован client-side sorting strategy до появления server-side contract.
- Процессно: усилен паттерн test-integration для modal+screen связки.

## RELATED FLOW
- Flow-check файлы для этой задачи не найдены в `memory-bank/flows/`.
- Maestro flow добавлен: `satib/maestro/advertisement_sorting_primary_flow.yaml`.

## REFERENCES
- RFC snapshot: `rfc-advertisement-sorting-modal-snapshot.md`
- Reflection snapshot: `reflection-advertisement-sorting-modal-snapshot.md`
- ADR snapshot: `adr-20260323-advertisement-sorting-modal-client-runtime-snapshot.md`
- R&D snapshot: `rnd-advertisement-sorting-modal-snapshot.md`
- Cursor update proposal snapshot: `cursor-update-proposal-advertisement-sorting-modal-snapshot.md`
- Task snapshot: `tasks-2026-03-23-advertisement-sorting-modal.md`
- Progress snapshot: `progress-2026-03-23-advertisement-sorting-modal.md`
