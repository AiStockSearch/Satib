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
  type PromotionPreviewChannel,
} from '@/screens/PaidServices/domain/promotionDraft';
import { buildListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/buildListingPromotionPreviewVm';
import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import {
  buildAppliedCalculatorRowsVm,
  buildPromotionDraftByServiceToggle,
} from './PaidServicesPromotion.config';
import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import type { PromotionServiceKey } from './types';
import { usePaidServicesPromotionCustomText } from './usePaidServicesPromotionCustomText';
import { usePaidServicesPromotionConfig } from './usePaidServicesPromotionConfig';

export function PaidServicesPromotionScreen() {
  const { i18n } = useLingui();
  const customText = usePaidServicesPromotionCustomText();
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

  const appliedCalculatorRows = useMemo(
    () =>
      buildAppliedCalculatorRowsVm(appliedCalc.rows, {
        formatNumber: (value) => i18n.number(value),
        numberRowLabelByField: customText.numberRowLabelByField,
        numberRowFallbackLabel: customText.numberRowFallbackLabel,
        serviceLabelByField: customText.serviceLabelByField,
        serviceFallbackLabel: customText.serviceFallbackLabel,
      }),
    [
      appliedCalc.rows,
      customText.numberRowFallbackLabel,
      customText.numberRowLabelByField,
      customText.serviceFallbackLabel,
      customText.serviceLabelByField,
      i18n,
    ],
  );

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

  const previewStrings = customText.previewStrings;

  const onChangePreviewMode = useCallback(
    (mode: PromotionPreviewChannel) => {
      dispatch({
        type: 'promotion/set',
        payload: { ...draft, previewChannel: mode },
      });
    },
    [dispatch, draft],
  );

  const topTierHintMessage = customText.topTierHintMessage;

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onToggleService = useCallback(
    (key: PromotionServiceKey, enabled: boolean) => {
      const prev = draft;
      const next = buildPromotionDraftByServiceToggle(prev, key, enabled);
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

  const { serviceRows, topDaysValueLabel, topDaysModalOptions } = usePaidServicesPromotionConfig({
    services: draft.services,
    topDays: draft.top.days,
    i18n,
    serviceMetaByKey: customText.serviceMetaByKey,
    dayWordForms: customText.dayWordForms,
    topDaysSelectLabel: customText.topDaysSelectLabel,
    topDayCostCaptionLabel: customText.topDayCostCaptionLabel,
    formatSomLabel: (value) => `${i18n.number(value)} ${customText.currencySomLabel}`,
  });

  const viewProps = useMemo(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      title: customText.screenStrings.title,
      step1Subtitle: customText.screenStrings.step1Subtitle,
      servicesTitle: customText.screenStrings.servicesTitle,
      appliedServicesTitle: customText.screenStrings.appliedServicesTitle,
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
      topDaysLabel: customText.screenStrings.topDaysLabel,
      topDaysValueLabel,
      topTierHintMessage,
      topDaysModalTitle: customText.screenStrings.topDaysModalTitle,
      topDaysModalCloseLabel: customText.screenStrings.topDaysModalCloseLabel,
      nextLabel: customText.screenStrings.nextLabel,
      canProceed,
      serviceRows,
      appliedCalculatorRows,
      appliedPerDayLabel: customText.screenStrings.appliedPerDayLabel,
      appliedPerDayValue: formatSumAmount(i18n, appliedCalc.perDaySom),
      appliedTotalLabel: customText.screenStrings.appliedTotalLabel,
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
      customText.screenStrings,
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
