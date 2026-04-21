# `satib/xstate` — лёгкий FSM без XState

Локальный интерпретатор конечных автоматов: **JSON-схема** (`StateMachineSchema`), чистый переход **`pureTransition`**, **`StateMachineEngine`** (`send` / `subscribe` / `mergeContext`), слияние схем **`mergeStateMachineSchema`**, интеграция с React — **`useMachine`** (`useSyncExternalStore`).

Внешняя зависимость **XState не используется**.

## Структура

| Файл | Назначение |
|------|------------|
| `types.ts` | Схема, узлы, `meta`, снапшот, типы guards/actions |
| `pureTransition.ts` | Чистая функция: снапшот + событие → новое состояние или `null` |
| `StateMachineEngine.ts` | Интерпретатор, вызов actions после перехода |
| `mergeSchema.ts` | Расширение базовой схемы без правки ядра |
| `react/useMachine.ts` | Хук для экранов |
| `index.ts` | Публичный API |
| `__fixtures__/publishFlow.example.json` | Пример JSON-флоу |
| `__tests__/` | Юнит-тесты |

Импорт в приложении часто через алиас: `@/xstate/types` и т.д. (см. `tsconfig` пакета `satib`).

## Быстрый старт

1. Описать схему (в коде или JSON + типизация).
2. Передать **`initialContext`** и при необходимости реестры **`guards`** / **`actions`**.
3. В UI: `const { snapshot, send } = useMachine(schema, { initialContext, guards, actions })`.

Побочные эффекты (сеть, навигация) — только в **actions**, не в `assign` и не внутри `pureTransition`.

## Навык агента (аудит, архитектура, code review)

В репозитории: [`.cursor/skills/satib-fsm-engine-architecture/SKILL.md`](../../.cursor/skills/satib-fsm-engine-architecture/SKILL.md)  
Доп. материалы: [`reference.md`](../../.cursor/skills/satib-fsm-engine-architecture/reference.md).

## Тесты

Из корня монорепозитория (подставьте актуальный скрипт из `satib/package.json`):

```bash
pnpm --dir satib test -- StateMachineEngine
pnpm --dir satib test -- useMachine
pnpm --dir satib test -- pureTransition
pnpm --dir satib test -- mergeSchema
```

## Примеры в продукте

- Публикация объявления: `satib/screens/CreateListing/flow/createListingPublish.schema.ts` и связанные dispatch/handler-файлы.
