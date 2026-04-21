import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { colors as colorsConstants } from '@/constants/Colors';
import { categoriesApi } from '@/api/categories';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { navigateToHomeSubcategoriesFromMenu } from '@/navigation/navigate/navigateToHomeSubcategoriesFromMenu';
import type { MenuStackParamList } from '@/navigation/types';
import { navigateToMenuHomeFromMenuStack } from '@/navigation/navigate/navigateToMenuHomeFromMenuStack';
import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { MenuCategoryView } from './MenuCategory.screen';
import { MENU_CATEGORY_ROOT_ID } from './MenuCategory.types';
import { menuCategoryQueryKeys } from './menuCategoryQueryKeys';
import { resolveMenuSubcategoryPress } from '../MenuSubcategory/menuSubcategoryPressResolver';
import { uiLogInfo } from '@/core/logger';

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

  React.useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_category.open',
      screen: 'MenuCategory',
      target: 'Screen',
      categoryId,
    });
  }, [categoryId]);

  const rows = useMemo<SettingsActionRowModel[]>(() => {
    const list = isRoot ? (treeQuery.data?.root?.children ?? []) : (byIdQuery.data?.children ?? []);
    return list
      .filter((x) => Boolean(x?.id) && typeof x?.title === 'string' && x.title.length > 0)
      .map((x) => ({
        id: `category-${x.id}`,
        label: x.title as string,
        leftImageUri: x.photo_url ?? undefined,
        onPress: () => {
          uiLogInfo('ui.action', {
            actionId: 'menu_category.row.press',
            screen: 'MenuCategory',
            target: 'CategoryRow',
            categoryId: x.id,
            isRoot,
          });
          if (isRoot) {
            navigation.navigate(APP_ROUTER.MenuCategory, {
              categoryId: x.id,
              title: x.title as string,
            });
          } else {
            const action = resolveMenuSubcategoryPress({
              id: x.id,
              title: x.title as string,
              children: (x as { children?: unknown }).children,
            });
            if (action.type === 'direct-home') {
              navigateToHomeSubcategoriesFromMenu({
                categoryId: action.categoryId,
                title: action.title,
              });
              return;
            }
            navigation.navigate(APP_ROUTER.MenuSubcategory, {
              categoryId,
              categoryTitle: title,
              subcategoryId: x.id,
              subcategoryTitle: x.title as string,
            });
          }
        },
      }));
  }, [
    byIdQuery.data?.children,
    categoryId,
    isRoot,
    navigation,
    title,
    treeQuery.data?.root?.children,
  ]);

  const headerTitle = title.length > 0 ? title : i18n._(t`Категории`);

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_category.back.press',
      screen: 'MenuCategory',
      target: 'HeaderBack',
    });
    navigateToMenuHomeFromMenuStack(navigation);
  }, [navigation]);

  return (
    <MenuCategoryView
      screenBg={colorsConstants.mainColor.background}
      cardBg={colorsConstants.mainColor.background}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      bottomInset={insets.bottom}
      rows={rows}
      separatorColor='transparent'
      cardBorder={colorsConstants.mainColor.background}
    />
  );
});
