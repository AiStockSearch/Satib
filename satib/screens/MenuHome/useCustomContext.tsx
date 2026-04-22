import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useLanguage } from '@/i18n/LanguageContext';
import { linguiMemoDeps } from '@/i18n/linguiMemoDeps';
import type {
  AppStackParamList,
  ChatStackParamList, PlaceholderFeatureKey
} from '@/navigation/types';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo } from 'react';
import type { MenuBlockModel } from './MenuHome.types';
import { MenuNavigation } from './MenuHome.connected';

export const useCustomContext = ({
  goToAppRoute, goToChatRoute,
}: {
  goToAppRoute: (routeName: keyof AppStackParamList, params?: AppStackParamList[keyof AppStackParamList]) => void;
  goToChatRoute: (routeName: keyof ChatStackParamList, params?: ChatStackParamList[keyof ChatStackParamList]) => void;
  goToPlaceholder: (feature: PlaceholderFeatureKey, title: string, description?: string) => void;
}) => {
  const { i18n } = useLingui();
  const navigation = useNavigation<MenuNavigation>();
  const { locale, setLocale } = useLanguage();
  const [languageModalVisible, setLanguageModalVisible] = React.useState(false);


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
        value: locale === 'tg' ? 'TJ' : locale.toUpperCase(),
        onPress: () => setLanguageModalVisible(true),
      },
      {
        id: 'menu-categories',
        label: i18n._(t`Категории`),
        onPress: () => navigation.navigate(APP_ROUTER.MenuCategory, {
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
  }, [navigation, locale, ...linguiMemoDeps(i18n)]);
  /* eslint-enable lingui/no-unlocalized-strings */
  return {
    languageItems,
    supportPhoneLabel: '+998-71-120-55-00',
    supportWorkHoursText: i18n._(t`Время работы с 9:30 до 16:00`),
    blocks,
    languageModalVisible,
    onCloseLanguageModal: () => setLanguageModalVisible(false),
    onSubmitLanguage: (payload: SearchSubmitPayload) => {
      const next = payload.selectedIds[0];
      if (next === 'ru' || next === 'uz' || next === 'kk' || next === 'tg') {
        setLocale(next);
      }
    },
  };
};
