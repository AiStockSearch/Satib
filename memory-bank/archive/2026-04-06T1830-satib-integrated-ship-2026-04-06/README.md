# TASK ARCHIVE: Satib — интеграционная поставка (слойные Conventional Commits)

## METADATA

- **Task ID:** `satib-integrated-ship-2026-04-06`
- **Complexity:** Level 2 (интеграция + инженерная гигиена Git)
- **Dates:** коммиты и reflect 2026-04-06; **archive 2026-04-06**
- **Archive path:** `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/`
- **Ветка (ориентир):** `feature/bearer-auth` — диапазон `a80fcc0`…`b395af8` (**16** коммитов, только `satib/`), затем `2812289` (docs memory-bank reflect)

## SUMMARY

Накопленные изменения из нескольких закрытых направлений (Crystal SC-M, Cosmos CC-W*, чаты, уведомления, декомпозиция экранов) оформлены **тематической серией Conventional Commits** с порядком зависимостей снизу вверх: manifest → Jest → Restyle → общие компоненты → notifications → navigation → фичи (chats, map picker, reviews, real estate, ads, payments) → сквозные экраны → shell → modal tests → Lingui.

## PROBLEM

Одна ветка объединяла множество файлов без читаемой истории: сложно review, bisect и точечный revert; пересечения `types.ts`, темы и локалей размывали границы эпиков.

## REQUIREMENTS

- Сохранить **смысловые слои** в `git log`.
- Не смешивать deps/theme с крупными screen-коммитами.
- Зафиксировать продуктовый нюанс: **превью объявления** в строке чата ≠ аватар пользователя (см. ADR).

## IMPLEMENTATION

- **Процесс:** ручное группирование по `git add` pathspec; сообщения `type(scope): subject` + русское тело.
- **Код:** см. перечень коммитов в reflection и ADR; ключевые зоны — `satib/theme/restyleTheme.ts`, `satib/screens/Chats/**`, `satib/screens/ChatDialog/**`, `satib/navigation/*`, `satib/core/notifications/resolveNotificationActionUrl.ts`, декомпозиция Reviews / Advertisement / MapPicker / RealEstateCategory, `satib/locales/*`, `satib/package.json` (в т.ч. удаление длинных `openapi:*` scripts, добавление `expo-linear-gradient`).

## TESTING

- Задача **процессная**; качество кода обеспечено предыдущими эпиками (Jest/Cosmos по CC-W*, SC-M).
- **Рекомендация после merge/rebase:** полный `pnpm exec tsc --noEmit` + `pnpm test` в `satib/`.
- Отдельных новых тестов под «разбиение коммитов» нет — не применимо.

## LESSONS LEARNED

- Список **modified + untracked** в `satib/` перед коммитами снижает риск забыть новые папки.
- `locales/*.po` удобно коммитить **одним** финальным коммитом после экранных правок.

## IMPACT

- **DX / review:** читаемая история PR, проще онбординг и откат по фиче.
- **Риски:** удалённые npm-scripts OpenAPI — нужна документация альтернативы (см. Backlog `[discovered-by: reflect]` в `tasks.md`).

## RELATED FLOW / RFC

- Отдельного RFC под task_id нет; пересечения: `rfc-satib-chats-ux-sync-epic-2026-04-04.md` (**PR / commits**), эпики Cosmos / Crystal в `progress.md`.

## SNAPSHOTS (immutable copies)

| Файл | Описание |
|------|----------|
| `reflection-satib-integrated-ship-2026-04-06-snapshot.md` | Reflection |
| `adr-20260406-satib-layered-conventional-commits-snapshot.md` | ADR |
| `rnd-satib-multi-feature-branch-integration-2026-04-06-snapshot.md` | R&D |
| `cursor-update-proposal-satib-integrated-ship-2026-04-06-snapshot.md` | Cursor proposal |
| `tasks-satib-integrated-ship-snapshot.md` | Фрагмент `tasks.md` на момент архива |
| `progress-satib-integrated-ship-snapshot.md` | Фрагмент `progress.md` на момент архива |

## REFERENCES (канонические пути)

- Reflection: `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md`
- ADR: `memory-bank/decisions/adr-20260406-satib-layered-conventional-commits.md`
- R&D: `memory-bank/creative/rnd-satib-multi-feature-branch-integration-2026-04-06.md`
- Cursor proposal: `memory-bank/reflection/cursor-update-proposal-satib-integrated-ship-2026-04-06.md`
