import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList, PlaceholderFeatureKey } from '@/navigation/types';

import { faqData } from './data';
import { filterFaqSections } from './domain/filterFaqSections';
import { FaqView } from './Faq.screen';

type FaqNavigation = NativeStackNavigationProp<ChatStackParamList, 'Faq'>;

type HelpPlaceholderTarget = {
  feature: PlaceholderFeatureKey;
  title: string;
};

export function FaqScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<FaqNavigation>();
  const [searchDraft, setSearchDraft] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(null);
  const [expandedGroupedItemId, setExpandedGroupedItemId] = useState<string | null>(null);
  const sourceSections = faqData?.sections ?? [];

  const sections = useMemo(
    () => filterFaqSections(sourceSections, appliedQuery),
    [appliedQuery, sourceSections]
  );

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

  const onSubmitSearch = useCallback(() => {
    setAppliedQuery(searchDraft);
    setExpandedSectionId(null);
    setExpandedGroupedItemId(null);
  }, [searchDraft]);

  const onToggleSection = useCallback((sectionId: string) => {
    setExpandedSectionId((current) => {
      const nextSectionId = current === sectionId ? null : sectionId;
      setExpandedGroupedItemId(null);
      return nextSectionId;
    });
  }, []);

  const onToggleGroupedItem = useCallback((itemId: string) => {
    setExpandedGroupedItemId((current) => (current === itemId ? null : itemId));
  }, []);

  const onPressSupportCta = useCallback(() => {
    openPlaceholder({
      feature: 'support',
      title: i18n._(t`Служба поддержки`),
    });
  }, [i18n, openPlaceholder]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Help);
  }, [navigation]);

  return (
    <FaqView
      copy={{
        headerTitle: i18n._(t`Вопрос-ответ`),
        heroTitle: i18n._(t`Нужна помощь?`),
        heroSubtitle: i18n._(t`Все ответы уже тут`),
        emptyStateText: i18n._(t`По вашему запросу ничего не найдено. Попробуйте изменить поиск.`),
        searchPlaceholder: i18n._(t`Поиск...`),
        searchSubmitLabel: i18n._(t`Найти`),
        supportTitle: i18n._(t`Не нашли ответ?`),
        supportCta: i18n._(t`Служба поддержки`),
        supportDescription: i18n._(
          t`Если вы не нашли ответ на свой вопрос, свяжитесь со службой поддержки Satib.`
        ),
      }}
      searchQuery={searchDraft}
      sections={sections}
      expandedSectionId={expandedSectionId}
      expandedGroupedItemId={expandedGroupedItemId}
      onChangeSearchQuery={setSearchDraft}
      onSubmitSearch={onSubmitSearch}
      onToggleSection={onToggleSection}
      onToggleGroupedItem={onToggleGroupedItem}
      onPressSupportCta={onPressSupportCta}
      onPressBack={onPressBack}
    />
  );
}
