import React, { memo, useCallback, useMemo } from 'react';

import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';

import { MENU_CATEGORY_BLOCK_ID } from '../../MenuCategory.types';
import type { MenuCategoryListViewProps } from './MenuCategoryListView.types';

export const MenuCategoryListView = memo(function MenuCategoryListView({
  screenBg,
  cardBg,
  headerTitle,
  onPressBack,
  bottomInset,
  rows,
  separatorColor,
  cardBorder,
}: MenuCategoryListViewProps) {
  type MenuCategoryBlock = { id: string; rows: MenuCategoryListViewProps['rows'] };

  const blocks = useMemo<MenuCategoryBlock[]>(() => [{ id: MENU_CATEGORY_BLOCK_ID, rows }], [rows]);

  const renderBlock = useCallback(
    ({ item }: { item: MenuCategoryBlock }) => (
      <SettingsActionBlock
        id={item.id}
        rows={item.rows}
        backgroundColor={cardBg}
        borderColor={cardBorder}
        separatorColor={separatorColor}
        testID='menu-category-block'
      />
    ),
    [cardBg, cardBorder, separatorColor]
  );

  return (
    <SettingsFlatListScreen
      screenBg={screenBg}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      data={blocks}
      keyExtractor={(x) => x.id}
      renderItem={renderBlock}
      bottomInset={bottomInset}
    />
  );
});

