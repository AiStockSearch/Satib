import { memo } from 'react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { ActivePromotionsModal } from '@/components/Modal/ActivePromotionsModal';
import { AdvertisementStatusesModal } from '@/components/Modal/AdvertisementStatusesModal';
import { ListingActionsModal } from '@/components/Modal/ListingActionsModal';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { PaymentRedirectWebViewModal } from '@/components/Modal/PaymentRedirectWebViewModal/PaymentRedirectWebViewModal';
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
  selectedStatusListItemId,
  onCloseStatusListModal,
  onSelectStatusListItem,
  statusListItems,
  paymentMethodModalVisible,
  onClosePaymentMethodModal,
  advertisePayAmount,
  paymentMethodModalMethods,
  onPayAdvertise,
  paymentMethodModalGuard,
  paymentRedirectModalVisible,
  paymentRedirectUrl,
  onClosePaymentRedirectModal,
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
  modalsChromeCopy,
}: AdvertisementScreenModalsProps) {
  const chrome = modalsChromeCopy;
  return (
    <>
      <ActivePromotionsModal
        visible={activePromotionsModalVisible ?? false}
        title={chrome.activePromotionsTitle}
        closeLabel={chrome.activePromotionsCloseLabel}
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
        selectedId={selectedStatusListItemId}
        onClose={onCloseStatusListModal ?? noop}
        items={statusListItems ?? []}
        onSelect={onSelectStatusListItem ?? noopWithId}
      />
      <ActionModal
        visible={deactivateModalVisible ?? false}
        title={chrome.deactivateTitle}
        description={chrome.deactivateDescription}
        primaryLabel={chrome.deactivatePrimary}
        secondaryLabel={chrome.deactivateSecondary}
        onPrimaryPress={onConfirmDeactivate ?? noop}
        onSecondaryPress={onCloseDeactivateModal ?? noop}
        testIDPrefix='advertisement-deactivate'
      />
      <PaymentMethodModal
        visible={paymentMethodModalVisible ?? false}
        onClose={onClosePaymentMethodModal ?? noop}
        payAmount={advertisePayAmount ?? 0}
        methods={paymentMethodModalMethods}
        guard={paymentMethodModalGuard}
        onPay={onPayAdvertise}
      />
      <PaymentRedirectWebViewModal
        visible={paymentRedirectModalVisible ?? false}
        redirectUrl={paymentRedirectUrl ?? null}
        autoCloseUrlSubstrings={['payment/success', 'status=success', 'result=success', 'result=ok']}
        onAutoClose={onClosePaymentRedirectModal ?? noop}
        onClose={onClosePaymentRedirectModal ?? noop}
      />
      <StatusModal
        visible={autoRenewSuccessModalVisible ?? false}
        title={autoRenewSuccessTitle ?? chrome.autoRenewSuccessDefaultTitle}
        description={autoRenewSuccessDescription ?? chrome.autoRenewSuccessDefaultDescription}
        buttonLabel={chrome.autoRenewSuccessButton}
        onClose={onCloseAutoRenewSuccessModal ?? noop}
        testIDPrefix='advertisement-autorenew-success'
      />
      <ActionModal
        visible={autoRenewFailModalVisible ?? false}
        title={chrome.autoRenewFailTitle}
        description={chrome.autoRenewFailDescription}
        primaryLabel={chrome.autoRenewFailRetry}
        secondaryLabel={chrome.autoRenewFailCancel}
        onPrimaryPress={onRetryAutoRenew ?? noop}
        onSecondaryPress={onCloseAutoRenewFailModal ?? noop}
        testIDPrefix='advertisement-autorenew-fail'
      />
      <ActionModal
        visible={inDevelopmentModalVisible ?? false}
        title={inDevelopmentTitle ?? ''}
        description={inDevelopmentDescription ?? ''}
        primaryLabel={chrome.inDevelopmentPrimary}
        secondaryLabel={chrome.inDevelopmentSecondary}
        onPrimaryPress={onCloseInDevelopmentModal ?? noop}
        onSecondaryPress={onCloseInDevelopmentModal ?? noop}
        testIDPrefix='advertisement-in-development'
      />
    </>
  );
});
