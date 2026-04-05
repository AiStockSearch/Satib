# Contracts: my-ads-screen-followup-2026-04-05

**Статус:** заготовка. Заполнять **после** ответов на вопросы из RFC § Open questions (Q1–Q11).

**Источник правды по формулировкам:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md`.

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

## Мутации и UX

- **Edit** — Q6  
- **Republish** — Q7  
- **Autorenew off / ошибки** — Q8  
- **paidStatus enum** — Q9  
