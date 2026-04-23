import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';

import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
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
import { useCustomStyle } from './hooks/useCustomStyle';
import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import type { PromotionServiceKey } from './types';
import { usePaidServicesPromotionCustomText } from './usePaidServicesPromotionCustomText';
import { usePaidServicesPromotionConfig } from './usePaidServicesPromotionConfig';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

function PaidServicesPromotionScreenBase() {
  const { i18n } = useLingui();
  const customText = usePaidServicesPromotionCustomText();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { state, dispatch } = usePaidServicesFlow();
  const draft = state.promotion;

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );


  const previewChannelSafe: PromotionPreviewChannel =
    draft.previewChannel === 'reels' ? 'mobile' : draft.previewChannel;

  useEffect(() => {
    if (draft.previewChannel === 'reels') {
      dispatch({ type: 'promotion/set', payload: { ...draft, previewChannel: 'mobile' } });
    }
  }, [dispatch, draft]);

  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion.open',
      screen: 'PaidServicesPromotion',
      target: 'Screen',
      previewMode: previewChannelSafe,
    });
    return () => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion.close',
        screen: 'PaidServicesPromotion',
        target: 'Screen',
      });
    };
    // Open/close tracked once per mount for lifecycle diagnostics.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- snapshot at mount
  }, []);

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
      const next = mode === 'reels' ? 'mobile' : mode;
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion.preview_mode.change',
        screen: 'PaidServicesPromotion',
        target: 'PreviewModeSwitch',
        previewMode: next,
      });
      dispatch({
        type: 'promotion/set',
        payload: { ...draft, previewChannel: next },
      });
    },
    [dispatch, draft],
  );

  const topTierHintMessage = customText.topTierHintMessage;

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion.back.press',
      screen: 'PaidServicesPromotion',
      target: 'HeaderBack',
    });
    navigation.navigate(APP_ROUTER.Advertisement as never);
  }, [navigation]);

  const onToggleService = useCallback(
    (key: PromotionServiceKey, enabled: boolean) => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion.service.toggle',
        screen: 'PaidServicesPromotion',
        target: 'ServiceToggle',
        serviceKey: key,
        enabled,
      });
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
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion.top_days.open_modal',
      screen: 'PaidServicesPromotion',
      target: 'TopDaysSelector',
    });
    setPendingTopDays((value) => value ?? draft.top.days ?? PAID_SERVICES_TOP_DAY_CHOICES[0]);
    setTopDaysModalVisible(true);
  }, [draft.top.days]);

  const onPickTopDays = useCallback(
    (days: number) => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion.top_days.pick',
        screen: 'PaidServicesPromotion',
        target: 'TopDaysModal',
        days,
      });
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
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion.top_days.close_modal',
      screen: 'PaidServicesPromotion',
      target: 'TopDaysModal',
    });
    setPendingTopDays(undefined);
    setTopDaysModalVisible(false);
  }, []);

  const onPressNext = useCallback(() => {
    if (!canProceed) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion.next.blocked',
        screen: 'PaidServicesPromotion',
        target: 'NextButton',
      });
      return;
    }
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion.next.press',
      screen: 'PaidServicesPromotion',
      target: 'NextButton',
    });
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

  const copy = useMemo(
    () => ({
      title: customText.screenStrings.title,
      step1Subtitle: customText.screenStrings.step1Subtitle,
      servicesTitle: customText.screenStrings.servicesTitle,
      appliedServicesTitle: customText.screenStrings.appliedServicesTitle,
      previewSectionTitle: previewStrings.previewSectionTitle,
      previewUrgentBadgeLabel: previewStrings.urgentBadgeLabel,
      previewGrowthFooterMessage: previewStrings.growthFooterMessage,
      previewModeDesktopA11y: previewStrings.previewModeDesktopA11y,
      previewModeMobileA11y: previewStrings.previewModeMobileA11y,
      previewModeReelsA11y: previewStrings.previewModeReelsA11y,
      topDaysLabel: customText.screenStrings.topDaysLabel,
      topTierHintMessage,
      topDaysModalTitle: customText.screenStrings.topDaysModalTitle,
      topDaysModalCloseLabel: customText.screenStrings.topDaysModalCloseLabel,
      nextLabel: customText.screenStrings.nextLabel,
      appliedPerDayLabel: customText.screenStrings.appliedPerDayLabel,
      appliedTotalLabel: customText.screenStrings.appliedTotalLabel,
    }),
    [customText.screenStrings, previewStrings, topTierHintMessage],
  );

  const customStyles = useCustomStyle(colors.settingsScreenCanvas);
  const stateModel = useMemo(() => ({ status: 'content' as const }), []);

  const viewProps = useMemo(
    () => ({
      copy,
      customStyles,
      stateModel,
      previewMode: previewChannelSafe,
      onChangePreviewMode,
      previewVm,
      previewListing: PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING,
      topDaysValueLabel,
      canProceed,
      serviceRows,
      appliedCalculatorRows,
      appliedPerDayValue: formatSumAmount(i18n, appliedCalc.perDaySom),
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
      copy,
      customStyles,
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
      previewVm,
      pendingTopDays,
      serviceRows,
      stateModel,
      topDaysModalOptions,
      topDaysValueLabel,
    ],
  );

  return <PaidServicesPromotionView {...viewProps} />;
}

export const PaidServicesPromotionScreen = withRuntimeSafeScreen(PaidServicesPromotionScreenBase, {
  ...runtimeSafeScreenDefaults,
  screenName: 'PaidServicesPromotion',
});
