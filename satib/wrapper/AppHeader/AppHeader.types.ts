import type { ComponentProps, ReactNode } from 'react';
import { SymbolView } from 'expo-symbols';

export type AppHeaderSymbolName = ComponentProps<typeof SymbolView>['name'];

export type AppHeaderActionIconParams = {
  tintColor: string;
  pressed: boolean;
  size: number;
};

type AppHeaderActionCommon = {
  key: string;
  accessibilityLabel: string;
  onPress: () => void;
  /** Переопределение цвета глифа (иначе — общий `iconTint` у правых кнопок). */
  iconTint?: string;
  /** Точка уведомления или число (например, активных фильтров). */
  badge?: 'dot' | number;
  /** Для RNTL / Maestro (`tapOn` по id). */
  testID?: string;
};

/** Либо SF Symbol (`icon`), либо свой глиф (`renderIcon`), например SvgXml для кроссплатформенности. */
export type AppHeaderAction =
  | (AppHeaderActionCommon & { icon: AppHeaderSymbolName; renderIcon?: undefined })
  | (AppHeaderActionCommon & {
      renderIcon: (params: AppHeaderActionIconParams) => ReactNode;
      icon?: undefined;
    });

export type AppHeaderMode = 'title' | 'search';

/** `listing` — хром как у листинга (поиск / детали); визуально совпадает с `light` для токенов строки. */
export type AppHeaderVariant = 'transparent' | 'light' | 'dark' | 'listing';

export type AppHeaderProps = {
  mode?: AppHeaderMode;
  /** Фон полосы хедера (override семантики `variant`, напр. `listingDetailsSurface` на детали). */
  backgroundColor?: string;
  /** Цвет глифов на плитках «назад» / правых экшенов (override для контраста к подложке). */
  actionGlyphTint?: string;
  withoutInsets?: boolean;
  variant?: AppHeaderVariant;
  title: string;
  description?: string;
  /** Режим title + listing-центр: нажатие на заголовок (например переход на объявление из чата). */
  onPressTitle?: () => void;
  /** a11y для `onPressTitle` (например «Открыть объявление»). */
  titlePressAccessibilityLabel?: string;
  /** RNTL / Maestro для нажимаемого заголовка. */
  titlePressTestID?: string;
  /** RNTL для текста заголовка в режиме `title` (центр). */
  titleTestID?: string;
  canGoBack?: boolean;
  /** RNTL / Maestro для кнопки «назад». */
  backButtonTestID?: string;
  onPressBack?: () => void;
  rightActions?: AppHeaderAction[];
  searchQuery?: string;
  goBack?: boolean;
  onChangeSearchQuery?: (value: string) => void;
  onSubmitSearchQuery?: (value: string) => void;
  searchPlaceholder?: string;
  /** Меню/фильтры в правой части поля поиска (иконка «гамбургер»). */
  onPressSearchMenu?: () => void;
  searchMenuAccessibilityLabel?: string;
  testID?: string;
  /** Режим поиска: `testID` для `TextInput`. */
  searchInputTestID?: string;
  /** Режим поиска: `testID` для кнопки меню в поле. */
  searchMenuButtonTestID?: string;
  /** Режим поиска: фон поля ввода (плитка). По умолчанию — токен темы `searchFieldBg`. */
  searchFieldBackgroundColor?: string;
  /** Режим поиска: цвет иконок поиска/меню и placeholder. По умолчанию — `searchPlaceholder` темы. */
  searchChromeColor?: string;
  /** Режим поиска: фон квадратных кнопок справа. По умолчанию — как у поля или белый. */
  searchRightActionTileBackgroundColor?: string;
  /**
   * Пресет визуала поиска как в макете главной (375): ряд 40dp, поле и кнопка 40×40, r=5, отступы 16 и зазор 5.
   * Остальные экраны оставляют `default`.
   */
  searchChromeLayout?: 'default' | 'home';
};
