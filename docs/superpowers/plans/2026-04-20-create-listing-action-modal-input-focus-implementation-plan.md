# Implementation Plan: Create Listing Action Modal Input Focus

## Ссылка на спецификацию

- `docs/superpowers/specs/2026-04-20-create-listing-action-modal-input-focus-design.md`

## Цель реализации

- Исправить некорректную замену символов при вводе в `ActionModalTextInputSheet`.
- Добавить автофокус при открытии `ActionModalTextInputSheet`.
- Зафиксировать поведение: при предзаполненном тексте курсор в конце, без полного выделения.

## Область изменений

- `satib/components/Molecules/AppTextField/AppTextField.types.ts`
- `satib/components/Molecules/AppTextField/AppTextField.tsx`
- `satib/components/Modal/ActionModal/ActionModalTextInputSheet.screen.tsx`
- Тесты для `AppTextField` и `ActionModalTextInputSheet` (существующие файлы или новые рядом с компонентами по текущему паттерну репозитория)

## План работ (микротаски)

1. Обновить контракт `AppTextField`:
   - добавить явный контроль `selectTextOnFocus` (проп/проброс);
   - сохранить обратную совместимость по дефолтному поведению.

2. Обновить реализацию `AppTextField`:
   - убрать жестко заданный `selectTextOnFocus={!isPicker}`;
   - использовать новое управляемое значение в `TextInput`.

3. Настроить `ActionModalTextInputSheet`:
   - включить `autoFocus` для поля ввода при открытии;
   - передать `selectTextOnFocus: false` в `inputProps`;
   - сохранить текущие параметры (`keyboardType`, `multiline`).

4. Добавить/обновить unit-тесты:
   - `AppTextField`: проверка управляемости `selectTextOnFocus`;
   - `ActionModalTextInputSheet`: проверка `autoFocus` и `selectTextOnFocus=false`.

5. Выполнить локальную верификацию:
   - прогон таргетных тестов;
   - ручная проверка сценария в iOS (текущий раннер `pnpm ios`) и при необходимости Android.

## Тест-кейсы

### Unit

- Поле `AppTextField` рендерит `TextInput` с ожидаемым `selectTextOnFocus` при явной передаче значения.
- `ActionModalTextInputSheet` передает в `AppTextField`:
  - `autoFocus=true`,
  - `inputProps.selectTextOnFocus=false`.

### Manual QA

1. Открыть модалку "Введите значение" с пустым полем:
   - поле получает фокус автоматически;
   - клавиатура открывается;
   - ввод идет посимвольно без замен.

2. Открыть модалку с существующим значением:
   - текст не выделен;
   - курсор стоит в конце;
   - второй и последующие символы добавляются, а не заменяют предыдущие.

## Критерии готовности (Definition of Done)

- Реализованы изменения в `AppTextField` и `ActionModalTextInputSheet` по спецификации.
- Unit-тесты добавлены/обновлены и проходят локально.
- Ручной сценарий из QA-плана подтвержден.
- Линтер/типизация для измененных файлов без новых ошибок.

## Риски и контроль

- Риск регрессии других экранов с `AppTextField`:
  - контролируется сохранением совместимого дефолта и точечным применением нового поведения только в `ActionModalTextInputSheet`.
