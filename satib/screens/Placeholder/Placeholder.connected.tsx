import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';
import type { MenuStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme/restyleTheme';

type Props = NativeStackScreenProps<MenuStackParamList, 'Placeholder'>;

export const PlaceholderScreen = memo(function PlaceholderScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();

  const headerTitle = route.params?.title ?? i18n._(t`В разработке`);
  const description = route.params?.description ?? i18n._(t`Этот раздел появится в следующих обновлениях.`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
  }, [navigation]);

  const data = useMemo(() => [], []);

  return (
    <SettingsFlatListScreen
      screenBg={colors.settingsScreenCanvas}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      description={description}
      data={data}
      keyExtractor={() => 'empty'}
      renderItem={() => null}
      bottomInset={insets.bottom}
    />
  );
});

