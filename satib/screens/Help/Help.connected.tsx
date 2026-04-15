import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList, PlaceholderFeatureKey } from '@/navigation/types';

import { HelpView } from './Help.screen';

type HelpNavigation = NativeStackNavigationProp<ChatStackParamList, 'Help'>;

type HelpPlaceholderTarget = {
  feature: PlaceholderFeatureKey;
  title: string;
};

export function HelpScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<HelpNavigation>();

  const openPlaceholder = useCallback(
    (target: HelpPlaceholderTarget) => {
      const parentNavigation = navigation.getParent();
      if (!parentNavigation) {
        navigation.navigate(APP_ROUTER.Chats);
        return;
      }

      parentNavigation.navigate(APP_ROUTER.Menu, {
        screen: APP_ROUTER.Placeholder,
        params: target,
      });
    },
    [navigation]
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Chats);
  }, [navigation]);

  const onPressSupport = useCallback(() => {
    openPlaceholder({
      feature: 'support',
      title: i18n._(t`Служба поддержки`),
    });
  }, [i18n, openPlaceholder]);

  const onPressFaq = useCallback(() => {
    openPlaceholder({
      feature: 'help',
      title: i18n._(t`Вопрос-ответ`),
    });
  }, [i18n, openPlaceholder]);

  return (
    <HelpView
      title={i18n._(t`Помощь`)}
      heading={i18n._(t`Не нашли ответ?`)}
      description={i18n._(t`Выберите нужный раздел: свяжитесь со службой поддержки или откройте вопросы и ответы.`)}
      supportCta={i18n._(t`Служба поддержки`)}
      faqCta={i18n._(t`Вопрос-ответ`)}
      onPressBack={onPressBack}
      onPressSupport={onPressSupport}
      onPressFaq={onPressFaq}
    />
  );
}
