# Auth SignIn: Legal Disclaimer Bottom Block Design

Date: 2026-04-14
Status: Draft for review
Owner: AI + Product

## Problem / Goal

На экране входа и регистрации по SMS (`SignInSmsStart`) нужно добавить юридическую фразу в нижней части экрана (bottom), по центру, с переносом в 2-3 строки в зависимости от ширины экрана.

Требование по интерактивности:
- Кликабельной должна быть только часть `пользовательским соглашением`.
- Переход для ссылки: `https://birbir.uz/ru/legal/user-agreement`.

Фраза отображается в обоих табах: `Вход` и `Регистрация`.

## Non-goals

- Не меняем auth-flow (SMS старт/подтверждение/навигацию).
- Не добавляем новый экран WebView.
- Не меняем API/валидации/бизнес-логику входа.

## UX Decision

Выбран вариант:
- `Bottom fixed + centered text` в `SignInSmsStart`.
- Автоперенос текста по ширине контейнера (обычно 2 строки, на узких экранах 3 строки).
- Обычный текст + отдельный tappable inline-фрагмент для пользовательского соглашения.

Причина выбора:
- Дисклеймер всегда виден пользователю в обоих табах.
- Наиболее близко к требованию "внизу, по центру, в 2-3 строки".

## Final Copy

Базовый текст:
- `Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и`

Ссылочный текст:
- `пользовательским соглашением`

Локализации:
- Подготовить ключи для `ru`, `uz`, `tg`, `kk` в существующем i18n процессе проекта.
- Разделение на 2 ключа (`prefix` + `linkText`) сохранить, чтобы контролировать tappable-область.

## Architecture / Layering (Triple Split)

### Connected layer (`SignInSmsStart.connected`)

- Готовит локализованные строки дисклеймера:
  - `legalPrefixText`
  - `legalLinkText`
- Пробрасывает обработчик `onPressUserAgreement`.
- Обработчик открывает внешний URL через `Linking.openURL(...)`.
- При ошибке открытия:
  - логирует безопасное UI-событие ошибки;
  - показывает user-friendly fallback (toast/snackbar).

### Screen layer (`SignInSmsStart.screen`)

- Рендерит нижний блок `legalDisclaimer` внизу экрана.
- Текст выровнен по центру (`textAlign: center`), ограничен по ширине.
- Inline clickable только для `legalLinkText`.
- Стили только через `StyleSheet.create`.

### Types (`SignInSmsStart.types`)

- Добавить в `vm`:
  - `legalPrefixText: string`
  - `legalLinkText: string`
- Добавить в `handlers`:
  - `onPressUserAgreement: () => void`

## Layout and Visual Rules

- Нижний блок расположен в bottom-зоне с учетом safe area.
- Между CTA и legal-блоком остается читаемый отступ.
- Блок не должен ломать текущий вертикальный ритм экрана.
- На compact-экранах допускается 3 строки без обрезки.

## Accessibility

- Ссылочный фрагмент получает `accessibilityRole="link"`.
- Контраст текста и ссылки соответствует активной теме.
- Tap area ссылки должна быть удобной (без микроскопической зоны).

## Error Handling

- Если URL не открылся:
  - пользователь получает понятное сообщение;
  - flow авторизации не блокируется;
  - техническая ошибка логируется без чувствительных данных.

## Test Plan

Минимальный набор:

1. Connected test:
   - `onPressUserAgreement` вызывает `Linking.openURL` с `https://birbir.uz/ru/legal/user-agreement`.
2. Screen render test:
   - дисклеймер отображается в обоих режимах табов (`Вход` и `Регистрация`).
3. Interaction test:
   - tappable только `legalLinkText`, остальной текст не интерактивен.
4. Error path test:
   - при reject в `openURL` показывается fallback и пишется лог.

## Risks / Mitigations

- Риск: коллизия с клавиатурой на маленьких экранах.
  - Митигация: проверить поведение с открытой клавиатурой и safe area на iOS/Android.
- Риск: локализационные строки в некоторых языках займут больше 3 строк.
  - Митигация: заложить max-width и проверить визуально на `uz`, `tg`, `kk`.

## Acceptance Criteria

- На `SignInSmsStart` в обоих табах виден нижний centered-дисклеймер.
- Текст переносится естественно (2-3 строки по ширине).
- Кликабельна только часть `пользовательским соглашением`.
- По клику открывается `https://birbir.uz/ru/legal/user-agreement`.
- Ошибка открытия ссылки не ломает сценарий входа/регистрации.
