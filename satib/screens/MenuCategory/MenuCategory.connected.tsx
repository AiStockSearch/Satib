import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { categoriesApi } from '@/api/categories';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import type { MenuStackParamList } from '@/navigation/types';
import { navigateToMenuHomeFromMenuStack } from '@/navigation/navigateToMenuHomeFromMenuStack';
import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { MenuCategoryView } from './MenuCategory.screen';
import { MENU_CATEGORY_ROOT_ID } from './MenuCategory.types';
import { menuCategoryQueryKeys } from './menuCategoryQueryKeys';

type Props = NativeStackScreenProps<MenuStackParamList, 'MenuCategory'>;

export const MenuCategoryScreen = memo(function MenuCategoryScreen({ navigation, route }: Props) {
  const settings = useSatibRuntimeSettings();
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme<AppRestyleTheme>();

  const categoryId = route.params.categoryId.trim();
  const title = route.params.title.trim();

  const isRoot = categoryId === MENU_CATEGORY_ROOT_ID;

  const treeQuery = useQuery({
    queryKey: menuCategoryQueryKeys.categoriesTree({
      market: settings.market,
      locale: settings.locale,
      version: settings.versionTree,
    }),
    queryFn: () =>
      categoriesApi.getCategoriesTree({
        market: settings.market,
        locale: settings.locale,
        version: settings.versionTree,
        normalizeDepth: 1,
      }),
    enabled: isRoot,
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
  });

  const byIdQuery = useQuery({
    queryKey: menuCategoryQueryKeys.categoryById({
      categoryId,
      market: settings.market,
      locale: settings.locale,
      version: settings.versionById,
    }),
    queryFn: () =>
      categoriesApi.getCategoryById({
        id: categoryId,
        market: settings.market,
        locale: settings.locale,
        version: settings.versionById,
      }),
    enabled: !isRoot,
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
  });

  const rows = useMemo<SettingsActionRowModel[]>(() => {
    const list = isRoot ? treeQuery.data?.root?.children ?? [] : byIdQuery.data?.children ?? [];
    return list
      .filter((x) => Boolean(x?.id) && typeof x?.title === 'string' && x.title.length > 0)
      .map((x) => ({
        id: `category-${x.id}`,
        label: x.title as string,
        onPress: () => {
          if (isRoot) {
            navigation.navigate(APP_ROUTER.MenuCategory, { categoryId: x.id, title: x.title as string });
          } else {
            navigation.navigate(APP_ROUTER.MenuSubcategory, {
              categoryId,
              categoryTitle: title,
              subcategoryId: x.id,
              subcategoryTitle: x.title as string,
            });
          }
        },
      }));
  }, [byIdQuery.data?.children, categoryId, isRoot, navigation, title, treeQuery.data?.root?.children]);

  const headerTitle = title.length > 0 ? title : i18n._(t`Категории`);

  const onPressBack = useCallback(() => {
    navigateToMenuHomeFromMenuStack(navigation);
  }, [navigation]);

  return (
    <MenuCategoryView
      screenBg={colors.settingsScreenCanvas}
      cardBg={colors.settingsCardSurface}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      bottomInset={insets.bottom}
      rows={rows}
      separatorColor={colors.settingsRowSeparator}
      cardBorder={colors.settingsCardBorder}
    />
  );
});

