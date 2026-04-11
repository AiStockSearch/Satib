# R&D: Lingui — смена языка без «реактивных» переводов (real time)

**Date:** 2026-04-11  
**Task:** `lingui-locale-realtime-reactivity` (ad-hoc / UX debt)  
**Status:** final  
**Triggered by:** /rnd (пользовательский запрос: переводы не обновляются при смене языка; идея — глобальный хук)

## Research Question

Почему в приложении Satib при смене локали часть UI остаётся со старыми строками, и достаточно ли «глобального хука» для языка/перевода, чтобы это исправить системно?

## Constraints (non-negotiable)

- Stack: React Native (Expo) + TypeScript; Lingui v5 (`@lingui/core` **5.9.3**, `@lingui/react` **5.9.3**, `@lingui/macro` **5.9.3**).
- Навигация: React Navigation (не Expo Router).
- Текущая связка: singleton `i18n` в `satib/i18n/i18nInstance.ts` (`i18n.load` + `i18n.activate`); обёртка `satib/i18n/LinguiProvider.tsx` (`<I18nProvider i18n={i18n}>`); локаль приложения + SecureStore в `satib/i18n/LanguageContext.tsx` (`setLocale` / `toggleLocale` вызывают `i18n.activate(next)`).
- Порядок провайдеров в `satib/wrapper/AppWrapper.tsx`: **`LanguageProvider` → `LinguiProvider` → …`** — это допустимо: активация идёт на том же инстансе, что отдаётся в `I18nProvider`.
- Существующие ADR про **границу copy** (например `adr-20260406-listing-details-i18n-boundary-options.md` — copy через connected) **не запрещают** реактивность; они про слой, а не про механизм подписки.

## Наблюдения по коду (корневая гипотеза)

У Lingui **один и тот же объект `i18n`** живёт на всём runtime; при `i18n.activate(locale)` меняется **внутреннее состояние** каталога/локали, но **ссылка на объект обычно не меняется**.

В кодовой базе массово встречается паттерн:

```ts
useMemo(() => ({ ... i18n._(t`...`) ... }), [i18n]);
```

и аналоги `useCallback(..., [i18n])` / `useMemo(..., [i18n])` (см. grep: `useHomeCustomText`, `useDetailsCustomText`, `useCreateListingCustomText`, `useReviewsHubFlow`, `CategoryFilters.connected`, `Favorites.connected`, `Payments.connected`, и т.д.).

**Проблема:** при смене языка `useLingui()` инициирует re-render подписчика, но **`useMemo` видит тот же `i18n` по ссылке** → возвращает **кэш с переводами от предыдущей локали**. Визуально «язык не меняется в real time» для всех строк, собранных в таких мемоизированных объектах.

Это сильнее объясняет симптом, чем «сломаны `.po` файлы», хотя отсутствующие переводы (fallback на msgid) могут **маскироваться** под «ничего не изменилось».

## Options

### Option 1 — Исправить зависимости мемоизации: `i18n.locale` (и при необходимости `locale` из `LanguageProvider`)

**Идея:** везде, где в `useMemo` / `useCallback` участвуют вызовы `i18n._(t`…`)` или функции от `i18n`, добавить в массив зависимостей **`i18n.locale`** (или `i18n.locale` + другие релевантные поля, если когда-нибудь появятся).

**Плюсы:** точечно, без лишних remount, соответствует рекомендациям Lingui для React hooks.  
**Минусы:** нужен **аудит репозитория** (много файлов); риск забыть в новом коде без автоматизации.

**Дополнительно:** завести **ESLint**-правило или внутренний helper `useLinguiDeps(): [typeof i18n, string]` возвращающий `[i18n, i18n.locale]`, чтобы снизить когнитивную нагрузку.

### Option 2 — «Глобальный хук» языка + принудительная инвалидация копи-слоя

**Идея:** расширить/обернуть `useLanguage()` + (опционально) тонкий `useLinguiReactiveCopy(buildCopy, [extraDeps])`, который внутри держит `const { i18n } = useLingui()` и **гарантирует** зависимость от `locale` из контекста или `i18n.locale`.

**Плюсы:** единая точка для разработчиков («все тяжёлые VM через этот хук»).  
**Минусы:** **не заменяет** корректные deps в уже существующих `useMemo([i18n])` — без рефакторинга баг остаётся; легко превратить в «второй i18n-слой» с дублированием. Хук сам по себе **не подписывает** компоненты, которые не вызывают `useLingui` / не читают `locale`.

### Option 3 — «Жёсткий» remount дерева: `key={locale}` на `I18nProvider` или крупном поддереве

**Идея:** `<I18nProvider i18n={i18n} key={locale}>…`.

**Плюсы:** гарантированно сбрасывает локальное React-состояние и все мемоизации.  
**Минусы:** дорого по производительности, можно **потерять** ввод/скролл/открытые модалки; плохой UX при каждом переключении. Разумно только как временный spike.

## Trade-offs

| Criterion | Option 1 (`i18n.locale` in deps) | Option 2 (global hook / wrapper) | Option 3 (`key={locale}`) |
|-----------|-----------------------------------|-----------------------------------|----------------------------|
| Security | Нейтрально | Нейтрально | Нейтрально |
| RN / Lingui compatibility | Высокая (канонично для Lingui) | Зависит от дисциплины команды | Высокая, но UX-цена |
| Performance | Лучшая (нет лишних remount) | Лучшая, если не раздувать | Худшая |
| Maintainability | Нужен аудит + правило в ревью / lint | Хорошо как **документированный паттерн**, но не лечит старый код автоматически | Просто, но скрытые регрессы |
| Time to implement | Средне (много правок, зато предсказуемо) | Быстро для новых фич, медленно для legacy | Очень быстро и очень рискованно |

## Рекомендация

**Option 1** — основной путь: системно заменить/дополнить зависимости **`[i18n]` → `[i18n, i18n.locale]`** (достаточно часто **достаточно `i18n.locale`**, если `i18n` не используется иначе в deps) во всех `useMemo` / `useCallback`, где строятся переведённые строки.

**Option 2** — как **дополнение**, не как замена: например небольшой **`useSatibLingui()`** или документированный snippet «deps для копи = `i18n.locale`», плюс 1–2 интеграционных теста: смена `locale` → ожидаемый текст в RNTL.

**Option 3** — не рекомендуется для production; максимум — локальный spike для сравнения.

### По поводу идеи пользователя («глобальный хук»)

Хук **`useLanguage()`** уже даёт **`locale`**. Его можно **явно добавлять в deps** рядом с логикой копи — это эквивалентно привязке к смене языка на уровне React. Но **критично**: подписчик должен **пересчитать** мемо — для этого в deps нужна **меняющаяся величина** (`locale` или `i18n.locale`), а не только стабильный `i18n`.

## Что легко недооценить (чеклист)

1. **`useMemo(..., [i18n])` / `useCallback(..., [i18n])`** — главный технический корень в текущем репо.  
2. **`React.memo` + пропсы-строки:** если родитель не пересобрал строки (из-за п.1), мемо-дочерний компонент не обновится.  
3. **`FlatList` / `SectionList`:** если `renderItem` замкнул старый текст, нужен **`extraData={locale}`** или стабильное обновление `data`/item-ключей при смене языка.  
4. **Кэши React Query / глобальные VM** с уже материализованными строками — не обновятся без зависимости от `locale` в `queryKey` или явного `invalidate`/пересборки select.  
5. **Не-Lingui строки:** константы, бэкенд-копи, `Alert.alert` с литералами — Lingui тут ни при чём.  
6. **Пустые/идентичные переводы в `.po`:** кажется, что «не переключилось»; проверять `locales/*.po` и `compile`.  
7. **Две границы правды:** `LanguageContext.locale` vs `i18n.locale` — при багах порядка инициализации возможен краткий рассинхрон до первого `activate` (см. async `SecureStore` в `LanguageProvider`).

## Impact on RFC / ADR

- **RFC:** при появлении отдельного эпика i18n — раздел «Реактивность / смена языка» + acceptance: «переключение локали обновляет Home/Settings без перезапуска».  
- **ADR:** новый ADR не обязателен до принятия team-wide lint/utility; можно ограничиться записью в `systemPatterns.md` / playbook.  
- **Конфликт с ADR:** **NO** (граница connected vs organism не ломается).

## References

- `satib/i18n/i18nInstance.ts` — singleton + `load`/`activate`  
- `satib/i18n/LanguageContext.tsx` — `setLocale` / `toggleLocale` + `i18n.activate`  
- `satib/i18n/LinguiProvider.tsx` — `I18nProvider`  
- `satib/wrapper/AppWrapper.tsx` — порядок провайдеров  
- Примеры проблемного паттерна: `satib/screens/Home/hooks/useHomeCustomText.ts` (`[i18n]`), grep по `[i18n]` в `satib/**/*.tsx`  
- Lingui docs: reactive updates with `useLingui` + dependency arrays involving **`i18n.locale`**
