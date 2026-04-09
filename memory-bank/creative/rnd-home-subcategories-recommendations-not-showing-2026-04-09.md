# R&D: HomeSubcategories — почему “рекомендации объявлений” не отображаются

**Date:** 2026-04-09  
**Task:** `home-subcategories-ads-display-2026-04-09` (follow-up)  
**Status:** final  
**Triggered by:** `/rnd`

## Research Question
Почему на экране категории `HomeSubcategories` блок “Рекомендации” визуально **не появляется**, даже когда пользователь ожидает увидеть хотя бы empty-state/подсказку?

## Constraints (non-negotiable)
- Экран `HomeSubcategories` — блоковый (SectionList) и использует resilient-shell для каждого блока.
- При наличии субкатегорий (`vm.categories.length > 0`) глобальный overlay `isAllEmpty` **не срабатывает**, даже если рекламные блоки пустые.
- Блоки должны оставаться детерминированными: loading/error/empty политики должны быть явными и тестируемыми.
- UX не должен выглядеть как “пустое место без объяснения”.

## Findings (as-is behavior)
### 1) “Рекомендации” реально рендерятся через resilient-shell и **скрываются при empty**
- Рендер рекомендаций на `HomeSubcategories` идёт как `kind='recommendations'` через `createResilientShellRenderer(...)`.
- `ResilientBlockShell` по умолчанию имеет `emptyPolicy='hide'`.
- В `HomeBlocksRenderers` для рекомендаций пробрасывается `status.isEmpty = status.recommendations.isEmpty`.
- В `useHomeAdsData` (scoped) `status.recommendations.isEmpty = !adsLoading && recommendationsItems.length === 0`.

**Итог:** когда список пустой, resilient-shell возвращает `null`, и блок **вообще не попадает в дерево** → пользователь видит только блок субкатегорий, а ниже — “ничего”.

### 2) Даже если рендерить контент “как есть”, текущий empty-copy компонента не подходит
`HomeRecommendationsGrid` имеет дефолтные тексты empty-state:
- `emptyText = "У вас пока нет избранных"`
- `emptyDescription = "Здесь будут отображаться объявления, которые вам могут понравиться"`

Для `HomeSubcategories` это вводит в заблуждение: это не избранное.

## Options

### Option 1 — Оставить как есть (empty → hide)
**Sketch:** ничего не менять, “рекомендации” появляются только при наличии `recommendationsItems.length > 0`.

**Плюсы**
- Минимум шума на экране.
- Нет новых copy/дизайн решений.

**Минусы**
- UX “дыра”: при пустой выдаче — **пустое место без объяснения**.
- Пользователь воспринимает это как баг (“не отображается”).

### Option 2 — Для `HomeSubcategories` показывать empty-state именно в блоке рекомендаций (recommended)
**Sketch:**
- В `createResilientShellRenderer` для блока `recommendations` задать `emptyPolicy: 'render'`.
- Передать `renderEmpty`, который показывает корректный empty-state для категории:
  - заголовок “Рекомендации” (или “Объявления в категории”),
  - текст “Пока нет объявлений в этой категории”,
  - опционально CTA “Изменить фильтры / Поиск”.

**Плюсы**
- Пользователь получает объяснение, почему “пусто”.
- Политика пустого состояния локализована в одном блоке (predictable).
- Хорошо тестируется: snapshot по `testID='home-subcategories-block-recommendations-empty'`.

**Минусы**
- Нужны новые copy-строки (Lingui) и, возможно, согласование текста.

### Option 3 — Не скрывать блок при empty, а всегда рендерить `HomeRecommendationsGrid` и доверить ему empty UI
**Sketch:**
- В status для recommendations выставлять `isEmpty: false`, чтобы shell не скрывал.
- `HomeRecommendationsGrid` сам покажет empty state по `items.length === 0`.

**Плюсы**
- Меньше кода в shell (не нужен `renderEmpty`).

**Минусы**
- Неподходящий default copy (“нет избранных”) — всё равно нужно прокидывать `emptyText/emptyDescription`.
- Размывает контракт: `isEmpty` перестаёт значить “пусто” и начинает значить “скрывать или нет”.

## Trade-offs

| Criterion | Option 1: hide | Option 2: render empty | Option 3: always render grid |
|---|---:|---:|---:|
| UX понятность | low | **high** | medium |
| Объём изменений | low | medium | low-medium |
| Риск регрессий | low | medium | medium |
| Тестируемость | medium | **high** | medium |
| Качество copy | n/a | **high** | medium |

## Recommendation
**Option 2** — рекомендован.

Причина: он сохраняет семантику resilient-shell (empty действительно empty), при этом убирает “немую пустоту” и позволяет дать правильные тексты именно для `HomeSubcategories`.

## Concrete next steps (to /plan → /build)
- `satib/screens/HomeSubcategories/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx`
  - для `recommendations`: `emptyPolicy: 'render'`
  - `renderEmpty`: UI блока empty-state (или через `HomeRecommendationsGrid` с правильными `emptyText/emptyDescription`)
- `satib/screens/HomeSubcategories/hooks/useHomeCustomText.ts`
  - добавить строки для empty-state рекомендаций на экране категории
- Tests (RNTL):
  - при `vm.categories.length > 0` и `recommendationsItems=[]` блок recommendations не должен исчезать; должен показывать empty-state с правильным текстом

## References
- `satib/screens/HomeSubcategories/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx` (recommendations block uses `ResilientBlockShell`)
- `satib/components/Organisms/ResilientBlockShell/ResilientBlockShell.tsx` (default `emptyPolicy='hide'`)
- `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` (`status.recommendations.isEmpty`)
- `satib/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.tsx` (current empty copy defaults)

