# Contracts: my-ads-screen-followup-2026-04-05

**Статус:** заготовка. Заполнять **после** ответов на вопросы из RFC § Open questions (Q1–Q11).

**Источник правды по формулировкам и вопросам Q1–Q11:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` § **Open questions** (таблица трассировки → этот файл).

## GET /serverApi/ads/my

| Параметр | Ожидаемая семантика (TBD) | Примечание |
|----------|---------------------------|------------|
| `search` | TBD (поля, локаль, пустой результат) | Q1 |
| `sort` | TBD; отсутствие = «релевантные»? | Q2 |
| `status` | TBD для `unpublished` | Q3 |
| фильтр «с фото» | Серверный флаг или только клиент | Q4 |

## Push

| Тип | Действие клиента | Payload (TBD) |
|-----|------------------|---------------|
| `my_ads_update` | `my-ads:invalidate` → reload списка | Q5 |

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
