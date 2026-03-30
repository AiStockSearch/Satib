import type { ComponentProps } from 'react';
import { SymbolView } from 'expo-symbols';

export type AppHeaderSymbolName = ComponentProps<typeof SymbolView>['name'];

export type AppHeaderAction = {
  key: string;
  accessibilityLabel: string;
  icon: AppHeaderSymbolName;
  onPress: () => void;
  /** Точка уведомления или число (например, активных фильтров). */
  badge?: 'dot' | number;
  /** Для RNTL / Maestro (`tapOn` по id). */
  testID?: string;
};

export type AppHeaderMode = 'title' | 'search';

/** `listing` — кнопка «назад» на сером сквиркле с акцентной стрелкой, заголовок по центру экрана. */
export type AppHeaderVariant = 'transparent' | 'light' | 'dark';

export type AppHeaderProps = {
  mode?: AppHeaderMode;
  backgroundColor?: string;
  withoutInsets?: boolean;
  variant?: AppHeaderVariant;
  title: string;
  description?: string;
  canGoBack?: boolean;
  onPressBack?: () => void;
  rightActions?: AppHeaderAction[];
  searchQuery?: string;
  goBack?: boolean;
  onChangeSearchQuery?: (value: string) => void;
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
