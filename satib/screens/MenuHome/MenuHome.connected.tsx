import React, { memo, useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useLanguage } from '@/i18n/LanguageContext';
import { linguiMemoDeps } from '@/i18n/linguiMemoDeps';
import type {
  AppStackParamList,
  ChatStackParamList,
  MenuStackParamList,
  PlaceholderFeatureKey,
} from '@/navigation/types';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { uiLogInfo } from '@/core/logger';
import { MenuHomeView } from './MenuHome.screen';
import type { MenuBlockModel } from './MenuHome.types';

type MenuNavigation = NativeStackNavigationProp<MenuStackParamList, 'MenuHome'>;

export const MenuHomeScreen = memo(function MenuHomeScreen() {
  React.useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.open',
      screen: 'MenuHome',
      target: 'Screen',
    });
  }, []);

  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<MenuNavigation>();
  const { locale, setLocale } = useLanguage();

  const [languageModalVisible, setLanguageModalVisible] = React.useState(false);

  const screenBg = colors.backgroundRegular;
  const cardBg = colors.settingsCardSurface;
  const cardBorder = colors.settingsCardBorder;
  const separatorColor = 'transparent';

  const headerTitle = i18n._(t`Меню`);

  const supportPhoneLabel = '+998-71-120-55-00';
  const supportWorkHoursText = i18n._(t`Время работы с 9:30 до 16:00`);
  const onPressSupportCall = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.support_call.press',
      screen: 'MenuHome',
      target: 'SupportPhone',
    });
    // eslint-disable-next-line lingui/no-unlocalized-strings
    const url = 'tel:+998711205500';
    void (async () => {
      const ok = await Linking.canOpenURL(url);
      if (!ok) return;
      await Linking.openURL(url);
    })();
  }, []);

  const languageItems = useMemo<SearchItem[]>(
    () => [
      // eslint-disable-next-line lingui/no-unlocalized-strings
      { id: 'ru', label: i18n._(t`Русский`), keywords: ['ru', 'russian'] },
      // eslint-disable-next-line lingui/no-unlocalized-strings
      { id: 'uz', label: i18n._(t`O‘zbekcha`), keywords: ['uz', 'uzbek'] },
      // eslint-disable-next-line lingui/no-unlocalized-strings
      { id: 'kk', label: i18n._(t`Қазақша`), keywords: ['kk', 'kazakh'] },
      // eslint-disable-next-line lingui/no-unlocalized-strings
      { id: 'tg', label: i18n._(t`Тоҷикӣ`), keywords: ['tg', 'tajik'] },
    ],
    [i18n, i18n.locale]
  );

  const onSubmitLanguage = useCallback(
    (payload: SearchSubmitPayload) => {
      const next = payload.selectedIds[0];
      if (next === 'ru' || next === 'uz' || next === 'kk' || next === 'tg') {
        setLocale(next);
      }
    },
    [setLocale]
  );

  const goToPlaceholder = useCallback(
    (feature: PlaceholderFeatureKey, title: string, description?: string) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.placeholder.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        feature,
      });
      navigation.navigate(APP_ROUTER.Placeholder, { feature, title, description });
    },
    [navigation]
  );

  const goToAppRoute = useCallback(
    <T extends keyof AppStackParamList>(routeName: T, params?: AppStackParamList[T]) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.app_route.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        routeName: String(routeName),
      });
      if (!rootNavigationRef.isReady()) return;
      rootNavigationRef.dispatch(
        CommonActions.navigate('App', {
          screen: routeName as never,
          params: params as never,
        })
      );
    },
    []
  );

  const goToChatRoute = useCallback(
    <T extends keyof ChatStackParamList>(routeName: T, params?: ChatStackParamList[T]) => {
      uiLogInfo('ui.action', {
        actionId: 'menu_home.chat_route.navigate',
        screen: 'MenuHome',
        target: 'MenuRow',
        routeName: String(routeName),
      });
      if (!rootNavigationRef.isReady()) return;
      rootNavigationRef.dispatch(
        CommonActions.navigate('App', {
          screen: APP_ROUTER.Chats,
          params: {
            screen: routeName as never,
            params: params as never,
          },
        })
      );
    },
    []
  );

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.back.press',
      screen: 'MenuHome',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    goToAppRoute(APP_ROUTER.Home);
  }, [goToAppRoute, navigation]);

  /* eslint-disable lingui/no-unlocalized-strings */
  const blocks = useMemo<MenuBlockModel[]>(() => {
    const commonRows: SettingsActionRowModel[] = [
      {
        id: 'menu-location',
        label: i18n._(t`Местоположение`),
        onPress: () => navigation.navigate(APP_ROUTER.MenuLocation),
      },
      {
        id: 'menu-language',
        label: i18n._(t`Язык`),
        value: locale.toUpperCase(),
        onPress: () => setLanguageModalVisible(true),
      },
      {
        id: 'menu-categories',
        label: i18n._(t`Категории`),
        onPress: () =>
          navigation.navigate(APP_ROUTER.MenuCategory, {
            categoryId: 'root',
            title: i18n._(t`Категории`),
          }),
      },
    ];

    const serviceRows: SettingsActionRowModel[] = [
      {
        id: 'menu-policy-privacy',
        label: i18n._(t`Правила сервиса`),
        onPress: () => goToAppRoute(APP_ROUTER.Policy, { variant: 'privacy' }),
      },
      {
        id: 'menu-our-company',
        label: i18n._(t`О компании`),
        onPress: () => goToAppRoute(APP_ROUTER.OurCompany),
      },
      {
        id: 'menu-contacts',
        label: i18n._(t`Наши контакты`),
        onPress: () => goToAppRoute(APP_ROUTER.Contacts),
      },
    ];

    const supportRows: SettingsActionRowModel[] = [
      {
        id: 'menu-help',
        label: i18n._(t`Помощь`),
        onPress: () => goToChatRoute(APP_ROUTER.Faq as never),
      },
      {
        id: 'menu-support',
        label: i18n._(t`Служба поддержки`),
        onPress: () => goToChatRoute(APP_ROUTER.Help as never),
      },
    ];

    const blocks: MenuBlockModel[] = [
      { id: 'common', rows: commonRows },
      { id: 'service', rows: serviceRows },
      { id: 'support', rows: supportRows },
    ];

    return blocks;
  }, [goToAppRoute, goToChatRoute, goToPlaceholder, navigation, locale, ...linguiMemoDeps(i18n)]);
  /* eslint-enable lingui/no-unlocalized-strings */

  return (
    <>
      <MenuHomeView
        screenBg={screenBg}
        cardBg={cardBg}
        cardBorder={cardBorder}
        separatorColor={separatorColor}
        bottomInset={insets.bottom}
        headerTitle={headerTitle}
        blocks={blocks}
        onPressBack={onPressBack}
        supportPhoneLabel={supportPhoneLabel}
        supportWorkHoursText={supportWorkHoursText}
        onPressSupportCall={onPressSupportCall}
      />

      <SearchableListModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        title={i18n._(t`Выберите язык`)}
        searchEnabled={false}
        // eslint-disable-next-line lingui/no-unlocalized-strings
        mode='single'
        items={languageItems}
        selectedIds={[locale]}
        // eslint-disable-next-line lingui/no-unlocalized-strings
        optionTestIDPrefix='language-option'
        // eslint-disable-next-line lingui/no-unlocalized-strings
        closeButtonTestID='language-modal-close'
        onSubmitSelection={onSubmitLanguage}
      />
    </>
  );
});
