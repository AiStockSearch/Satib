import { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';

import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AdvertisementStatusStatItem, ListingActionItem, PaymentMethodSubmitPayload } from '@/components/Modal';
import { useWallet } from '@/core/react/contexts/WalletContext';
import type { AppRestyleTheme } from '@/theme';
import { adsApi } from '@/api/ads';
import { parseApiError } from '@/api/http/httpError';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';
import { PROMOTION_CATALOG, PROMOTION_IDS, type PromotionId } from '../Advertisement.promotions.catalog';
import {
  handleBackendNotReady,
  hasOnlyKnownPaidStatusCodes,
  openInDevelopment,
  runWithCommandLock,
  withSelectedAdGuard,
} from './useAdvertisementActions.guards';

function formatSum(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} сум`;
}

function getPromotionColorMeta(
  promotionId: PromotionId,
  colors: AppRestyleTheme['colors'],
): [string, string] {
  switch (promotionId) {
    case 'top':
      return [colors.promotionIconTop, colors.promotionWashTop];
    case 'price':
      return [colors.promotionIconPrice, colors.promotionWashPrice];
    case 'color':
      return [colors.promotionIconHighlight, colors.promotionWashColor];
    case 'urgent':
      return [colors.promotionIconUrgent, colors.promotionWashUrgent];
    case 'reels':
      return [colors.promotionIconReels, colors.promotionWashReels];
    case 'autorenew':
    default:
      return [colors.promotionIconAutorenew, colors.promotionWashAutorenew];
  }
}

type UseAdvertisementActionsDeps = {
  onSelectStatusListItem?: (id: string) => void;
  onOpenInDevelopment?: (payload: { title: string; description: string }) => void;
  /** Редактирование из меню «⋯» — тот же вход, что и кнопка «Редактировать» на карточке. */
  onPressEditListing?: (adId: string) => void;
  onDidMutateList?: () => void;
  resolvePaidStatusCodesByAdId?: (adId: string) => string[] | null;
  /** i18n-ready label list for status modal (prepared in connected). */
  statusListItems?: AdvertisementStatusStatItem[];
};

export function useAdvertisementActions(deps: UseAdvertisementActionsDeps = {}) {
  const {
    onSelectStatusListItem: onSelectStatusListItemFromDeps,
    onOpenInDevelopment,
    onPressEditListing,
    onDidMutateList,
    resolvePaidStatusCodesByAdId,
    statusListItems: statusListItemsFromDeps,
  } = deps;
  const { colors } = useTheme<AppRestyleTheme>();
  const {
    walletBalance,
    actions: { applyPromotionPayment },
  } = useWallet();
  const [selectedPromotionId, setSelectedPromotionId] = useState<PromotionId>('top');
  const [isAutoRenewEnabled, setIsAutoRenewEnabled] = useState(false);
  const [lastAutoRenewAction, setLastAutoRenewAction] = useState<'enable' | 'disable'>('enable');
  const [selectedAdId, setSelectedAdId] = useState<string | null>(null);
  const [isCommandInProgress, setIsCommandInProgress] = useState(false);
 
  const {
    visible: activePromotionsModalVisible,
    show: showActivePromotionsModal,
    hide: hideActivePromotionsModal,
  } = useModalVisible();
  const {
    visible: listingActionsModalVisible,
    show: showListingActionsModal,
    hide: hideListingActionsModal,
  } = useModalVisible();
  const {
    visible: deactivateModalVisible,
    show: showDeactivateModal,
    hide: hideDeactivateModal,
  } = useModalVisible();
  const {
    visible: statusListModalVisible,
    show: showStatusListModal,
    hide: hideStatusListModal,
  } = useModalVisible();
  const {
    visible: paymentMethodModalVisible,
    show: showPaymentMethodModal,
    hide: hidePaymentMethodModal,
  } = useModalVisible();
  const {
    visible: autoRenewSuccessModalVisible,
    show: showAutoRenewSuccessModal,
    hide: hideAutoRenewSuccessModal,
  } = useModalVisible();
  const {
    visible: autoRenewFailModalVisible,
    show: showAutoRenewFailModal,
    hide: hideAutoRenewFailModal,
  } = useModalVisible();

  const onPressDelete = useCallback((id: string) => {
    setSelectedAdId(id);
    showDeactivateModal();
  }, [showDeactivateModal]);
  const onPressMore = useCallback((id: string) => {
    setSelectedAdId(id);
    showListingActionsModal();
  }, [showListingActionsModal]);
  const onPressHeaderStatus = useCallback(() => {
    showStatusListModal();
  }, [showStatusListModal]);

  const getPaidStatusInfo = useCallback(
    (adId: string | null) => {
      if (!adId) return { raw: null, known: false };
      const codes = resolvePaidStatusCodesByAdId?.(adId) ?? null;
      const normalized = (codes ?? []).map((x) => String(x).trim()).filter(Boolean);
      if (!normalized.length) return { raw: null, known: false };
      const known = hasOnlyKnownPaidStatusCodes(normalized);
      return { raw: normalized.join(','), known };
    },
    [resolvePaidStatusCodesByAdId],
  );

  const activePromotionsItems = useMemo(() => {
    const codes = selectedAdId ? (resolvePaidStatusCodesByAdId?.(selectedAdId) ?? []) : [];
    const codeSet = new Set(codes.map((x) => String(x).trim()).filter(Boolean));

    const isActive = (promotionId: string) => {
      if (promotionId === 'top') return codeSet.has('TOP');
      if (promotionId === 'price') return codeSet.has('PRICE_HIGHLIGHT');
      if (promotionId === 'color') return codeSet.has('AD_HIGHLIGHT');
      if (promotionId === 'urgent') return codeSet.has('URGENT');
      if (promotionId === 'autorenew') return codeSet.has('AUTO_RENEW');
      return false;
    };

    const statusTextFor = (promotionId: string) => {
      if (codeSet.size === 0) return 'Не подключено';
      if (isActive(promotionId)) return 'Активно';
      return 'Не активно';
    };

    return PROMOTION_IDS.map((promotionId) => {
      const catalog = PROMOTION_CATALOG[promotionId];
      const price = catalog.price;
      const promotionColorMeta = getPromotionColorMeta(promotionId, colors);

      return {
        id: promotionId,
        title: catalog.title,
        amountText: `Пакет: ${formatSum(price)}${catalog.durationDays ? ` · ${catalog.durationDays} дн.` : ''}`,
        disabled: !catalog.isAvailable,
        disabledOpacity: catalog.isAvailable ? undefined : 0.45,
        dangerOutline: Boolean(catalog.dangerOutline),
        disabledReason: catalog.unavailableReason,
        statusText: statusTextFor(promotionId),
        statusColor: walletBalance < price ? colors.promotionStatusInsufficient : undefined,
        iconName: catalog.iconName,
        iconColor: promotionColorMeta[0],
        iconBg: promotionColorMeta[1],
      };
    });
  }, [colors, resolvePaidStatusCodesByAdId, selectedAdId, walletBalance]);
  const listingActionItems = useMemo<ListingActionItem[]>(
    () => [
      { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
      {
        id: 'autorenew',
        label: isAutoRenewEnabled ? 'Отключить автопродление' : 'Включить автопродление',
        iconName: 'arrow.triangle.2.circlepath',
      },
      { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', destructive: true },
    ],
    [isAutoRenewEnabled],
  );
  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () =>
      statusListItemsFromDeps ?? [
        { id: 'all', label: 'Все объявления', count: 2, showCount: false },
        { id: 'active', label: 'Активные', count: 1, showCount: false },
        { id: 'draft', label: 'Неопубликованные', count: 0, showCount: false },
        { id: 'moderation', label: 'На модерации', count: 1, showCount: false },
        { id: 'archive', label: 'Архив', count: 0, showCount: false },
        { id: 'rejected', label: 'Отклонённые', count: 0, showCount: false },
        { id: 'blocked', label: 'Заблокированные', count: 0, showCount: false },
      ],
    [statusListItemsFromDeps],
  );
  const onSelectStatusListItem = useCallback(
    (_id: string) => {
      // В первую очередь закрываем модалку, а затем уведомляем connected слой о выборе.
      hideStatusListModal();
      onSelectStatusListItemFromDeps?.(_id);
    },
    [hideStatusListModal, onSelectStatusListItemFromDeps]
  );

  const defaultAdvertiseAmount = useMemo(() => {
    const candidate = PROMOTION_CATALOG.top.price;
    return Number.isFinite(candidate) ? candidate : 0;
  }, []);

  const advertisePayAmount = useMemo(() => {
    return PROMOTION_CATALOG[selectedPromotionId]?.price ?? defaultAdvertiseAmount;
  }, [defaultAdvertiseAmount, selectedPromotionId]);

  const onPressAdvertise = useCallback((id: string) => {
    setSelectedAdId(id);
    const paidInfo = getPaidStatusInfo(id);
    if (paidInfo.raw && !paidInfo.known) {
      openInDevelopment(onOpenInDevelopment, `Неизвестный paidStatus из backend: ${paidInfo.raw}. Нужен маппинг paidStatus → UI-пакеты.`);
      return;
    }
    showActivePromotionsModal();
  }, [getPaidStatusInfo, onOpenInDevelopment, showActivePromotionsModal]);
  const runAutoRenew = useCallback(async () => {
    hideAutoRenewFailModal();

    const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
    if (!guardedAdId) return;

    if (isAutoRenewEnabled) {
      // Пока backend контракт toggle-off не уточнён — не делаем сетевой вызов.
      openInDevelopment(onOpenInDevelopment, 'Отключение автопродления требует уточнения backend-контракта (toggle-off).');
      return;
    }
    const payAmount = PROMOTION_CATALOG.autorenew.price;
    const isSuccess = walletBalance >= payAmount;
    if (isSuccess) {
      await runWithCommandLock(setIsCommandInProgress, async () => {
        try {
          await adsApi.bumpFree(guardedAdId);
          applyPromotionPayment({ methodId: 'wallet', payAmount, bonusEnabled: false });
          setIsAutoRenewEnabled(true);
          setLastAutoRenewAction('enable');
          showAutoRenewSuccessModal();
          onDidMutateList?.();
        } catch (err) {
          const parsed = parseApiError(err, 'Не удалось включить автопродление');
          // UX: используем существующую fail-модалку; подробности пока не выводим в UI.
          if (handleBackendNotReady(parsed, onOpenInDevelopment, 'Функция автопродления будет доступна после обновления сервера.')) {
            return;
          }
          showAutoRenewFailModal();
        }
      });
      return;
    }
    showAutoRenewFailModal();
  }, [
    applyPromotionPayment,
    hideAutoRenewFailModal,
    isAutoRenewEnabled,
    onDidMutateList,
    onOpenInDevelopment,
    selectedAdId,
    showAutoRenewFailModal,
    showAutoRenewSuccessModal,
    walletBalance,
  ]);

  const onSelectActivePromotion = useCallback(
    (promotionId: string) => {
      if (promotionId === 'reels' || !PROMOTION_CATALOG[promotionId as PromotionId]?.isAvailable) {
        hideActivePromotionsModal();
        openInDevelopment(onOpenInDevelopment, PROMOTION_CATALOG.reels.unavailableReason ?? 'Тариф Reels пока недоступен.');
        return;
      }
      if (!(promotionId in PROMOTION_CATALOG)) return;
      setSelectedPromotionId(promotionId as PromotionId);
      hideActivePromotionsModal();
      showPaymentMethodModal();
    },
    [hideActivePromotionsModal, onOpenInDevelopment, showPaymentMethodModal]
  );
  const onSelectListingAction = useCallback(
    (id: string) => {
      if (id === 'edit') {
        hideListingActionsModal();
        const adId = selectedAdId;
        if (adId && onPressEditListing) {
          onPressEditListing(adId);
          return;
        }
        onOpenInDevelopment?.({
          title: 'В разработке',
          description:
            'Редактирование объявлений будет подключено позже. Сейчас сохраняются только базовые действия (рекламирование/автопродление/архив).',
        });
        return;
      }
      if (id === 'promotions') {
        hideListingActionsModal();
        const paidInfo = getPaidStatusInfo(selectedAdId);
        if (paidInfo.raw && !paidInfo.known) {
          openInDevelopment(onOpenInDevelopment, `Неизвестный paidStatus из backend: ${paidInfo.raw}. Нужен маппинг paidStatus → UI-пакеты.`);
          return;
        }
        showActivePromotionsModal();
        return;
      }
      if (id === 'deactivate') {
        hideListingActionsModal();
        showDeactivateModal();
        return;
      }
      if (id === 'autorenew') {
        hideListingActionsModal();
        void runAutoRenew();
        return;
      }
      hideListingActionsModal();
    },
    [
      getPaidStatusInfo,
      hideListingActionsModal,
      onOpenInDevelopment,
      onPressEditListing,
      runAutoRenew,
      selectedAdId,
      showActivePromotionsModal,
      showDeactivateModal,
    ],
  );
  const onConfirmDeactivate = useCallback(async () => {
    hideDeactivateModal();

    const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
    if (!guardedAdId) return;

    await runWithCommandLock(setIsCommandInProgress, async () => {
      try {
        await adsApi.archiveAd(guardedAdId);
        onDidMutateList?.();
      } catch (err) {
        const parsed = parseApiError(err, 'Не удалось деактивировать объявление');
        if (handleBackendNotReady(parsed, onOpenInDevelopment, 'Функция деактивации будет доступна после обновления сервера.')) {
          return;
        }
        onOpenInDevelopment?.({
          title: 'Ошибка',
          description: parsed.message,
        });
      }
    });
  }, [hideDeactivateModal, onDidMutateList, onOpenInDevelopment, selectedAdId]);
  const onPayAdvertise = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      const guardedAdId = withSelectedAdGuard(selectedAdId, onOpenInDevelopment, (adId) => adId);
      if (!guardedAdId) return;

      const promotionId = String(selectedPromotionId) as PromotionId;
      const promotion = PROMOTION_CATALOG[promotionId];
      if (!promotion?.isAvailable || !promotion?.serviceCode || !promotion?.durationDays) {
        hidePaymentMethodModal();
        openInDevelopment(onOpenInDevelopment, promotion?.unavailableReason ?? 'Тариф недоступен.');
        return;
      }
      const promotionServiceCode = promotion.serviceCode;
      const promotionDurationDays = promotion.durationDays;

      // Product rule: пока используем только внутренний кошелёк.
      if (payload.methodId !== 'wallet') {
        hidePaymentMethodModal();
        openInDevelopment(onOpenInDevelopment, 'Сейчас для продвижения доступна только оплата из кошелька.');
        return;
      }

      await runWithCommandLock(setIsCommandInProgress, async () => {
        try {
          await adsApi.promoteAd(guardedAdId, {
            method: 'INTERNAL',
            services: [{ code: promotionServiceCode, durationDays: promotionDurationDays }],
            idempotencyKey: generateIdempotencyKey(),
            preferredCurrency: null,
          });

          // Wallet model: списываем только при оплате кошельком.
          if (payload.methodId === 'wallet') {
            applyPromotionPayment(payload);
          }

          hidePaymentMethodModal();
          onDidMutateList?.();
        } catch (err) {
          const parsed = parseApiError(err, 'Не удалось оплатить продвижение');
          if (handleBackendNotReady(parsed, onOpenInDevelopment, 'Оплата продвижения будет доступна после обновления сервера.')) {
            hidePaymentMethodModal();
            return;
          }
          onOpenInDevelopment?.({ title: 'Ошибка', description: parsed.message });
        }
      });
    },
    [
      applyPromotionPayment,
      hidePaymentMethodModal,
      onDidMutateList,
      onOpenInDevelopment,
      selectedAdId,
      selectedPromotionId,
    ]
  );

  return {
    activePromotionsModalVisible,
    hideActivePromotionsModal,
    listingActionsModalVisible,
    hideListingActionsModal,
    deactivateModalVisible,
    hideDeactivateModal,
    statusListModalVisible,
    hideStatusListModal,
    paymentMethodModalVisible,
    hidePaymentMethodModal,
    autoRenewSuccessModalVisible,
    hideAutoRenewSuccessModal,
    autoRenewSuccessTitle:
      lastAutoRenewAction === 'disable' ? 'Автопродление отключено' : 'Автопродление включено',
    autoRenewSuccessDescription:
      lastAutoRenewAction === 'disable'
        ? 'Автопродление больше не будет применяться к объявлению'
        : 'Объявление будет продлеваться автоматически',
    autoRenewFailModalVisible,
    hideAutoRenewFailModal,
    runAutoRenew,
    onPressDelete,
    onPressAdvertise,
    onPressMore,
    onPressHeaderStatus,
    activePromotionsItems,
    onSelectActivePromotion,
    listingActionItems,
    statusListItems,
    onSelectStatusListItem,
    onSelectListingAction,
    onConfirmDeactivate,
    advertisePayAmount,
    onPayAdvertise,
    isCommandInProgress,
    paymentGuard: isCommandInProgress ? () => ({ ok: false, reason: 'command-in-progress' }) : undefined,
  };
}
