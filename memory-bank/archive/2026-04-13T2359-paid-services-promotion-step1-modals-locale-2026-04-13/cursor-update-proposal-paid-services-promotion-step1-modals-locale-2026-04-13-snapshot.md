# Cursor Update Proposal — `paid-services-promotion-step1-modals-locale-2026-04-13`

## New Rules Recommended

- **Modal pickers (single-select):** если есть **draft + pending preview** для одного поля, при **dismiss без подтверждения** явно сбрасывать preview-state (`pending` / `temp`), иначе подсветка в модалке расходится с `draft`. Добавить в чеклист `/agent check` для flow-экранов с `Modal`.
- **Lingui bulk fill:** при закрытии задачи с новыми строками фиксировать в PR-описании политику **en = перевод**, **прочие локали = interim copy ru** или обязательный MT-pass — чтобы не путать с «готовым» продуктом.

## Template Improvements

- **Screen template / playbook:** короткий блок «**Select sheet**»: `Modal` + `onPick` + `onClose` + сброс pending» со ссылкой на `TopDaysModal` как референс.
- **Jest:** для модалок с двумя способами закрытия — шаблон двух тестов (`backdrop` + `close control`), не один с вводящим в заблуждение названием.

## Discovered Patterns

- **Домен-first каталоги** (`PAID_SERVICES_TOP_DAY_OPTIONS`) как единая точка для и **валидации**, и **построения VM** опций модалки.
- **RN `Modal`** предпочтительнее in-tree absolute overlay для выбора, который должен перекрыть **глобальный** chrome (tabs).

## Fixes Needed

- В **`carelink-playbook`** или **`systemPatterns`**: одна строка про **Modal vs absolute** для bottom pickers (когда что выбирать).
- Правило **«не открывать модалку на toggle без явного продуктового решения»** — зафиксировать как UX-паттерн для optional deep settings (опционально в product one-pager, не обязательно в `.cursor`).

## Tool Recommendations

- Нет новых инструментов; сохранить **`pnpm --dir satib exec lingui extract && compile`** в CI-памятке для PR с новыми `t`/`Trans`.
