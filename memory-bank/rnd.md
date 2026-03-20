# R&D: Research & Discovery

**Status**: 🟡 Draft R&D completed (pre-implementation)  
**Created**: 2026-03-18  
**Last Updated**: 2026-03-18  
**Relates to RFC**: `memory-bank/rfc.md`  
**Risk Level**: High / Medium

---

## Research Questions

*What unknowns needed investigation?*

1. **Question 1 (MMKV TTL JSON)**: Как хранить TTL для JSON-значений в MMKV так, чтобы чтение было детерминированным и не вызывало “лавину” побочных эффектов?
   - Hypothesis: Envelope JSON `{ value: T, expiresAt?: number }` даёт безопасную инвалидацию.
   - Investigation method: Сравнить два подхода (envelope vs separate keys) на уровне требований к чтению/инвалидированию.

2. **Question 2 (PushRouter payload сериализация)**: Какой минимальный JSON-safe контракт для `push:received` нужен, чтобы:
   - можно было мокать push в тестах,
   - сериализация/десериализация не ломала `chatId`,
   - payload был совместим с будущим расширением схем?
   - Hypothesis: `type + chatId + payload?` достаточно для MVP роутинга.
   - Investigation method: Зафиксировать stub DTO + правила domain mapping в DataStore.

3. **Question 3 (DataStore subscribe)**: Как построить интерфейс DataStore и React subscription, чтобы избежать утечек подписок и stale-closure проблем?
   - Hypothesis: `useSyncExternalStore` на `DataStore.subscribe/getSnapshot` даёт предсказуемую подписку.
   - Investigation method: Выбрать интерфейсы DataStore (`getSnapshot/subscribe`) и проверить cleanup-логику на уровне хуков.

4. **Question 4 (background refresh)**: Как предотвратить refresh loops и шторм параллельных 401 при гибридном подходе (timer по exp + fallback по 401)?
   - Hypothesis: single-flight refresh + retry once + идемпотентный force-logout достаточно, чтобы исключить loops.
   - Investigation method: Смоделировать сценарии параллельных 401 и смены токенов (сброс таймера).

---

## Investigation Results

### Research 1: MMKV TTL JSON model

**Hypothesis**: Envelope JSON с `expiresAt` делает чтение детерминированным и упрощает отсутствие гонок между value и временем истечения.

**Method**:
- Сравнить подходы:
  - A) отдельные ключи: `valueKey` + `expiresAtKey`
  - B) single envelope: `{ value: T, expiresAt?: number }`
- Определить правила чтения:
  - если `expiresAt` есть и `Date.now() >= expiresAt` → `undefined`
- Определить правило “без лавины”:
  - storage-слой не инициирует network side-effects; он только возвращает `undefined`/значение

**Findings**:
```
- Single envelope уменьшает риск несогласованного состояния (value обновили, expiresAt — нет).
- Separate keys увеличивает шанс “value есть, expiresAt устарел/потерян”.
- Эмиссия `cache:expired` (если нужна) должна быть best-effort и не запускать refetch напрямую.
```

**Conclusion**:
- Выбираем envelope JSON TTL: `{ value, expiresAt }`.
- При истечении TTL: вернуть `undefined`, а invalidate/refetch триггерить только верхним слоем.
- Confidence level: Medium/High

---

### Research 2: PushRouter payload — JSON-safe stub & serialization

**Hypothesis**: Минимальный stub DTO позволяет мокать push и корректно прокидывать `chatId` через EventBus → PushRouter → DataStore.

**Method**:
- Зафиксировать контракт `push:received`:
  - `type: string`
  - `chatId: string`
  - `eventId?: string`
  - `createdAt?: ISO-8601`
  - `payload?: Record<string, unknown>` (без секретов)
- Проверить domain mapping на примере `chat_message`.

**Findings**:
```
- JSON-safe shape делает тесты сравнимыми (deepEqual без классов/прототипов).
- `chatId` является обязательным связующим полем и проходит сквозь контур.
- `payload` должен быть без секретов: только идентификаторы/данные для UI.
```

**Conclusion**:
- Принять stub contract для MVP и расширять schema версионированием/доп. полями.
- Confidence level: High

---

### Research 3: DataStore subscription & React integration

**Hypothesis**: DataStore интерфейс `getSnapshot/subscribe` + `useSyncExternalStore` минимизирует утечки и снижает риск stale-closure.

**Method**:
- Выбрать интерфейс DataStore:
  - `getSnapshot(): State`
  - `subscribe(listener): () => void`
- Определить правило cleanup:
  - каждый subscription должен быть завернут в cleanup provider/hook.
- Проверить архитектуру обработчиков:
  - reducer должен быть чистым и синхронным

**Findings**:
```
- useSyncExternalStore подходит для внешнего хранилища и даёт предсказуемую синхронизацию.
- cleanup/unsubscribe обязателен в provider/hook lifecycle.
```

**Conclusion**:
- Принять useSyncExternalStore как базовый bridge для DataStore.
- Confidence level: Medium

---

### Research 4: Background token refresh hybrid + loop prevention

**Hypothesis**: Hybrid timer (по exp, если доступен) + fallback по 401, при single-flight и retry-once, исключает refresh loops и шторм.

**Method**:
- Смоделировать сценарии:
  - несколько параллельных запросов получают 401
  - refresh уже идёт (single-flight)
  - смена токенов/force-logout
- Проверить идемпотентность:
  - clearTokens/unauthorized не должны срабатывать повторно

**Findings**:
```
- single-flight => 1 refresh request на “волну” 401
- retry-once => нет бесконечных циклов
- force-logout idempotent => устойчивое состояние auth zone
```

**Conclusion**:
- Принять гибридную стратегию + single-flight + идемпотентный force-logout.
- Confidence level: Medium

---

## Risk Assessment (Before Implementation)

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Ошибка TTL логики | Medium | Medium/High | envelope TTL + тесты SyncStorage (expiry) |
| Схема push payload drift | Medium | Medium | stub contract + versioning доп. полями |
| Утечки подписок DataStore/contexts | Low/Medium | High | cleanup в hooks + unit tests EventBus/DataStore |
| refresh loops / шторм | Medium | High | single-flight + retry once + idempotent logout |

---

## Implementation Constraints

*Based on research, what constraints apply?*

- Constraint 1: Description (source: Research X)
- Constraint 2: Description (source: Research Y)

**Code/Pattern implications:**
```typescript
// Constraints that affect design:
// - No X because of Y
// - Must use Z approach due to Q metric
```

---

## Post-Implementation Learnings

*After implementation, validate research:*

- ✅ **Hypothesis A**: Confirmed / Rejected / Partially confirmed
  - Actual metric: X vs. expected Y
  - Impact on design: [Changes made or confirmed]

- ✅ **Hypothesis B**: Confirmed / Rejected / Partially confirmed
  - Actual metric: X vs. expected Y
  - Impact on design: [Changes made or confirmed]

---

## References & Sources

- 📚 ADR:
  - `memory-bank/decisions/adr-20260318-core-infra-datastore-eventbus.md`
  - `memory-bank/decisions/adr-20260318-tokenmanager-refresh-strategy.md`
  - `memory-bank/decisions/adr-20260318-famous-payload-model.md`
  - `memory-bank/decisions/adr-20260318-pushrouter-mock-serialization.md`
- 📄 Related RFC:
  - `memory-bank/rfc/rfc-core-infra-event-bus.md`
  - `memory-bank/rfc/rfc-token-management.md`

---

## Follow-up R&D (If Needed)

*New questions that emerged:*

- ❓ NEW: Description → Create follow-up R&D or ADR

---

## Status Timeline

- 🔍 **RESEARCH STARTED**: 2026-03-18
- 📋 **RESEARCH COMPLETED**: 2026-03-18
- 🚀 **IMPLEMENTED**: Date
- ✅ **VALIDATED**: Date (post-launch confirmation)
- 📖 **ARCHIVED**: Link to reflection if revisited

## Notes

- Prototypes or experimental code: `src/experiments/` or branch `research/risk-x`
- Raw research data: `memory-bank/research-data/`
