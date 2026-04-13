import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import {
  isPromotionStepReadyForNext,
  PAID_SERVICES_TOP_DAY_CHOICES,
  type PromotionDraft,
} from '@/screens/PaidServices/domain/promotionDraft';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import type { PromotionServiceKey } from './types';

const INITIAL_PROMOTION_DRAFT: PromotionDraft = {
  services: {
    top: false,
    priceHighlight: false,
    colorHighlight: false,
    urgent: false,
    reels: false,
    autoRenew: false,
  },
  top: { enabled: false },
  previewChannel: 'mobile',
};

export function PaidServicesPromotionScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const route = useRoute<RouteProp<PaidServicesStackParamList, 'PaidServicesPromotion'>>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { packageId } = route.params;

  const [draft, setDraft] = useState<PromotionDraft>(INITIAL_PROMOTION_DRAFT);
  const [isTopDaysModalVisible, setTopDaysModalVisible] = useState(false);
  const [pendingTopDays, setPendingTopDays] = useState<number | undefined>();

  const canProceed = isPromotionStepReadyForNext(draft);

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onToggleService = useCallback((key: PromotionServiceKey, enabled: boolean) => {
    setDraft((prev) => {
      if (key === 'top') {
        if (!enabled) {
          return {
            ...prev,
            services: { ...prev.services, top: false },
            top: { enabled: false },
          };
        }
        return {
          ...prev,
          services: { ...prev.services, top: true },
          top: { ...prev.top, enabled: true },
        };
      }
      return {
        ...prev,
        services: { ...prev.services, [key]: enabled },
      };
    });

    if (key === 'top') {
      if (enabled) {
        setPendingTopDays((value) => value ?? draft.top.days ?? PAID_SERVICES_TOP_DAY_CHOICES[0]);
        setTopDaysModalVisible(true);
      } else {
        setPendingTopDays(undefined);
      }
    }
  }, [draft.top.days]);

  const onOpenTopDaysModal = useCallback(() => {
    setPendingTopDays((value) => value ?? draft.top.days ?? PAID_SERVICES_TOP_DAY_CHOICES[0]);
    setTopDaysModalVisible(true);
  }, [draft.top.days]);

  const onSelectTopDaysChoice = useCallback((days: number) => {
    setPendingTopDays(days);
  }, []);

  const onConfirmTopDays = useCallback(() => {
    if (typeof pendingTopDays !== 'number') return;
    setDraft((prev) => ({
      ...prev,
      services: { ...prev.services, top: true },
      top: { enabled: true, days: pendingTopDays },
    }));
    setTopDaysModalVisible(false);
  }, [pendingTopDays]);

  const onCloseTopDaysModal = useCallback(() => {
    setTopDaysModalVisible(false);
  }, []);

  const onPressNext = useCallback(() => {
    if (!canProceed) return;
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect, {
      packageId,
      promotionDraft: draft,
    });
  }, [canProceed, draft, navigation, packageId]);

  const serviceRows = useMemo(
    () => [
      {
        key: 'top' as const,
        title: i18n._(t`Поднятие в топ`),
        priceLabel: i18n._(t`от 12 000 сум`),
        enabled: draft.services.top,
      },
      {
        key: 'priceHighlight' as const,
        title: i18n._(t`Выделить цену`),
        priceLabel: i18n._(t`3 000 сум`),
        enabled: draft.services.priceHighlight,
      },
      {
        key: 'colorHighlight' as const,
        title: i18n._(t`Цветное выделение`),
        priceLabel: i18n._(t`5 000 сум`),
        enabled: draft.services.colorHighlight,
      },
      {
        key: 'urgent' as const,
        title: i18n._(t`Срочное объявление`),
        priceLabel: i18n._(t`8 000 сум`),
        enabled: draft.services.urgent,
      },
      {
        key: 'reels' as const,
        title: i18n._(t`Показы в Reels`),
        priceLabel: i18n._(t`7 000 сум`),
        enabled: draft.services.reels,
      },
      {
        key: 'autoRenew' as const,
        title: i18n._(t`Автопродление`),
        priceLabel: i18n._(t`2 000 сум`),
        enabled: draft.services.autoRenew,
      },
    ],
    [draft.services, i18n],
  );

  const appliedServicesLines = useMemo(() => {
    const lines: string[] = [];
    if (draft.services.top) {
      const topDays = draft.top.days ?? 0;
      lines.push(
        topDays > 0
          ? i18n._(t`Поднятие в топ: ${topDays} дней`)
          : i18n._(t`Поднятие в топ: не выбрано количество дней`),
      );
    }
    if (draft.services.priceHighlight) lines.push(i18n._(t`Выделение цены`));
    if (draft.services.colorHighlight) lines.push(i18n._(t`Цветное выделение`));
    if (draft.services.urgent) lines.push(i18n._(t`Срочное объявление`));
    if (draft.services.reels) lines.push(i18n._(t`Показы в Reels`));
    if (draft.services.autoRenew) lines.push(i18n._(t`Автопродление`));

    if (lines.length === 0) {
      return [i18n._(t`Услуги пока не выбраны`)];
    }

    return lines;
  }, [draft, i18n]);

  const topDaysValueLabel = useMemo(() => {
    if (typeof draft.top.days === 'number') {
      return i18n._(t`${draft.top.days} дн.`);
    }
    return i18n._(t`Выбрать`);
  }, [draft.top.days, i18n]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Продвижение`),
      step1Subtitle: i18n._(t`Шаг 1: Выберите вид продвижения`),
      servicesTitle: i18n._(t`Услуги продвижения`),
      appliedServicesTitle: i18n._(t`Применяемые услуги`),
      previewTitle: i18n._(t`Предпросмотр`),
      topDaysLabel: i18n._(t`Количество дней`),
      topDaysValueLabel,
      topDaysModalTitle: i18n._(t`Выберите период поднятия в топ`),
      topDaysConfirmLabel: i18n._(t`Применить`),
      nextLabel: i18n._(t`Далее`),
      canProceed,
      draft,
      serviceRows,
      appliedServicesLines,
      topDayChoices: PAID_SERVICES_TOP_DAY_CHOICES,
      selectedTopDays: pendingTopDays,
      isTopDaysModalVisible,
      onPressBack,
      onToggleService,
      onOpenTopDaysModal,
      onSelectTopDaysChoice,
      onConfirmTopDays,
      onCloseTopDaysModal,
      onPressNext,
    }),
    [
      appliedServicesLines,
      canProceed,
      colors.settingsScreenCanvas,
      draft,
      i18n,
      isTopDaysModalVisible,
      onCloseTopDaysModal,
      onConfirmTopDays,
      onOpenTopDaysModal,
      onPressBack,
      onPressNext,
      onSelectTopDaysChoice,
      onToggleService,
      pendingTopDays,
      serviceRows,
      topDaysValueLabel,
    ],
  );

  return <PaidServicesPromotionView {...viewProps} />;
}
