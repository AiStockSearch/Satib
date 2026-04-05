import React, { memo } from 'react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { ActivePromotionsModal } from '@/components/Modal/ActivePromotionsModal';
import { AdvertisementStatusesModal } from '@/components/Modal/AdvertisementStatusesModal';
import { ListingActionsModal } from '@/components/Modal/ListingActionsModal';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { StatusModal } from '@/components/Modal/StatusModal';

import type { AdvertisementScreenModalsProps } from '@/types/advertisementScreen.types';

const noop = () => undefined;
const noopWithId = (_id: string) => undefined;

export const AdvertisementScreenModals = memo(function AdvertisementScreenModals({
  activePromotionsModalVisible,
  onCloseActivePromotionsModal,
  activePromotionsItems,
  onSelectActivePromotion,
  listingActionsModalVisible,
  onCloseListingActionsModal,
  onSelectListingAction,
  listingActionItems,
  listingActionsModalLoading,
  deactivateModalVisible,
  onConfirmDeactivate,
  onCloseDeactivateModal,
  statusListModalVisible,
  onCloseStatusListModal,
  onSelectStatusListItem,
  statusListItems,
  paymentMethodModalVisible,
  onClosePaymentMethodModal,
  advertisePayAmount,
  onPayAdvertise,
  paymentMethodModalGuard,
  autoRenewSuccessModalVisible,
  onCloseAutoRenewSuccessModal,
  autoRenewSuccessTitle,
  autoRenewSuccessDescription,
  autoRenewFailModalVisible,
  onCloseAutoRenewFailModal,
  onRetryAutoRenew,
  inDevelopmentModalVisible,
  inDevelopmentTitle,
  inDevelopmentDescription,
  onCloseInDevelopmentModal,
}: AdvertisementScreenModalsProps) {
  return (
    <>
      <ActivePromotionsModal
        visible={activePromotionsModalVisible ?? false}
        title='Активные продвижения'
        closeLabel='Закрыть'
        onClose={onCloseActivePromotionsModal ?? noop}
        items={activePromotionsItems ?? []}
        onSelectItem={onSelectActivePromotion}
      />
      <ListingActionsModal
        visible={listingActionsModalVisible ?? false}
        onClose={onCloseListingActionsModal ?? noop}
        items={listingActionItems ?? []}
        isLoading={listingActionsModalLoading ?? false}
        onSelect={onSelectListingAction ?? noopWithId}
      />
      <AdvertisementStatusesModal
        visible={statusListModalVisible ?? false}
        onClose={onCloseStatusListModal ?? noop}
        items={statusListItems ?? []}
        onSelect={onSelectStatusListItem ?? noopWithId}
      />
      <ActionModal
        visible={deactivateModalVisible ?? false}
        title='Деактивировать объявление?'
        description='Оно перестанет отображаться в поиске и ленте'
        primaryLabel='Деактивировать'
        secondaryLabel='Отмена'
        onPrimaryPress={onConfirmDeactivate ?? noop}
        onSecondaryPress={onCloseDeactivateModal ?? noop}
        testIDPrefix='advertisement-deactivate'
      />
      <PaymentMethodModal
        visible={paymentMethodModalVisible ?? false}
        onClose={onClosePaymentMethodModal ?? noop}
        payAmount={advertisePayAmount ?? 0}
        guard={paymentMethodModalGuard}
        onPay={onPayAdvertise}
      />
      <StatusModal
        visible={autoRenewSuccessModalVisible ?? false}
        title={autoRenewSuccessTitle ?? 'Автопродление включено'}
        description={autoRenewSuccessDescription ?? 'Объявление будет продлеваться автоматически'}
        buttonLabel='Понятно'
        onClose={onCloseAutoRenewSuccessModal ?? noop}
        testIDPrefix='advertisement-autorenew-success'
      />
      <ActionModal
        visible={autoRenewFailModalVisible ?? false}
        title='Не удалось включить автопродление'
        description='Недостаточно средств на кошельке. Пополните баланс и попробуйте снова.'
        primaryLabel='Повторить'
        secondaryLabel='Отмена'
        onPrimaryPress={onRetryAutoRenew ?? noop}
        onSecondaryPress={onCloseAutoRenewFailModal ?? noop}
        testIDPrefix='advertisement-autorenew-fail'
      />
      <ActionModal
        visible={inDevelopmentModalVisible ?? false}
        title={inDevelopmentTitle ?? ''}
        description={inDevelopmentDescription ?? ''}
        primaryLabel='Понятно'
        secondaryLabel='Закрыть'
        onPrimaryPress={onCloseInDevelopmentModal ?? noop}
        onSecondaryPress={onCloseInDevelopmentModal ?? noop}
        testIDPrefix='advertisement-in-development'
      />
    </>
  );
});
