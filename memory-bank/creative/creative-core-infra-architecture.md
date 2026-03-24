# Creative: Core infra architecture alternatives (DataStore/EventBus/Persistence/Famous)

**Task context**: `token-management` + `core-infra-event-bus`  
**Date**: 2026-03-18

---

## Goal (creative)

Найти “немного нестандартный”, но практичный способ построить core-runtime так, чтобы:

- статичные сервисы (logger/storage/token runtime) работали в runtime только через провайдеры (runtime injection),
- push/ws события превращались в domain события и детерминированно меняли state,
- persistence не вызывала гонки и “лавины” побочных эффектов,
- `famous`/Paymos/Search были быстро читаемыми и мокались в тестах.

Ниже — 3+ альтернативы с компромиссами. В итоге рекомендованный вариант должен совпасть с тем, что уже выбрано в ADR/RFC.

---

## Alternative 1: Event-sourcing core (append-only log + reducers to snapshot)

### Idea

Вместо прямого `dispatch(action) -> newState`:

- `EventBus` превращается в `EventLog` (append-only записи domain events),
- `DataStore` строит snapshot путём “прогонки” логов на reducer’ах,
- persistence хранит либо log, либо “последний snapshot + delta”.

### Pros

- максимальная наблюдаемость: можно восстановить путь событий,
- проще отлаживать idempotency и порядок обработки,
- отлично подходит под “reactors” и replay сценарии.

### Cons

- дороже по памяти/CPU на мобильном устройстве,
- потребуется стратегия log compaction / snapshotting,
- сложнее “не вызывать side-effects” (нужно строго отделять purity редьюсера).

### When it makes sense

Если дальше появится requirement “replay & audit” (или сложная синхронизация оффлайн) — это может стать лучшим выбором.

### Verdict

Для MVP/стабильности сейчас избыточно. Оставляем как future candidate.

---

## Alternative 2: React-first state (useReducer/useContext + effect persistence)

### Idea

Не делать отдельный `DataStore`, а хранить core state прямо в React:

- `AppCoreProvider` держит `useReducer` state,
- подписки делают Context/hook,
- persistence делается в `useEffect` после редюсер-обновления.

### Pros

- минимальная инфраструктура: меньше отдельных runtime классов,
- проще для команды, которая привыкла к React patterns.

### Cons

- “неограниченные реакторы” (background/ws listeners) начинают зависеть от React lifecycle,
- риск утечек/duplicate effects при неправильных dependency arrays,
- сложнее гарантировать deteminism (особенно если persistence/таймеры живут в эффектах).

### When it makes sense

Для UI-only состояний без строгих runtime требований.

### Verdict

Не подходит под требование “внешние реакторы не должны зависеть от React”.

---

## Alternative 3: Context-per-slice + direct MMKV writes (optimistic)

### Idea

Каждый slice делает:

- подписку/вычисление своего state,
- при action сразу пишет в MMKV/AsyncStorage,
- React только читает из storage/snapshot.

### Pros

- быстрый доступ к persistence-значениям,
- проще “шить” отдельные UI-фичи без общего store.

### Cons

- высокий риск рассинхронизации “UI state vs persisted state”,
- появляется много разных persistence-алгоритмов (дубли/дрейф),
- сложнее делать единый try/catch/error policy.

### When it makes sense

Если persistence всегда “source of truth” и нет сложной логики обновлений.

### Verdict

Для core-инфраструктуры нежелательно: нам нужен единый persistence workflow.

---

## Alternative 4 (recommended): Custom DataStore + typed EventBus + persistence controller + useSyncExternalStore

### Idea

- `EventBus` принимает JSON-safe events (без секретов),
- `DataStore` — чистая state-machine: `getSnapshot/subscribe/dispatch/hydrate`,
- persistence делается через injected persistence controller (batch/debounce), а не внутри reducer,
- React получает данные через `useSyncExternalStore`, а не через “эффекты на каждое изменение”.

### Pros

- детерминированное обновление и единый error policy (logger + safeExecute),
- реакторы живут на уровне провайдеров/классов и контролируют cleanup,
- persistence workflow изолирован: меньше гонок.

### Cons

- потребуется написать bridge layer (subscribe/select + snapshot management).

### Verdict

Лучший компромисс для MVP и будущих reactor-сценариев.

---

## Creative decision highlights (how it matches ADR)

- Core state: custom DataStore (есть уже в ADR `adr-20260318-core-infra-datastore-eventbus.md`).
- Event distribution: typed EventBus (без Node/EventEmitter зависимостей).
- Persistence: MMKV envelope TTL + controller (R&D `rnd.md`).
- Famous data model: Paymos/Search/Pinned (ADR `adr-20260318-famous-payload-model.md`).
- PushRouter payload: JSON-safe stub with `chatId` (ADR `adr-20260318-pushrouter-mock-serialization.md`).

---

## Follow-up questions (creative)

- Нужен ли replay log позже (Event-sourcing) или достаточно snapshot+delta?
- Должен ли `famous.searchQueries` быть dedup+LRU или только dedup по exact match?
- Как именно будет выглядеть “channel routing” для ws/push, чтобы не создать сложный пул коннектов раньше времени.

