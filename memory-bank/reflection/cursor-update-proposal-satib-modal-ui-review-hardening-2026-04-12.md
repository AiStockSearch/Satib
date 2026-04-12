# Cursor update proposal — `satib-modal-ui-review-hardening-2026-04-12`

## Новые / уточнённые правила

- **Модалки с `ModalAppHeader`:** при передаче **`closeButtonTestID`** с потребителя не выводить «префикс» через **`replace`**; использовать проп **`closeButtonTestID`** на **`ModalAppHeader`** (или канон **`testIDPrefix`** + суффикс **`-close-button`**).
- **Списки с высотой от окна:** в чеклисте ревью — **`Dimensions` change** или **`useWindowDimensions`**, если **`maxHeight`** зависит от высоты экрана.
- **Секции / подписи в модалках:** любые пользовательские строки с экрана списка → Connected + Lingui (как для **`multiSelectedSectionTitle`**).

## Шаблоны

- **`ModalHeaderProps`:** в примере модалки показать **`closeButtonTestID`** как предпочтительный путь для интеграционных тестов.

## Исправления к существующим правилам

- В **`carelink-playbook` / triple split:** напоминание, что **`onShow`** в обёртках модалок лучше вызывать через **ref**, если колбэк не мемоизирован снаружи (избежать лишних срабатываний / пропусков при смене identity).

## Инструменты

- Нет новых линтеров; опционально **eslint** правило «не использовать **`replace`** для сборки **testID**» — низкий приоритет.
