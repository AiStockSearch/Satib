# Contracts: my-ads-screen-followup-2026-04-05

**Статус:** черновик. Ответы бэкенда/продукта на **Q1–Q11** (RFC) по-прежнему **TBD** в таблицах ниже.

**Новое (`/build` 2026-04-06):** раздел **As-is client behavior** — фактическое поведение мобильного клиента по коду (`satib/`), чтобы можно было вести **MA-FU-M2** частично параллельно с уточнением контракта. После ответов на Q* — свернуть дубли и пометить строки как **подтверждено бэкендом**.

**Источник правды по формулировкам и вопросам Q1–Q11:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` § **Open questions**.

---

## As-is client behavior (mobile code snapshot)

**HTTP-вызов:** `adsApi.getMyAds` → `GET` путь из `getMyAdsPath()` (в коде — under authenticated client; в спеках RFC фигурирует `/serverApi/ads/my`).

**Тип запроса** (`satib/api/ads/adsApi.ts` — `GetMyAdsParams`):

| Query param   | Когда уходит с клиента | Значение / примечание |
|---------------|-------------------------|------------------------|
| `page`        | всегда (пагинация)      | number                 |
| `limit`       | всегда                  | `MY_ADS_PAGE_SIZE` = **10** (`advertisementMyAdsMapping.ts`) |
| `search`      | если строка не пустая после trim | исходная строка (без принудительного lower-case на клиенте); перед запросом — **debounce 250 ms** (`useMyAdsDebouncedSearch`; в Jest debounce отключён — сразу `searchQuery`) |
| `sort`        | опционально             | из `mapSortToBackend`: `default`/`with-photo` → **нет поля**; `new` → `date_desc`; `old` → `date_asc`; `positive` → `RANK_DESC`; `negative` → `RANK_ASC` |
| `status`      | опционально             | из `mapMyAdsStatusFilterToBackend`: `active` → `ACTIVE`; `moderation` → `PENDING_MODERATION`; `archive` → `ARCHIVED`; **`all` / `unpublished` / default** → **поле не передаётся** (`undefined`) |
| `category_id` | —                       | в текущем flow «Мои объявления» не задаётся |
| `expires_in`  | —                       | в текущем flow не задаётся |

**Фильтр «С фото» (`sort` = `with-photo` в UI):**

- В query уходит `sort: 'date_desc'` (как у «Новые»).
- После маппинга ответа клиент **отфильтровывает** элементы без фото (`hasPhoto`).
- Если страница после фильтра пуста, но `total` с сервера говорит, что есть следующие страницы — выполняется **дополнительный** запрос за `page+1` и подмешивание страниц в кэш (см. `useAdvertisementMyAdsPagination.fetchPage`).

**Push `my_ads_update`:**

- `PushRouter`: при `meta.type === 'my_ads_update'` → `eventBus.emit('my-ads:invalidate', undefined)` (payload push **не** разбирается).
- `useMyAdsRemoteInvalidateSubscription` → `reload()` списка.

**Edit / Republish / Autorenew / неизвестный paidStatus:** по-прежнему **TBD** на уровне API и продуктовых ответов (Q6–Q9); в UI часть действий ведёт в «В разработке» — см. `useAdvertisementActions`.

---

## GET /serverApi/ads/my

| Параметр | Ожидаемая семантика (TBD) | Примечание |
|----------|---------------------------|------------|
| `search` | TBD (поля, локаль, пустой результат) | Q1 — **as-is клиента** см. выше |
| `sort` | TBD; отсутствие = «релевантные»? | Q2 — **as-is:** «релевантные» = клиентский ключ `default` → **без** `sort` в query |
| `status` | TBD для `unpublished` | Q3 — **as-is:** `unpublished` → **без** `status` в query |
| фильтр «с фото» | Серверный флаг или только клиент | Q4 — **as-is:** только **клиент** после ответа API + догрузка страницы |

## Push

| Тип | Действие клиента | Payload (TBD) |
|-----|------------------|---------------|
| `my_ads_update` | `my-ads:invalidate` → reload списка | Q5 — **as-is:** payload **не** используется |

## Edit (Q6 → D6)

| Поле | TBD |
|------|-----|
| UX (экран / WebView / deep link) | |
| Endpoints (GET/PATCH, черновики) | |

## Republish (Q7 → D7)

| Поле | TBD |
|------|-----|
| Endpoint или PATCH статуса | |
| Поведение для «снято с показа» vs архив | |
| Тексты ошибок (единые с меню) | |

## Autorenew (Q8 → D8)

| Поле | TBD |
|------|-----|
| Метод выключения (симметрия `bump-free` / отдельный) | |
| Коды ошибок → i18n keys | |

## paidStatus (Q9 → D9)

| Поле | TBD |
|------|-----|
| Enum с бэкенда | |
| Маппинг на `PROMOTION_CATALOG` | |

## Локализация (Q10 → D10)

- Модули для аудита: `useAdvertisementActions`, `useAdvertisementActions.guards`, модалки экрана.
- После ответа продукту — перечень `msgid` / ключей (TBD).

## Analytics (Q11 → D11)

- События: поиск, смена статуса, republish, ошибки мутаций (имена и payload — TBD по гайду продуктa).
