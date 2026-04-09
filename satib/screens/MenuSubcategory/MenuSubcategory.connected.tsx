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
import { navigateToHomeCategoryFiltersFromMenu } from '@/navigation/navigateToHomeCategoryFiltersFromMenu';
import type { MenuStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { MenuSubcategoryView } from './MenuSubcategory.screen';

type Props = NativeStackScreenProps<MenuStackParamList, 'MenuSubcategory'>;

export const MenuSubcategoryScreen = memo(function MenuSubcategoryScreen({ navigation, route }: Props) {
  const settings = useSatibRuntimeSettings();
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme<AppRestyleTheme>();

  const { categoryId, categoryTitle, subcategoryId, subcategoryTitle } = route.params;

  const byIdQuery = useQuery({
    queryKey: ['menu', 'subcategory-by-id', subcategoryId, settings.market, settings.locale, settings.versionById],
    queryFn: () =>
      categoriesApi.getCategoryById({
        id: subcategoryId,
        market: settings.market,
        locale: settings.locale,
        version: settings.versionById,
      }),
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
  });

  const rows = useMemo<SettingsActionRowModel[]>(() => {
    const base: SettingsActionRowModel[] = [
      {
        id: 'open-filters',
        label: i18n._(t`Показать объявления`),
        onPress: () => {
          navigateToHomeCategoryFiltersFromMenu({
            initialCategoryId: subcategoryId,
            initialCategoryLabel: subcategoryTitle,
          });
        },
      },
    ];

    const children = byIdQuery.data?.children ?? [];
    const childRows = children
      .filter((x) => Boolean(x?.id) && Boolean(x?.title))
      .map((x) => ({
        id: `subcategory-${x.id}`,
        label: x.title,
        onPress: () =>
          navigation.navigate(APP_ROUTER.MenuSubcategory, {
            categoryId,
            categoryTitle,
            subcategoryId: x.id,
            subcategoryTitle: x.title,
          }),
      }));

    return base.concat(childRows);
  }, [byIdQuery.data?.children, categoryId, categoryTitle, i18n, navigation, subcategoryId, subcategoryTitle]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
  }, [navigation]);

  return (
    <MenuSubcategoryView
      screenBg={colors.settingsScreenCanvas}
      cardBg={colors.settingsCardSurface}
      headerTitle={subcategoryTitle || i18n._(t`Подкатегория`)}
      onPressBack={onPressBack}
      bottomInset={insets.bottom}
      rows={rows}
      separatorColor={colors.settingsRowSeparator}
      cardBorder={colors.settingsCardBorder}
    />
  );
});

