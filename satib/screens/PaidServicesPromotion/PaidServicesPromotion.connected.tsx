import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';

import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import type { AppRestyleTheme } from '@/theme';
import { buildAppliedCalculatorModel } from '@/screens/PaidServices/domain/paidServicesAppliedCalculator';
import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import {
  isPromotionStepReadyForNext,
  PAID_SERVICES_TOP_DAY_CHOICES,
  PAID_SERVICES_TOP_DAY_OPTIONS,
  type PaidServicesTopDayOption,
  type PromotionDraft,
  type PromotionPreviewChannel,
} from '@/screens/PaidServices/domain/promotionDraft';
import { buildListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/buildListingPromotionPreviewVm';
import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import type { PaidServicesAppliedCalculatorRowVm, PromotionServiceKey } from './types';

export function PaidServicesPromotionScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { state, dispatch } = usePaidServicesFlow();
  const draft = state.promotion;

  useFocusEffect(
    useCallback(() => {
      if (!state.flowFlags.enteredPromotion) {
        dispatch({ type: 'flowFlags/set', payload: { enteredPromotion: true } });
      }
    }, [dispatch, state.flowFlags.enteredPromotion]),
  );

  const selectedPackage = useMemo(() => {
    const id = state.packages.selectedPackageId;
    return PAID_SERVICES_MOCK_PACKAGES.find((p) => p.id === id) ?? PAID_SERVICES_MOCK_PACKAGES[0];
  }, [state.packages.selectedPackageId]);

  const adsCount = selectedPackage.adsCount;
  const boostsCount = state.packages.boostsCount ?? adsCount;

  const appliedCalc = useMemo(
    () => buildAppliedCalculatorModel({ adsCount, boostsCount, draft }),
    [adsCount, boostsCount, draft],
  );

  const appliedCalculatorRows = useMemo((): PaidServicesAppliedCalculatorRowVm[] => {
    const out: PaidServicesAppliedCalculatorRowVm[] = [];
    for (const row of appliedCalc.rows) {
      if (row.kind === 'number') {
        if (row.field === 'adsCount') {
          out.push({
            rowKey: 'adsCount',
            label: i18n._(t`Количество объявлений`),
            variant: { type: 'text', value: i18n.number(row.value) },
          });
        } else if (row.field === 'boostsCount') {
          out.push({
            rowKey: 'boostsCount',
            label: i18n._(t`Количество поднятий`),
            variant: { type: 'text', value: i18n.number(row.value) },
          });
        } else {
          out.push({
            rowKey: 'topDays',
            label: i18n._(t`Количество дней в топе`),
            variant: { type: 'text', value: String(row.value) },
          });
        }
      } else {
        const label =
          row.field === 'reels'
            ? i18n._(t`Показы в Reels`)
            : row.field === 'priceHighlight'
              ? i18n._(t`Выделить цену`)
              : row.field === 'colorHighlight'
                ? i18n._(t`Выделить цветом`)
                : row.field === 'urgent'
                  ? i18n._(t`Срочное объявление`)
                  : i18n._(t`Автопродление`);
        out.push({
          rowKey: `service-${row.field}`,
          label,
          variant: row.on ? { type: 'check' } : { type: 'text', value: '' },
        });
      }
    }
    return out;
  }, [appliedCalc.rows, i18n]);

  const [isTopDaysModalVisible, setTopDaysModalVisible] = useState(false);
  const [pendingTopDays, setPendingTopDays] = useState<number | undefined>();

  const canProceed = isPromotionStepReadyForNext(draft);

  const previewVm = useMemo(
    () =>
      buildListingPromotionPreviewVm({
        services: {
          urgent: draft.services.urgent,
          priceHighlight: draft.services.priceHighlight,
          colorHighlight: draft.services.colorHighlight,
        },
      }),
    [draft.services.colorHighlight, draft.services.priceHighlight, draft.services.urgent],
  );

  const previewStrings = useMemo(
    () => ({
      previewSectionTitle: i18n._(t`Как выглядит ваше объявление`),
      urgentBadgeLabel: i18n._(t`Срочное`),
      growthFooterMessage: i18n._(t`Прирост просмотров ~7–21 раз`),
      previewModeDesktopA11y: i18n._(t`Вид на компьютере`),
      previewModeMobileA11y: i18n._(t`Вид на телефоне`),
      previewModeReelsA11y: i18n._(t`Вид в Reels`),
    }),
    [i18n],
  );

  const onChangePreviewMode = useCallback(
    (mode: PromotionPreviewChannel) => {
      dispatch({
        type: 'promotion/set',
        payload: { ...draft, previewChannel: mode },
      });
    },
    [dispatch, draft],
  );

  const topTierHintMessage = i18n._(t`Чем больше дней, тем выгоднее`);

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onToggleService = useCallback(
    (key: PromotionServiceKey, enabled: boolean) => {
      const prev = draft;
      let next: PromotionDraft;
      if (key === 'top') {
        if (!enabled) {
          next = {
            ...prev,
            services: { ...prev.services, top: false },
            top: { enabled: false },
          };
        } else {
          next = {
            ...prev,
            services: { ...prev.services, top: true },
            top: { ...prev.top, enabled: true },
          };
        }
      } else {
        next = {
          ...prev,
          services: { ...prev.services, [key]: enabled },
        };
      }
      dispatch({ type: 'promotion/set', payload: next });

      if (key === 'top' && !enabled) {
        setPendingTopDays(undefined);
        setTopDaysModalVisible(false);
      }
    },
    [dispatch, draft],
  );

  const onOpenTopDaysModal = useCallback(() => {
    setPendingTopDays((value) => value ?? draft.top.days ?? PAID_SERVICES_TOP_DAY_CHOICES[0]);
    setTopDaysModalVisible(true);
  }, [draft.top.days]);

  const onPickTopDays = useCallback(
    (days: number) => {
      const prev = draft;
      dispatch({
        type: 'promotion/set',
        payload: {
          ...prev,
          services: { ...prev.services, top: true },
          top: { enabled: true, days },
        },
      });
      setPendingTopDays(days);
      setTopDaysModalVisible(false);
    },
    [dispatch, draft],
  );

  const onCloseTopDaysModal = useCallback(() => {
    setPendingTopDays(undefined);
    setTopDaysModalVisible(false);
  }, []);

  const onPressNext = useCallback(() => {
    if (!canProceed) return;
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect);
  }, [canProceed, navigation]);

  const serviceRows = useMemo(
    () => [
      {
        key: 'top' as const,
        title: i18n._(t`Поднятие в топ`),
        priceLabel: i18n._(t`от 12 000 сум`),
        description: i18n._(
          t`Объявление чаще показывается вверху ленты — больше просмотров и откликов`,
        ),
        enabled: draft.services.top,
      },
      {
        key: 'priceHighlight' as const,
        title: i18n._(t`Выделить цену`),
        priceLabel: i18n._(t`3 000 сум`),
        description: i18n._(t`Цена заметнее среди похожих предложений — проще сравнить и выбрать`),
        enabled: draft.services.priceHighlight,
      },
      {
        key: 'colorHighlight' as const,
        title: i18n._(t`Цветное выделение`),
        priceLabel: i18n._(t`5 000 сум`),
        description: i18n._(t`Карточка выделяется цветом в поиске и на главной — ловит взгляд`),
        enabled: draft.services.colorHighlight,
      },
      {
        key: 'urgent' as const,
        title: i18n._(t`Срочное объявление`),
        priceLabel: i18n._(t`8 000 сум`),
        description: i18n._(t`Значок «Срочно» и приоритет в выдаче — быстрее находят покупатели`),
        enabled: draft.services.urgent,
      },
      {
        key: 'reels' as const,
        title: i18n._(t`Показы в Reels`),
        priceLabel: i18n._(t`7 000 сум`),
        description: i18n._(t`Дополнительные показы в формате коротких видео — охват новой аудитории`),
        badgeLabel: i18n._(t`Новинка`),
        enabled: draft.services.reels,
      },
      {
        key: 'autoRenew' as const,
        title: i18n._(t`Автопродление`),
        priceLabel: i18n._(t`2 000 сум`),
        description: i18n._(t`Продление без ручного действия — объявление не «потеряется» внезапно`),
        enabled: draft.services.autoRenew,
      },
    ],
    [draft.services, i18n],
  );

  const topDaysValueLabel = useMemo(() => {
    if (typeof draft.top.days === 'number') {
      return i18n._(t`${draft.top.days} дн.`);
    }
    return i18n._(t`Выбрать`);
  }, [draft.top.days, i18n]);

  const topDaysModalOptions = useMemo(() => {
    const costCaptionLabel = i18n._(t`Стоимость 1-го дня`);
    return PAID_SERVICES_TOP_DAY_OPTIONS.map((opt) => {
      let durationLabel: string;
      switch (opt.days) {
        case 3:
          durationLabel = i18n._(t`3 дня`);
          break;
        case 5:
          durationLabel = i18n._(t`5 дней`);
          break;
        case 7:
          durationLabel = i18n._(t`7 дней`);
          break;
        case 15:
          durationLabel = i18n._(t`15 дней`);
          break;
        case 20:
          durationLabel = i18n._(t`20 дней`);
          break;
        case 30:
          durationLabel = i18n._(t`30 дней`);
          break;
        default: {
          const fallback = opt as PaidServicesTopDayOption;
          durationLabel = i18n._(t`${fallback.days} дн.`);
          break;
        }
      }
      return {
        days: opt.days,
        durationLabel,
        costCaptionLabel,
        priceLabel: i18n._(t`${opt.firstDayPriceSom} сум`),
      };
    });
  }, [i18n]);

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: i18n._(t`Продвижение`),
      step1Subtitle: i18n._(t`Шаг 1: Выберите вид продвижения`),
      servicesTitle: i18n._(t`Услуги продвижения`),
      appliedServicesTitle: i18n._(t`Применяемые услуги`),
      previewSectionTitle: previewStrings.previewSectionTitle,
      previewMode: draft.previewChannel,
      onChangePreviewMode,
      previewVm,
      previewListing: PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING,
      previewUrgentBadgeLabel: previewStrings.urgentBadgeLabel,
      previewGrowthFooterMessage: previewStrings.growthFooterMessage,
      previewModeDesktopA11y: previewStrings.previewModeDesktopA11y,
      previewModeMobileA11y: previewStrings.previewModeMobileA11y,
      previewModeReelsA11y: previewStrings.previewModeReelsA11y,
      topDaysLabel: i18n._(t`Количество дней`),
      topDaysValueLabel,
      topTierHintMessage,
      topDaysModalTitle: i18n._(t`Выберите количество дней в топе`),
      topDaysModalCloseLabel: i18n._(t`Закрыть`),
      nextLabel: i18n._(t`Далее`),
      canProceed,
      serviceRows,
      appliedCalculatorRows,
      appliedPerDayLabel: i18n._(t`Сумма продвижения за 1 день`),
      appliedPerDayValue: formatSumAmount(i18n, appliedCalc.perDaySom),
      appliedTotalLabel: i18n._(t`Итого`),
      appliedTotalValue: formatSumAmount(i18n, appliedCalc.totalSomV1),
      topDaysModalOptions,
      selectedTopDays: pendingTopDays ?? draft.top.days,
      isTopDaysModalVisible,
      onPressBack,
      onToggleService,
      onOpenTopDaysModal,
      onPickTopDays,
      onCloseTopDaysModal,
      onPressNext,
    }),
    [
      appliedCalc,
      appliedCalculatorRows,
      canProceed,
      colors.settingsScreenCanvas,
      draft,
      i18n,
      isTopDaysModalVisible,
      onChangePreviewMode,
      onCloseTopDaysModal,
      onOpenTopDaysModal,
      onPickTopDays,
      onPressBack,
      onPressNext,
      onToggleService,
      previewStrings,
      previewVm,
      pendingTopDays,
      serviceRows,
      topDaysModalOptions,
      topDaysValueLabel,
      topTierHintMessage,
    ],
  );

  return <PaidServicesPromotionView {...viewProps} />;
}
