import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { BackHandler, FlatList, type ViewToken, useWindowDimensions } from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import {
  ListingWizardProvider,
  useListingWizard,
  type ListingWizardStepIndex,
} from '@/features/listing-wizard';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import type { AppStackParamList } from '@/navigation/types';

import { CreateListingView } from './CreateListing.screen';
import type { ListingWizardStepVm } from './CreateListing.types';

type Props = NativeStackScreenProps<AppStackParamList, 'CreateListing'>;

function CreateListingWizardBody({ navigation }: Props) {
  const { i18n } = useLingui();
  const { width: pageWidth } = useWindowDimensions();
  const { state, dispatch } = useListingWizard();
  const flatListRef = useRef<FlatList<ListingWizardStepIndex>>(null);
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const dispatchRef = useRef(dispatch);
  dispatchRef.current = dispatch;

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
  );

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (state.stepIndex > 0) {
        dispatch({ type: 'WIZARD_BACK' });
        return true;
      }
      navigation.goBack();
      return true;
    });
    return () => sub.remove();
  }, [dispatch, navigation, state.stepIndex]);

  useEffect(() => {
    if (pageWidth <= 0) return;
    const id = requestAnimationFrame(() => {
      try {
        flatListRef.current?.scrollToIndex({ index: state.stepIndex, animated: true });
      } catch {
        // layout not ready
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pageWidth, state.stepIndex]);

  const steps = useMemo<ListingWizardStepVm[]>(
    () => [
      { index: 0, title: i18n._(t`Заголовок и категория`), testID: 'listing-wizard-step-0' },
      { index: 1, title: i18n._(t`Адрес на карте`), testID: 'listing-wizard-step-1' },
      { index: 2, title: i18n._(t`Характеристики`), testID: 'listing-wizard-step-2' },
      { index: 3, title: i18n._(t`Фото`), testID: 'listing-wizard-step-3' },
      { index: 4, title: i18n._(t`Описание`), testID: 'listing-wizard-step-4' },
      { index: 5, title: i18n._(t`Цена и контакты`), testID: 'listing-wizard-step-5' },
      { index: 6, title: i18n._(t`Превью`), testID: 'listing-wizard-step-6' },
    ],
    [i18n],
  );

  const headerTitle = steps[state.stepIndex]?.title ?? '';

  const primaryCtaLabel =
    state.stepIndex >= 6 ? i18n._(t`Опубликовать`) : i18n._(t`Далее`);
  const secondaryCtaLabel = i18n._(t`Назад`);
  const showSecondaryCta = state.stepIndex > 0;

  const onPressHeaderBack = useCallback(() => {
    if (state.stepIndex > 0) {
      dispatch({ type: 'WIZARD_BACK' });
    } else {
      navigation.goBack();
    }
  }, [dispatch, navigation, state.stepIndex]);

  const onPressPrimaryCta = useCallback(() => {
    if (state.stepIndex >= 6) {
      showBriefHintToast(i18n._(t`Публикация скоро будет доступна`));
      return;
    }
    dispatch({ type: 'WIZARD_NEXT' });
  }, [dispatch, i18n, state.stepIndex]);

  const onPressSecondaryCta = useCallback(() => {
    dispatch({ type: 'WIZARD_BACK' });
  }, [dispatch]);

  const onViewableItemsChanged = useCallback((info: { viewableItems: ViewToken[] }) => {
    const idx = info.viewableItems[0]?.index;
    if (idx == null) return;
    dispatchRef.current({ type: 'WIZARD_GO_STEP', index: idx });
  }, []);

  const onScrollToIndexFailed = useCallback(
    ({ index }: { index: number; averageItemLength: number }) => {
      setTimeout(() => {
        try {
          flatListRef.current?.scrollToIndex({ index, animated: false });
        } catch {
          // ignore
        }
      }, 120);
    },
    [],
  );

  return (
    <CreateListingView
      headerTitle={headerTitle}
      pageWidth={pageWidth}
      stepIndex={state.stepIndex}
      flatListRef={flatListRef}
      steps={steps}
      onViewableItemsChanged={onViewableItemsChanged}
      onScrollToIndexFailed={onScrollToIndexFailed}
      onPressHeaderBack={onPressHeaderBack}
      primaryCtaLabel={primaryCtaLabel}
      secondaryCtaLabel={secondaryCtaLabel}
      showSecondaryCta={showSecondaryCta}
      onPressPrimaryCta={onPressPrimaryCta}
      onPressSecondaryCta={onPressSecondaryCta}
    />
  );
}

export function CreateListingConnected(props: Props) {
  return (
    <ListingWizardProvider>
      <CreateListingWizardBody {...props} />
    </ListingWizardProvider>
  );
}
