import type { SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { colors as colorsConstants } from '@/constants/Colors';
import { uiLogInfo } from '@/core/logger';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useLanguage } from '@/i18n/LanguageContext';
import type {
    MenuStackParamList,
} from '@/navigation/types';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { memo, useCallback, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MenuHomeView } from './MenuHome.screen';
import { useCustomContext } from './useCustomContext';
import { useActionHooks } from './useActionHooks';

export type MenuNavigation = NativeStackNavigationProp<MenuStackParamList, 'MenuHome'>;

export const MenuHomeConnectedScreen = memo(function MenuHomeScreen() {
  React.useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'menu_home.open',
      screen: 'MenuHome',
      target: 'Screen',
    });
  }, []);

  const {
    goToAppRoute,
    goToChatRoute,
    goToPlaceholder,
    onPressBack,
    onPressSupportCall,
  }=useActionHooks();

  const {
    languageItems,
    supportPhoneLabel,
    supportWorkHoursText,
    blocks,
    languageModalVisible,
    onCloseLanguageModal,
  } = useCustomContext({
    goToAppRoute,
    goToChatRoute,
    goToPlaceholder,
  });
  
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const { locale, setLocale } = useLanguage();


  const screenBg = colorsConstants.mainColor.background;
  const cardBg = colorsConstants.mainColor.background;
  const cardBorder = colorsConstants.mainColor.background;

  const headerTitle = i18n._(t`Меню`);

  const onSubmitLanguage = useCallback(
    (payload: SearchSubmitPayload) => {
      const next = payload.selectedIds[0];
      if (next === 'ru' || next === 'uz' || next === 'kk' || next === 'tg') {
        setLocale(next);
      }
    },
    [setLocale]
  );

  return (
    <>
      <MenuHomeView
        screenBg={screenBg}
        cardBg={cardBg}
        cardBorder={cardBorder}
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
        onClose={onCloseLanguageModal}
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

export const MenuHomeScreen = () => {
  const { showBottomTabs, hideBottomTabs } = useBottomTabsVisibility();

  useEffect(() => {
    hideBottomTabs();
    return () => showBottomTabs();
  }, [hideBottomTabs, showBottomTabs])

  return (
    <MenuHomeConnectedScreen />
  )
}