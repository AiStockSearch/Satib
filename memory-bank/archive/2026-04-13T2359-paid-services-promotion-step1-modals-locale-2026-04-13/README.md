# TASK ARCHIVE: paid-services-promotion-step1-modals-locale-2026-04-13

## METADATA

- Task ID: `paid-services-promotion-step1-modals-locale-2026-04-13`
- Date: 2026-04-13
- Complexity: Level 2
- Archive path: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/`

## SUMMARY

На шаге **PaidServicesPromotion** реализован выбор длительности «поднятие в топ» через **`TopDaysModal`** (React Native **`Modal`**, нижний лист с карточками). Каталог пакетов (**дни + цена первого дня**) вынесен в домен **`promotionDraft`** (`PAID_SERVICES_TOP_DAY_OPTIONS`). Модалка открывается **только** по тапу на строку «Количество дней», не при включении тумблера. При закрытии без выбора сбрасывается **`pendingTopDays`**, чтобы не расходилась подсветка с **`draft.top.days`**. Обновлены каталоги **Lingui**; добавлены/расширены тесты **Jest + RNTL**.

## PROBLEM

Нужен продуктовый UX выбора пакета дней «в топ» с ценой первого дня, предсказуемое наложение UI поверх таббара, валидация шага «Далее» и отсутствие рассинхрона preview-состояния и черновика.

## REQUIREMENTS

- Шесть вариантов дней с отображаемой ценой первого дня (до контракта API — мок в домене).
- Один тап по карточке — применить дни и закрыть модалку.
- Не открывать модалку при включении тумблера «Поднятие в топ»; только по строке «Количество дней».
- Локализация строк VM в connected-слое.
- Тесты домена, модалки и connected-сценариев (открыть / выбрать / закрыть без выбора).

## IMPLEMENTATION

- `satib/screens/PaidServices/domain/promotionDraft.ts` — `PAID_SERVICES_TOP_DAY_OPTIONS`, `PAID_SERVICES_TOP_DAY_CHOICES`, валидация готовности к «Далее».
- `satib/screens/PaidServicesPromotion/components/TopDaysModal.tsx` — UI модалки, `testID` на scrim и закрытие.
- `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx` — сборка опций (Lingui), `onPickTopDays`, `onCloseTopDaysModal` с `setPendingTopDays(undefined)`.
- `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx` — проводка props, строка дней с chevron.
- `satib/locales/*.json` — строки для новых msgid (en + interim kk/tg/uz по политике задачи).
- Связанные планы: `docs/superpowers/plans/2026-04-13-paid-services-promotion-top-days-hardening.md`, `docs/superpowers/plans/2026-04-13-paid-services-promotion-services-card.md`.

## TESTING

- Команда: `pnpm --dir satib test -- promotionDraft.test TopDaysModal.test PaidServicesPromotion.connected.test --watchAll=false`
- Результат перед архивом: **3** suites, **14** tests — **PASS**.
- Файлы: `satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts`, `satib/screens/PaidServicesPromotion/components/TopDaysModal.test.tsx`, `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx`.

## LESSONS LEARNED

- Для `pending` + `draft` обязателен сброс preview при dismiss модалки.
- Для закрытия по scrim и по кнопке — разные `testID` и отдельные тесты.

## IMPACT

- Пользователь выбирает длительность продвижения в топ с прозрачной ценой первого дня (мок до API).
- Снижен риск UX-бага с «залипшей» подсветкой выбора в модалке.
- Заложена замена мок-каталога на ответ API без смены паттерна модалки.

## RELATED FLOW

- При появлении записей в `memory-bank/flows/aggregated-issues.md` по paid-services — связать отдельным эпиком; в этом архиве не блокирующие follow-up.

## REFERENCES

- Reflection snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/reflection-paid-services-promotion-step1-modals-locale-2026-04-13.md`
- ADR snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/adr-20260413-paid-services-promotion-top-days-modal-and-options-snapshot.md`
- R&D snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/rnd-paid-services-promotion-top-days-modal-stacking-2026-04-13-snapshot.md`
- Cursor proposal snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/cursor-update-proposal-paid-services-promotion-step1-modals-locale-2026-04-13-snapshot.md`
- Tasks snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/tasks-2026-04-13-paid-services-promotion-step1-modals-locale-2026-04-13.md`
- Progress snapshot: `memory-bank/archive/2026-04-13T2359-paid-services-promotion-step1-modals-locale-2026-04-13/progress-2026-04-13-paid-services-promotion-step1-modals-locale-2026-04-13.md`
- Канон (неизменяемые пути в репозитории): `memory-bank/reflection/reflection-paid-services-promotion-step1-modals-locale-2026-04-13.md`, `memory-bank/decisions/adr-20260413-paid-services-promotion-top-days-modal-and-options.md`, `memory-bank/creative/rnd-paid-services-promotion-top-days-modal-stacking-2026-04-13.md`
