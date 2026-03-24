import { useCallback, useMemo, useState } from 'react';

import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AdvertisementStatusStatItem, ListingActionItem, PaymentMethodSubmitPayload } from '@/components/Modal';
import { useWallet } from '@/core/react/contexts/WalletContext';

const PROMOTION_PRICE_BY_ID: Record<string, number> = {
  top: 3000,
  price: 10000,
  color: 50000,
  urgent: 15000,
  reels: 7000,
  autorenew: 12000,
};

function formatSum(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} сум`;
}

export function useAdvertisementActions() {
  const {
    walletBalance,
    actions: { applyPromotionPayment },
  } = useWallet();
  const [selectedPromotionId, setSelectedPromotionId] = useState<keyof typeof PROMOTION_PRICE_BY_ID>('top');
  const [isAutoRenewEnabled, setIsAutoRenewEnabled] = useState(false);
  const [lastAutoRenewAction, setLastAutoRenewAction] = useState<'enable' | 'disable'>('enable');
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

  const onPressDelete = useCallback((_id: string) => {
    showDeactivateModal();
  }, [showDeactivateModal]);
  const onPressMore = useCallback((_id: string) => {
    showListingActionsModal();
  }, [showListingActionsModal]);
  const onPressHeaderStatus = useCallback(() => {
    showStatusListModal();
  }, [showStatusListModal]);

  const activePromotionsItems = useMemo(
    () => [
      {
        id: 'top',
        title: 'Поднятие в топ',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.top)}`,
        statusText: 'Осталось: 30 дней',
        statusColor: walletBalance < PROMOTION_PRICE_BY_ID.top ? '#DA354D' : undefined,
        iconName: 'chart.bar.fill',
        iconColor: '#6EC684',
        iconBg: 'rgba(110,198,132,0.18)' as const,
      },
      {
        id: 'price',
        title: 'Выделение цены',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.price)}`,
        statusText: 'Осталось: 1 день',
        statusColor: '#DA354D',
        iconName: 'tag.fill',
        iconColor: '#F0A85E',
        iconBg: 'rgba(240,168,94,0.18)' as const,
      },
      {
        id: 'color',
        title: 'Выделение цветом',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.color)}`,
        statusText: 'Осталось: 3 дня',
        statusColor: walletBalance < PROMOTION_PRICE_BY_ID.color ? '#DA354D' : '#FF9B21',
        iconName: 'pencil.and.outline',
        iconColor: '#68B5EA',
        iconBg: 'rgba(104,181,234,0.18)' as const,
      },
      {
        id: 'urgent',
        title: 'Срочное',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.urgent)}`,
        statusText: 'Осталось: 30 дней',
        statusColor: walletBalance < PROMOTION_PRICE_BY_ID.urgent ? '#DA354D' : undefined,
        iconName: 'bolt.fill',
        iconColor: '#F4C94F',
        iconBg: 'rgba(244,201,79,0.18)' as const,
      },
      {
        id: 'reels',
        title: 'Reels',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.reels)}`,
        statusText: 'Срок истек',
        statusColor: '#DA354D',
        iconName: 'play.rectangle.fill',
        iconColor: '#DC8195',
        iconBg: 'rgba(220,129,149,0.18)' as const,
      },
      {
        id: 'autorenew',
        title: 'Автопродление',
        amountText: `Пакет: ${formatSum(PROMOTION_PRICE_BY_ID.autorenew)}`,
        statusText: 'Включено',
        statusColor: walletBalance < PROMOTION_PRICE_BY_ID.autorenew ? '#DA354D' : '#949DA5',
        iconName: 'arrow.triangle.2.circlepath',
        iconColor: '#B18DDF',
        iconBg: 'rgba(177,141,223,0.18)' as const,
      },
    ],
    [walletBalance],
  );
  const listingActionItems = useMemo<ListingActionItem[]>(
    () => [
      { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
      {
        id: 'autorenew',
        label: isAutoRenewEnabled ? 'Отключить автопродление' : 'Включить автопродление',
        iconName: 'arrow.triangle.2.circlepath',
      },
      { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', iconColor: '#DA354D', textColor: '#DA354D' },
    ],
    [isAutoRenewEnabled],
  );
  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () => [
      { id: 'all', label: 'Все объявления', count: 2 },
      { id: 'active', label: 'Активные', count: 1 },
      { id: 'inactive', label: 'Неактивные', count: 0 },
      { id: 'moderation', label: 'На модерации', count: 1 },
      { id: 'archive', label: 'Архив', count: 0 },
    ],
    [],
  );
  const onSelectStatusListItem = useCallback((_id: string) => {
    hideStatusListModal();
  }, [hideStatusListModal]);

  const defaultAdvertiseAmount = useMemo(() => {
    const candidate = PROMOTION_PRICE_BY_ID.top;
    return Number.isFinite(candidate) ? candidate : 0;
  }, []);

  const advertisePayAmount = useMemo(() => {
    return PROMOTION_PRICE_BY_ID[selectedPromotionId] ?? defaultAdvertiseAmount;
  }, [defaultAdvertiseAmount, selectedPromotionId]);

  const onPressAdvertise = useCallback((_id: string) => {
    showActivePromotionsModal();
  }, [showActivePromotionsModal]);
  const runAutoRenew = useCallback(() => {
    hideAutoRenewFailModal();
    if (isAutoRenewEnabled) {
      setIsAutoRenewEnabled(false);
      setLastAutoRenewAction('disable');
      showAutoRenewSuccessModal();
      return;
    }
    const payAmount = PROMOTION_PRICE_BY_ID.autorenew;
    const isSuccess = walletBalance >= payAmount;
    if (isSuccess) {
      applyPromotionPayment({ methodId: 'wallet', payAmount, bonusEnabled: false });
      setIsAutoRenewEnabled(true);
      setLastAutoRenewAction('enable');
      showAutoRenewSuccessModal();
      return;
    }
    showAutoRenewFailModal();
  }, [
    applyPromotionPayment,
    hideAutoRenewFailModal,
    isAutoRenewEnabled,
    showAutoRenewFailModal,
    showAutoRenewSuccessModal,
    walletBalance,
  ]);

  const onSelectActivePromotion = useCallback(
    (promotionId: string) => {
      if (!(promotionId in PROMOTION_PRICE_BY_ID)) return;
      setSelectedPromotionId(promotionId as keyof typeof PROMOTION_PRICE_BY_ID);
      hideActivePromotionsModal();
      showPaymentMethodModal();
    },
    [hideActivePromotionsModal, showPaymentMethodModal]
  );
  const onSelectListingAction = useCallback(
    (id: string) => {
      if (id === 'promotions') {
        hideListingActionsModal();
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
        runAutoRenew();
        return;
      }
      hideListingActionsModal();
    },
    [hideListingActionsModal, runAutoRenew, showActivePromotionsModal, showDeactivateModal],
  );
  const onConfirmDeactivate = useCallback(() => {
    hideDeactivateModal();
  }, [hideDeactivateModal]);
  const onPayAdvertise = useCallback(
    (payload: PaymentMethodSubmitPayload) => {
      applyPromotionPayment(payload);
      hidePaymentMethodModal();
    },
    [applyPromotionPayment, hidePaymentMethodModal]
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
  };
}
