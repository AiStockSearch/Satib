# Paid Services Promotion Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Реализовать блок «Как выглядит ваше объявление» на экране `PaidServicesPromotion`: переключатель desktop / mobile / reels, три layout-превью, фабрика VM из `PromotionDraft.services`, футер с мок-текстом прироста просмотров — по спеке `docs/superpowers/specs/2026-04-14-paid-services-promotion-preview-design.md`, визуально по PNG `image-aa1844c2-657f-422e-af09-8d9baec4de8e.png`.

**Architecture:** Чистая фабрика `buildListingPromotionPreviewVm` маппит флаги `urgent` / `priceHighlight` / `colorHighlight` в плоскую `ListingPromotionPreviewVm`. Режим отображения (`PromotionPreviewChannel`) выбирает layout через `switch` в `PaidServicesPromotionPreviewHost`. Мок-листинг — константа. Строки Lingui готовятся в `PaidServicesPromotion.connected.tsx`. Состояние канала: синхронизировать с уже существующим полем `draft.previewChannel` в `PromotionDraft` (dispatch `promotion/set` при смене таба), начальное значение — из `paidServicesFlowInitialState` (`mobile`).

**Tech stack:** React Native (Expo), TypeScript, Lingui (`t` macro в Connected), Restyle (`useTheme<AppRestyleTheme>()`, `StyleSheet.create` + `ms`/`s`/`vs` из `@/utils/scale`), Jest + RNTL, `pnpm --dir satib test`.

**Рекомендация по окружению:** по желанию — отдельный git worktree для изоляции ветки; не обязательно для выполнения плана.

---

## Карта файлов

| Файл | Ответственность |
|------|-----------------|
| `satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types.ts` | `ListingPromotionPreviewVm`, вход фабрики |
| `satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock.ts` | `PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING` (`ImageSourcePropType`, title, price, reels overlay строки) |
| `satib/screens/PaidServicesPromotion/domain/buildListingPromotionPreviewVm.ts` | Фабрика |
| `satib/screens/PaidServicesPromotion/domain/__tests__/buildListingPromotionPreviewVm.test.ts` | Юнит-тесты фабрики |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewModeSwitch/` | Три кнопки режима + `testID` |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewDesktop/` | Горизонтальное превью |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewMobile/` | Вертикальное превью + heart |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewReels/` | Высокое 9:16 + оверлеи |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewFooter/` | Плашка прироста просмотров |
| `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost/` | `switch (mode)` между тремя layout |
| `satib/screens/PaidServicesPromotion/types.ts` | Расширить `PaidServicesPromotionViewProps` |
| `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx` | Сборка секции превью |
| `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx` | `previewVm`, режим, dispatch, i18n |
| `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx` | Проверки новых пропсов / смены канала |
| `satib/locales/*.po` / `*.json` / `*.js` | После `pnpm --dir satib lingui extract && pnpm --dir satib lingui compile` (или скрипты проекта) |

Цвета превью: по возможности использовать существующие ключи `AppRestyleTheme` (`highlightPrimary`, `borderSubtle`, `promotionWashUrgent`, `homeOfferGridPricePillInk`, `foregroundRegular`, `backgroundSurface`). Новые ключи в `restyleTheme.ts` — только если без них нельзя собрать макет без «магических» HEX в компонентах.

---

### Task 1: Типы и мок-листинг

**Files:**

- Create: `satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types.ts`
- Create: `satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock.ts`

- [ ] **Step 1: Добавить типы**

Создайте `paidServicesPromotionPreview.types.ts`:

```typescript
import type { ImageSourcePropType } from 'react-native';

import type { PromotionServiceFlags } from '@/screens/PaidServices/domain/promotionDraft';

export type ListingPromotionPreviewPricePresentation = 'plain' | 'pill';

export type ListingPromotionPreviewCardFrame = 'default' | 'emphasized';

export type ListingPromotionPreviewVm = {
  showUrgentBadge: boolean;
  pricePresentation: ListingPromotionPreviewPricePresentation;
  cardFrame: ListingPromotionPreviewCardFrame;
};

export type BuildListingPromotionPreviewVmInput = {
  services: Pick<
    PromotionServiceFlags,
    'urgent' | 'priceHighlight' | 'colorHighlight'
  >;
};
```

- [ ] **Step 2: Добавить мок-листинг**

Создайте `paidServicesPromotionPreviewMock.ts`:

```typescript
import type { ImageSourcePropType } from 'react-native';

export type PaidServicesPromotionPreviewMockListing = {
  image: ImageSourcePropType;
  title: string;
  priceLabel: string;
  reelsUsername: string;
  reelsDateLabel: string;
  reelsDescription: string;
  reelsLikeCount: string;
  reelsCommentCount: string;
};

export const PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING: PaidServicesPromotionPreviewMockListing =
  {
    image: require('@/assets/images/values/image-1.png'),
    title: 'Монитор LG 24MK400H—24", Full HD, как новый',
    priceLabel: '278 878 сум',
    reelsUsername: '@yourname',
    reelsDateLabel: '8 января',
    reelsDescription: 'Монитор LG 24MK400H-B 24", Full HD, как новый',
    reelsLikeCount: '158',
    reelsCommentCount: '32',
  };
```

Если `require('@/assets/...')` в satib не резолвится, замените на относительный путь от файла, например `require('../../../assets/images/values/image-1.png')`, и зафиксируйте рабочий импорт одним локальным прогоном Metro.

- [ ] **Step 3: Commit**

```bash
git add satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types.ts \
  satib/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock.ts
git commit -m "feat(paid-services): add promotion preview domain types and mock listing"
```

---

### Task 2: Фабрика + юнит-тесты (TDD)

**Files:**

- Create: `satib/screens/PaidServicesPromotion/domain/buildListingPromotionPreviewVm.ts`
- Create: `satib/screens/PaidServicesPromotion/domain/__tests__/buildListingPromotionPreviewVm.test.ts`

- [ ] **Step 1: Написать падающий тест**

Создайте `buildListingPromotionPreviewVm.test.ts`:

```typescript
import { buildListingPromotionPreviewVm } from '../buildListingPromotionPreviewVm';

describe('buildListingPromotionPreviewVm', () => {
  it('maps urgent + priceHighlight like PNG cards 1/3', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: true, priceHighlight: true, colorHighlight: false },
      }),
    ).toEqual({
      showUrgentBadge: true,
      pricePresentation: 'pill',
      cardFrame: 'default',
    });
  });

  it('maps colorHighlight without urgent like PNG cards 2/4', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: false, priceHighlight: false, colorHighlight: true },
      }),
    ).toEqual({
      showUrgentBadge: false,
      pricePresentation: 'plain',
      cardFrame: 'emphasized',
    });
  });

  it('maps colorHighlight + priceHighlight + urgent (all on)', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: true, priceHighlight: true, colorHighlight: true },
      }),
    ).toEqual({
      showUrgentBadge: true,
      pricePresentation: 'pill',
      cardFrame: 'emphasized',
    });
  });

  it('maps all off', () => {
    expect(
      buildListingPromotionPreviewVm({
        services: { urgent: false, priceHighlight: false, colorHighlight: false },
      }),
    ).toEqual({
      showUrgentBadge: false,
      pricePresentation: 'plain',
      cardFrame: 'default',
    });
  });
});
```

- [ ] **Step 2: Запустить тест — ожидаем FAIL**

```bash
pnpm --dir satib test -- satib/screens/PaidServicesPromotion/domain/__tests__/buildListingPromotionPreviewVm.test.ts
```

Ожидаемо: `Cannot find module '../buildListingPromotionPreviewVm'` или аналог.

- [ ] **Step 3: Минимальная реализация**

Создайте `buildListingPromotionPreviewVm.ts`:

```typescript
import type {
  BuildListingPromotionPreviewVmInput,
  ListingPromotionPreviewVm,
} from './paidServicesPromotionPreview.types';

export function buildListingPromotionPreviewVm(
  input: BuildListingPromotionPreviewVmInput,
): ListingPromotionPreviewVm {
  const { urgent, priceHighlight, colorHighlight } = input.services;
  return {
    showUrgentBadge: urgent,
    pricePresentation: priceHighlight ? 'pill' : 'plain',
    cardFrame: colorHighlight ? 'emphasized' : 'default',
  };
}
```

- [ ] **Step 4: Запустить тест — ожидаем PASS**

```bash
pnpm --dir satib test -- satib/screens/PaidServicesPromotion/domain/__tests__/buildListingPromotionPreviewVm.test.ts
```

- [ ] **Step 5: Commit**

```bash
git add satib/screens/PaidServicesPromotion/domain/buildListingPromotionPreviewVm.ts \
  satib/screens/PaidServicesPromotion/domain/__tests__/buildListingPromotionPreviewVm.test.ts
git commit -m "feat(paid-services): add listing promotion preview VM factory"
```

---

### Task 3: Переключатель режима превью

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewModeSwitch/PaidServicesPromotionPreviewModeSwitch.tsx`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewModeSwitch/PaidServicesPromotionPreviewModeSwitch.styles.ts`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewModeSwitch/index.ts`

- [ ] **Step 1: Стили**

`PaidServicesPromotionPreviewModeSwitch.styles.ts` — `StyleSheet.create`: ряд `flexDirection: 'row'`, `gap` через `s(8)`, кнопка квадрат `width`/`height` `ms(40)`, `borderRadius` `ms(10)`, активная обводка `borderWidth: 1` цветом из темы (передавать цвета пропсами из компонента после `useTheme`, не импортировать HEX в styles-файл: вынесите числовые токены в аргумент `createThemedStyles(colors)` или формируйте второй `StyleSheet.create` в `useMemo` в `.tsx` рядом с паттерном экрана).

- [ ] **Step 2: Компонент**

Пропсы:

```typescript
import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';

export type PaidServicesPromotionPreviewModeSwitchProps = {
  value: PromotionPreviewChannel;
  onChange: (next: PromotionPreviewChannel) => void;
  desktopAccessibilityLabel: string;
  mobileAccessibilityLabel: string;
  reelsAccessibilityLabel: string;
};
```

`testID`: корень `paid-services-promotion-preview-mode-switch`; кнопки `paid-services-promotion-preview-mode-desktop`, `...-mobile`, `...-reels`.

Иконки: три компактных `SvgXml` (монитор / телефон / play+камера) в отдельном файле рядом, например `previewModeGlyphs.tsx`, viewBox 24×24, stroke/fill через `currentColor` и `color={theme.colors.foregroundRegular}` / активный `highlightPrimary`.

- [ ] **Step 3: Commit**

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewModeSwitch
git commit -m "feat(paid-services): add promotion preview mode switch"
```

---

### Task 4: Layout Desktop

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewDesktop/PaidServicesPromotionPreviewDesktop.tsx`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewDesktop/PaidServicesPromotionPreviewDesktop.styles.ts`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewDesktop/index.ts`

Поведение по PNG: горизонтальный ряд — слева квадратное изображение (`Image` `resizeMode="cover"`), справа колонка: заголовок (при `cardFrame === 'emphasized'` цвет `highlightPrimary`, иначе `foregroundRegular`), цена (`View` с фоном «pill» при `pricePresentation === 'pill'` — фон `promotionWashUrgent` или `color-bg-fill-caution-secondary` через токен темы, текст `homeOfferGridPricePillInk`), 2–3 серые полоски-плейсхолдера (`View` фиксированной высоты `vs(6)`, `backgroundColor: colors.backgroundSubdued`, `borderRadius`). Бейдж «Срочное»: если `showUrgentBadge`, абсолютное позиционирование над картинкой, жёлтый фон из темы, текст и ⚡ — строки пропсами `urgentBadgeLabel` из Connected.

`testID`: `paid-services-promotion-preview-desktop`.

- [ ] **Step 1: Реализация + commit**

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewDesktop
git commit -m "feat(paid-services): add promotion preview desktop layout"
```

---

### Task 5: Layout Mobile

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewMobile/` (аналогично Desktop)

Вертикальная колонка: сверху изображение с оверлеем бейджа; снизу ряд цена + иконка избранного (outline heart, `react-native-svg` или существующий glyph проекта); заголовок с тем же правилом `cardFrame`.

`testID`: `paid-services-promotion-preview-mobile`.

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewMobile
git commit -m "feat(paid-services): add promotion preview mobile layout"
```

---

### Task 6: Layout Reels

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewReels/`

Контейнер с `aspectRatio: 9 / 16` (или фиксированная высота от ширины экрана минус padding), `borderRadius`, `overflow: 'hidden'`. Фон — `Image` full bleed. Справа вертикальный столбец иконок (heart / comment / share) белым цветом + цифры из мока. Снизу слева: круг-аватар (заглушка `View` круг), `reelsUsername`, `reelsDateLabel`, описание. Оверлей **всегда** в режиме reels (независимо от `draft.services.reels`), по спеке.

Пропсы: `listing` из мока + строки для оверлея уже локализованные из Connected.

`testID`: `paid-services-promotion-preview-reels`.

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewReels
git commit -m "feat(paid-services): add promotion preview reels layout"
```

---

### Task 7: Footer прироста просмотров

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewFooter/`

Пропсы: `message: string` (полная строка из Connected, например `Прирост просмотров ~7–21 раз`), опционально `testID='paid-services-promotion-preview-growth-footer'`.

Горизонтальный ряд: маленькая иконка графика (SvgXml 20×20) + `Typography`.

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewFooter
git commit -m "feat(paid-services): add promotion preview growth footer"
```

---

### Task 8: Host + `switch`

**Files:**

- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost/PaidServicesPromotionPreviewHost.tsx`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost/PaidServicesPromotionPreviewHost.styles.ts`
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost/index.ts`

Пропсы: объедините то, что нужно каждому дочернему layout + `mode: PromotionPreviewChannel` + `vm: ListingPromotionPreviewVm` + `listing: PaidServicesPromotionPreviewMockListing` + все локализованные строки (бейдж, подписи reels).

```tsx
import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';
// imports of three layouts ...

function assertNever(x: never): never {
  throw new Error(`unexpected preview mode: ${String(x)}`);
}

export function PaidServicesPromotionPreviewHost(
  props: PaidServicesPromotionPreviewHostProps,
) {
  switch (props.mode) {
    case 'desktop':
      return <PaidServicesPromotionPreviewDesktop {...props.desktop} />;
    case 'mobile':
      return <PaidServicesPromotionPreviewMobile {...props.mobile} />;
    case 'reels':
      return <PaidServicesPromotionPreviewReels {...props.reels} />;
    default:
      return assertNever(props.mode);
  }
}
```

Обёртка задаёт минимальную высоту для desktop/mobile (например `minHeight: vs(148)` как сейчас) и для reels — большую (`minHeight` от `aspectRatio`).

`testID` корня: `paid-services-promotion-preview-host`.

- [ ] **Step 1: RNTL smoke (опционально но желательно)**

Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost/PaidServicesPromotionPreviewHost.test.tsx`

Обернуть в `ThemeProvider` из `@shopify/restyle` с `appRestyleThemeLight` (как в других тестах satib). Рендер с `mode="desktop"`, затем смена на `mobile` через `rerender`, проверка наличия `getByTestId('paid-services-promotion-preview-desktop')` / `...-mobile`.

- [ ] **Step 2: Commit**

```bash
git add satib/screens/PaidServicesPromotion/components/PaidServicesPromotionPreviewHost
git commit -m "feat(paid-services): add promotion preview host switch"
```

---

### Task 9: View props + Screen

**Files:**

- Modify: `satib/screens/PaidServicesPromotion/types.ts`
- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx`

Добавьте в `PaidServicesPromotionViewProps`:

```typescript
import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';
import type { ListingPromotionPreviewVm } from './domain/paidServicesPromotionPreview.types';
import type { PaidServicesPromotionPreviewMockListing } from './domain/paidServicesPromotionPreviewMock';

export type PaidServicesPromotionPreviewCopy = {
  previewSectionTitle: string;
  urgentBadgeLabel: string;
  growthFooterMessage: string;
  reelsLikeAccessibilityLabel: string;
  reelsCommentAccessibilityLabel: string;
  reelsShareAccessibilityLabel: string;
};

// внутри PaidServicesPromotionViewProps:
  previewCopy: PaidServicesPromotionPreviewCopy;
  previewMode: PromotionPreviewChannel;
  previewVm: ListingPromotionPreviewVm;
  previewListing: PaidServicesPromotionPreviewMockListing;
  onChangePreviewMode: (mode: PromotionPreviewChannel) => void;
```

В `PaidServicesPromotion.screen.tsx` замените пустой `<View style={[styles.preview, themed.card]} />` на:

- `Typography` заголовка: `props.previewCopy.previewSectionTitle` (уже не `previewTitle` — либо переименуйте проп в `previewSectionTitle` только для этой секции, либо оставьте `previewTitle` но прокидывайте строку «Как выглядит ваше объявление» из Connected).
- `PaidServicesPromotionPreviewModeSwitch`
- `PaidServicesPromotionPreviewHost`
- `PaidServicesPromotionPreviewFooter`

Удалите/подгоните `styles.preview`, если высота теперь задаётся Host.

- [ ] **Step 1: Commit**

```bash
git add satib/screens/PaidServicesPromotion/types.ts \
  satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx
git commit -m "feat(paid-services): wire promotion preview section into promotion screen"
```

---

### Task 10: Connected — VM, i18n, dispatch канала

**Files:**

- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx`

- [ ] **Step 1: Импорты и мемоизация**

```typescript
import { useCallback, useMemo, useState } from 'react';
import { buildListingPromotionPreviewVm } from './domain/buildListingPromotionPreviewVm';
import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from './domain/paidServicesPromotionPreviewMock';
import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';
```

Инициализация режима:

```typescript
const [previewMode, setPreviewMode] = useState<PromotionPreviewChannel>(
  () => draft.previewChannel,
);
```

Синхронизация при смене draft снаружи (редко): `useEffect(() => { setPreviewMode(draft.previewChannel); }, [draft.previewChannel]);`

- [ ] **Step 2: Колбэк смены режима с записью в flow**

```typescript
const onChangePreviewMode = useCallback(
  (mode: PromotionPreviewChannel) => {
    setPreviewMode(mode);
    dispatch({
      type: 'promotion/set',
      payload: { ...draft, previewChannel: mode },
    });
  },
  [dispatch, draft],
);
```

Важно: внутри `useCallback` используйте актуальный `draft` из замыкания хука рендера (как остальные хендлеры экрана), чтобы не затереть другие поля.

- [ ] **Step 3: previewVm и строки**

```typescript
const previewVm = useMemo(
  () =>
    buildListingPromotionPreviewVm({
      services: {
        urgent: draft.services.urgent,
        priceHighlight: draft.services.priceHighlight,
        colorHighlight: draft.services.colorHighlight,
      },
    }),
  [
    draft.services.colorHighlight,
    draft.services.priceHighlight,
    draft.services.urgent,
  ],
);

const previewCopy = useMemo(
  () => ({
    previewSectionTitle: i18n._(t`Как выглядит ваше объявление`),
    urgentBadgeLabel: i18n._(t`Срочное`),
    growthFooterMessage: i18n._(t`Прирост просмотров ~7–21 раз`),
    reelsLikeAccessibilityLabel: i18n._(t`Лайки`),
    reelsCommentAccessibilityLabel: i18n._(t`Комментарии`),
    reelsShareAccessibilityLabel: i18n._(t`Поделиться`),
  }),
  [i18n],
);
```

Прокиньте в `viewProps`: `previewMode`, `onChangePreviewMode`, `previewVm`, `previewListing: PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING`, `previewCopy`. Удалите устаревший `previewTitle`, если экран перешёл на `previewCopy.previewSectionTitle`.

- [ ] **Step 4: Lingui**

```bash
pnpm --dir satib lingui extract
pnpm --dir satib lingui compile
```

(Если в проекте другие имена скриптов — см. `satib/package.json`.)

- [ ] **Step 5: Commit**

```bash
git add satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx satib/locales
git commit -m "feat(paid-services): connect promotion preview VM and preview channel"
```

---

### Task 11: Обновить connected-тесты

**Files:**

- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx`

- [ ] **Step 1: Проверки новых полей**

После первого `renderPromotion()`:

```typescript
expect(capturedProps?.previewCopy.previewSectionTitle).toBeTruthy();
expect(capturedProps?.previewVm).toEqual(
  expect.objectContaining({
    showUrgentBadge: false,
    pricePresentation: 'plain',
    cardFrame: 'default',
  }),
);
```

- [ ] **Step 2: Смена режима**

```typescript
act(() => {
  capturedProps?.onChangePreviewMode('desktop');
});
expect(capturedProps?.previewMode).toBe('desktop');
```

(Если мок `PaidServicesFlowProvider` не обновляет `draft.previewChannel` автоматически, проверяйте только локальный проп `previewMode`; при необходимости расширьте тестовый provider.)

- [ ] **Step 3: Запуск**

```bash
pnpm --dir satib test -- satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx
```

- [ ] **Step 4: Commit**

```bash
git add satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx
git commit -m "test(paid-services): cover promotion preview connected props"
```

---

### Task 12: Финальная верификация

- [ ] **Step 1: Полный прогон тестов satib**

```bash
pnpm --dir satib test
```

Ожидаемо: все зелёные.

- [ ] **Step 2: Ручная проверка в симуляторе**

Запустить экран «Продвижение», переключить три режима, включить/выключить «Срочное», «Выделить цену», «Цветное выделение» — сверить с PNG.

- [ ] **Step 3: Commit** (если были правки пиксель-подгонки)

```bash
git add -A
git commit -m "fix(paid-services): tune promotion preview spacing to PNG"
```

---

## Self-review (план vs спека)

| Требование спеки | Задача плана |
|------------------|--------------|
| Три режима + `switch` | Task 8 |
| Фабрика VM из флагов | Task 2 |
| Мок-объявление | Task 1 |
| Заголовок «Как выглядит…» | Task 10 |
| Футер прироста | Task 7 |
| Reels оверлей не зависит от услуги reels | Task 6, текст спеки |
| Lingui в Connected | Task 10 |
| StyleSheet, testID | Tasks 3–9 |
| Юнит фабрики + RNTL | Tasks 2, 8, 11 |
| Токены темы | Tasks 4–7, вступление карты файлов |

**Placeholder scan:** нет TBD/TODO в плане.  
**Консистентность имён:** `PromotionPreviewChannel`, `ListingPromotionPreviewVm`, `previewMode` согласованы с `promotionDraft.ts`.

---

**План сохранён в** `docs/superpowers/plans/2026-04-14-paid-services-promotion-preview.md`.

**Два варианта выполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами, быстрые итерации. **Обязательный суб-скилл:** `superpowers:subagent-driven-development`.

2. **Inline Execution** — выполнять задачи в этой сессии пакетами с чекпоинтами для ревью. **Обязательный суб-скилл:** `superpowers:executing-plans`.

Какой вариант выбираете?
