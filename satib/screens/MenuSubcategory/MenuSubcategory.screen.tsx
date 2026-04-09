import React, { memo } from 'react';

import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { MenuCategoryListView } from '@/screens/MenuCategory/components/MenuCategoryListView';

export type MenuSubcategoryViewProps = {
  screenBg: string;
  cardBg: string;
  headerTitle: string;
  onPressBack: () => void;
  bottomInset: number;
  rows: SettingsActionRowModel[];
  separatorColor: string;
  cardBorder: string;
};

export const MenuSubcategoryView = memo(function MenuSubcategoryView(props: MenuSubcategoryViewProps) {
  return <MenuCategoryListView {...props} />;
});

