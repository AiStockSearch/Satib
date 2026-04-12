# R&D — Modal chrome: `StatusBar` и высота окна (`SearchableListModal` / `ModalWrapper`)

**Дата:** 2026-04-12 · **Статус:** краткое закрытие (follow-up ревью)

## Problem

- **`StatusBar.barStyle`** в **`ModalWrapper`** был зафиксирован как **`bottomSheet ? 'light-content' : 'dark-content'`** без учёта системной темы.
- Высота списка в **`SearchableListModal`** бралась из одноразового **`Dimensions.get('window')`**.

## Options

| # | Подход | Плюсы | Минусы |
|---|--------|-------|--------|
| A | **`useColorScheme()`** для **`barStyle`** (тёмная схема → **`light-content`**, иначе прежняя ветка bottomSheet/fullscreen) | Мало кода, согласуется с типичным контрастом иконок статус-бара | Не читает фактический **`modalSheetCanvasBg`** из Crystal |
| B | Токен темы (**`foregroundOnModal`** / флаг **isDark**) из **`useTheme`** | Ближе к продуктовой палитре | Нужна явная семантика в **`restyleTheme`** и маппинг для обоих режимов модалки |
| C | **`useWindowDimensions()`** вместо **`Dimensions.addEventListener`** | Идиоматично React 18 / RN | Поведение должно совпасть с текущим **`keyboard` + ratio`**; нужна проверка на всех целевых RN |

## Recommendation

- **Принято:** **A** для **`StatusBar`** в рамках данной итерации (быстрый выигрыш, без расширения токенов).
- **Принято:** подписка **`Dimensions.addEventListener('change')`** для **`SearchableListModal`** (явный контроль, без смены хука во всём дереве).

## Follow-up

- Если QA покажет рассинхрон статус-бара и фона шита — перейти к **B** (семантический токен + вариант **`bottomSheet`/`centered`**).
