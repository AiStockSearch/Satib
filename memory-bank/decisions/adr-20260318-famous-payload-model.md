# ADR: Famous slice — Paymos/Search/Marked lists (data model & limits)

**Date**: 2026-03-18  
**Status**: ✅ Proposed (for current implementation stubs)  
**Related RFC**: `memory-bank/rfc/rfc-core-infra-event-bus.md`  

---

## Decision Title

Определить минимальную модель `FamousContext` (core DataStore slice): `Paymos` (товары), `Search` (история поисковых запросов) и `marked/pinned` (помеченные списки/элементы) для MVP-заглушек.

---

## Context

Нужно хранить несекретные доменные данные, которые будут часто переиспользоваться на разных экранах:

- `Paymos`: товары, добавляемые в список (массив).
- `Search`: поисковые запросы, которые “окончательно сделаны/обновлены” (история).
- “Помеченные списки”: пользовательские отметки (пин/фаворит) — будет использоваться UI.

Точные схемы доменных объектов будут известны позже, поэтому сейчас требуются стабильные **контракты хранения** (MMKV), чтобы можно было мокать push/ws и обновлять UI детерминированно.

---

## Considered Options

### Option A: Хранить всё как `any` без контракта

**Pros:**
- быстро для моков

**Cons:**
- высокая вероятность расхождений форматов в разных местах
- сложно сериализовать/валидировать данные

### Option B: Контракты на минимальных DTO + JSON-serializable shape

**Pros:**
- консистентность
- можно легко мокать push

**Cons:**
- нужно заранее договориться о “минимальных” полях

---

## Decision

✅ CHOSEN: Option B — контракт на минимальные DTO + JSON-safe формы.

## Data Contract (MVP stub)

### 1) Paymos

- Поле: `paymos: PaymosItem[]`
- Контракт минимальный:
  - `id: string` (stable идентификатор)
  - `label: string` (читаемое имя для UI)
  - остальные поля допускаются и хранятся как JSON: `meta?: Record<string, unknown>`
- Лимит:
  - `MAX_PAYMOS = 150`
- Удаление:
  - пользователь может удалять элементы списка (удаление будет action’ом в DataStore).

### 2) Search

- Поле: `searchQueries: string[]`
- Элемент — просто строка запроса.
- Удаление:
  - в MVP удаление не предусмотрено (“Search не удаляем”).
- Auto-filter:
  - UI имеет автофильтр; для persistence достаточно хранить строки.
- Лимит:
  - жёсткий лимит **пока не задаём** (N ограничится позже, если появятся проблемы по росту).
- Дедуп:
  - MVP: дедуп по exact match допускается (чтобы “история” не разрасталась бессистемно) — если хотите, уточним правила позже.

### 3) Marked / Pinned lists

- Поле: `pinnedPaymosIds: string[]`
- Смысл: элементы `Paymos`, которые пользователь пометил.
- Лимит:
  - не задан (пока “как есть”).

---

## Persistence policy (MMKV)

- Все fields `famous` (paymos + searchQueries + pinnedPaymosIds) хранятся в `SyncStorage` (MMKV) как JSON-значения.
- Обновление:
  - `dispatch(action)` меняет state в DataStore
  - persist выполняется через persistence controller (после reducer-изменений)
- Секреты не участвуют.

---

## Validation / Acceptance criteria

- При добавлении/удалении Paymos UI консистентно обновляется и соответствующее состояние записывается в MMKV.
- Search history растёт предсказуемо и не включает удаление элементов пользователем.
- Помеченные items (`pinnedPaymosIds`) корректно восстанавливаются после перезапуска приложения.

---

## Follow-up Decisions

- Точные правила дедупа и возможный лимит `searchQueries`.
- Название/смысл “marked lists” может потребовать уточнения (пин элементов Paymos vs пин “списков” другого типа).

