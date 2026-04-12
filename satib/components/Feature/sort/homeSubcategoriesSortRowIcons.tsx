import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { SortChoiceOption } from './sortChoice.types';
import { HOME_SUBCATEGORIES_FEED_SORT_ID } from './sortSurface.builders';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

export function homeSubcategoriesSortOptionSymbolName(optionId: string): SymbolViewName {
  switch (optionId) {
    case HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_DESC:
      return 'arrow.down.circle';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_ASC:
      return 'arrow.up.circle';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.POPULAR:
      return 'chart.line.uptrend.xyaxis';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.RESET:
      return 'arrow.counterclockwise';
    default:
      return 'line.3.horizontal.decrease.circle';
  }
}

export function withHomeSubcategoriesSortRowIcons(
  options: SortChoiceOption[],
  params: { tint: string; iconStyle?: StyleProp<ViewStyle> }
): SortChoiceOption[] {
  return options.map((o) => ({
    ...o,
    icon: (
      <SymbolView
        name={homeSubcategoriesSortOptionSymbolName(o.id)}
        size={16}
        tintColor={params.tint}
        style={params.iconStyle}
      />
    ),
  }));
}
