# Cursor Update Proposal — `notifications-invalidate-debounce-2026-04-03`

## New Rules Recommended

- В **carelink-playbook** или **api-logic-tests** короткий пункт: события шины, ведущие к **глобальной** инвалидации RQ, подписывать **один раз** в composition-корне (`AppWrapper` / фасад), а не на каждом экране с бейджем; debounce документировать константой рядом с хуком.

## Template Improvements

- Чеклист **connected-screen**: если `useMemo` собирает пропсы view и внутри есть объект **`copy` / i18n** — включить его в **массив зависимостей** (или держать строки вне мемо по политике команды).

## Discovered Patterns

- **`invalidateQueries({ queryKey: ['notification','feed'] })`** как префикс покрывает варианты ленты с параметрами; unread — отдельный вызов с **`notificationUnreadCountQueryKey()`**.
- **Разделение каналов:** `notifications:invalidate` ≠ `notifications:settings:*` — в ADR/RFC держать явно, чтобы новые разработчики не смешивали инвалидацию settings.

## Fixes Needed

- Устаревшие строки в **RFC** § as-is (Home с `useEventBusListener` для invalidate) — синхронизированы в рамках `/reflect`.
- Правило «не импортировать типы из чужих фич без экспорта»: линтер не поймает несуществующий named export так же надёжно, как tsc в полном проекте — при **частичном** `tsc` оставаться внимательным к `import type` из соседних экранов.

## Tool Recommendations

- Включить **`eslint-plugin-react-hooks`** exhaustive-deps на CI для `satib/screens/**` (если ещё не везде), чтобы `copy` в `useMemo` не выпадал снова.
