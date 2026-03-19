import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';

import { APP_ROUTER } from '@/constants/ROUTER';

import { NotFoundView } from './NotFound.screen';
import { ScrollView, StyleSheet } from 'react-native';

export function NotFoundScreen({ errorMessage }: { errorMessage?: string }) {
  const { i18n } = useLingui();
  const navigation = useNavigation();
  const searchPlaceholder = i18n._(t`Поиск...`);
  const title = i18n._(t`Страница не найдена`);
  const subtitle = i18n._(t`Возможно, она была удалена или вы перешли по устаревшей ссылке`);
  const ctaLabel = i18n._(t`Вернуться на главную`);
  const naviataion=useNavigation();

  const onPressMenu = useCallback(() => naviataion.dispatch(CommonActions.navigate(APP_ROUTER.Home)), [naviataion]);
  const onPressNotifications = useCallback(() => naviataion.dispatch(CommonActions.navigate(APP_ROUTER.Notifications)), [naviataion]);

  const onPressGoHome = useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: APP_ROUTER.Home }],
      })
    );
  }, [navigation]);

  return (
    <ScrollView bounces={false} contentContainerStyle={[styles.contentContainer]}>
      <NotFoundView
        searchPlaceholder={searchPlaceholder}
        title={title}
        subtitle={subtitle}
        ctaLabel={ctaLabel}
        onPressGoHome={onPressGoHome}
        onPressMenu={onPressMenu}
        onPressNotifications={onPressNotifications}
        errorMessage={errorMessage}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
  },
});
