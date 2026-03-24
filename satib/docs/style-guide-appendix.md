# Style Guide Appendix: Assets & Helpers

## Цель

Зафиксировать единые правила размещения ассетов и утилит для feature UI-компонентов.

## Пути и ответственность

- `@/assets/icons/*` — все svg-иконки (через index re-export).
- `@/assets/images/*` — png/jpg/webp.
- `@/components/...` — только UI-слой, без бизнес-форматирования.
- `@/utils/...` и `feature/*.utils.ts` — форматтеры, мапперы, вычисления label-ов.

## Запрещено

- Inline `require(...)` ассетов внутри screen/view компонентов.
- Локальные svg xml строки в feature screen-компонентах.
- Ручное склонение строк прямо в JSX (использовать Lingui macro `plural`).

## Обязательный review-чек

- [ ] Ассеты централизованы в `@/assets`.
- [ ] Есть index re-export для иконок фичи.
- [ ] Форматтеры суммы/plural вынесены в helper/utils.
- [ ] Экран/модалка рендерят уже готовые labels из connected/helper слоя.
