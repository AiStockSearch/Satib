# Modal Patterns (satib)

Короткий гайд по повторному использованию модалок в проекте.

## Базовый паттерн

- Модалки строим через `@/wrapper/Modal` (`ModalWrapper` + `useModalVisible`).
- Для feature-сценариев используем triple split внутри компонента модалки:
  - `*.connected.tsx` — state/handlers/business wiring
  - `*.screen.tsx` — presentation-only
  - `index.ts` — public API

## `ModalWrapper`: centered content-fit contract

- `withCenter` используется для center-aligned модалок (dialog-style).
- В centered режиме (`withCenter=true`, `bottomSheet=false`) дефолт:
  - `useScrollView=false` (content-fit, без растяжения контейнера на всю высоту).
- Для длинного centered контента:
  - передавать `useScrollView={true}` и проверять прокрутку в fixture/тестах.
- Для bottom-sheet (`bottomSheet=true`) поведение не меняется:
  - `useScrollView` по умолчанию выключен, чтобы не провоцировать nested list конфликты.

## Рекомендуемая структура

- `components/Modal/<FeatureModal>/`
  - `<FeatureModal>.connected.tsx`
  - `<FeatureModal>.screen.tsx`
  - `<FeatureModal>.styles.ts`
  - `<FeatureModal>.types.ts`
  - `<FeatureModal>.fixture.tsx` (если нужен Cosmos)
  - `<FeatureModal>.integration.test.tsx`
  - `index.ts`

## Интеграция в экран

- Открытие/закрытие: `const modal = useModalVisible()`.
- В `connected`-экране рендерим:
  - `<FeatureModal visible={modal.visible} onClose={modal.hide} ... />`
- Триггер открытия:
  - action в header и/или кнопка у низа экрана.

## Текст и локализация

- В `screen` используем `Typography`, не `Text`.
- Дефолтные labels задаём в `connected` через `useLingui` + `t`.

## Переключатели

- Для UI switch в модалках используем `@/components/Molecules/SmoothToggleSwitch`.
- Не использовать системный `Switch` в визуально критичных местах.

## Тестирование

- Integration-тест модалки:
  - выбор значения,
  - переключение toggle,
  - submit (`onPay`/`onClose`).
- Отдельный unit-тест молекулы `SmoothToggleSwitch`:
  - press toggles value,
  - disabled блокирует событие,
  - accessibility state корректный.

## Assets/Utils конвенция (A1)

- Все UI-ассеты фичи (svg/png) кладем централизованно в `@/assets/...`, а не рядом со screen/view.
- Для payment-сценария source of truth:
  - `@/assets/icons/payment/*`
  - `@/assets/icons/index.ts` (re-export).
- Feature-утилиты форматирования/маппинга выносим из `.screen.tsx` в отдельный helper-файл рядом с фичей либо в глобальные `utils`:
  - пример: `PaymentMethodModal.utils.ts` для сумм/plural label.
- В `*.screen.tsx` не держим бизнес-форматирование строк и не делаем `require(...)` локальных картинок.

## Review checklist (A3)

- [ ] В screen/view нет inline-ассетов (`require('./local.png')`, raw svg xml строк).
- [ ] Иконки импортируются только из `@/assets/icons/*` индексов.
- [ ] Форматтеры сумм/плюралов находятся в helper/utils, а не в JSX.
- [ ] Новая модалка использует triple split (`connected/screen/index`) + `ModalWrapper`.

## Draft orchestration (forwardRef)

- Для модалок, где есть черновик формы/выбора, используем `ModalDraftWrapper` + `React.forwardRef`.
- Семантика обязательна:
  - `close` -> только закрыть, данные наверх не отправлять;
  - `submit` -> прогнать guard и только потом отправить payload наверх.
- Типы:
  - `ModalDraftHandle<TDraft>` -> `open/close/reset/submit/getDraft`
  - `ModalGuardResult` -> `{ ok: true } | { ok: false; reason: string }`

Пример:

```tsx
<ModalDraftWrapper<Draft>
  ref={modalRef}
  visible={visible}
  initialDraft={initialDraft}
  onClose={onClose}
  onSubmit={onSubmit}
  guard={guard}
>
  {({ draft, setDraft, close, submit }) => (
    <PaymentMethodModalScreen
      visible={visible}
      selectedMethodId={draft.methodId}
      onClose={close}
      onPay={submit}
      onSelectMethod={(id) => setDraft((prev) => ({ ...prev, methodId: id }))}
    />
  )}
</ModalDraftWrapper>
```

## Migration checklist for new modals

- [ ] Создать `*.types.ts` с `Draft`/`SubmitPayload`.
- [ ] Перевести `*.connected.tsx` на `React.forwardRef`.
- [ ] Подключить `ModalDraftWrapper` и guard-контракт.
- [ ] Вынести агрегацию submit payload на screen-слой.
- [ ] Добавить integration-тесты на `close != submit` и guard fail path.

