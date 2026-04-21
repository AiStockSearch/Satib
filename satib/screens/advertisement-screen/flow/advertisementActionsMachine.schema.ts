import type { MachineSnapshot, StateMachineSchema } from '@/xstate/types';

import type { PromotionId } from '../Advertisement.promotions.catalog';

/** Узел UI: какая модалка действий по объявлению открыта. */
export type AdvertisementActionsState =
  | 'idle'
  | 'listingActions'
  | 'activePromotions'
  | 'paymentMethod'
  | 'paymentRedirect'
  | 'deactivateConfirm'
  | 'statusList'
  | 'autoRenewSuccess'
  | 'autoRenewFail';

export type AdvertisementActionsEvent =
  | 'OPEN_LISTING_ACTIONS'
  | 'CLOSE_LISTING_ACTIONS'
  | 'SHOW_ACTIVE_PROMOTIONS'
  | 'CLOSE_ACTIVE_PROMOTIONS'
  | 'OPEN_PAYMENT_METHOD'
  | 'CLOSE_PAYMENT_METHOD'
  | 'OPEN_PAYMENT_REDIRECT'
  | 'CLOSE_PAYMENT_REDIRECT'
  | 'OPEN_DEACTIVATE'
  | 'CLOSE_DEACTIVATE'
  | 'OPEN_STATUS_LIST'
  | 'CLOSE_STATUS_LIST'
  | 'OPEN_AUTO_RENEW_SUCCESS'
  | 'CLOSE_AUTO_RENEW_SUCCESS'
  | 'OPEN_AUTO_RENEW_FAIL'
  | 'CLOSE_AUTO_RENEW_FAIL';

export type AdvertisementActionsMachineContext = {
  selectedAdId: string | null;
  selectedPromotionId: PromotionId;
  isAutoRenewEnabled: boolean;
  lastAutoRenewAction: 'enable' | 'disable';
  paymentRedirectUrl: string | null;
  commandInProgress: boolean;
};

export function createInitialAdvertisementActionsMachineContext(): AdvertisementActionsMachineContext {
  return {
    selectedAdId: null,
    selectedPromotionId: 'top',
    isAutoRenewEnabled: false,
    lastAutoRenewAction: 'enable',
    paymentRedirectUrl: null,
    commandInProgress: false,
  };
}

const toIdle: Partial<Record<AdvertisementActionsEvent, { target: 'idle' }>> = {
  CLOSE_LISTING_ACTIONS: { target: 'idle' },
  CLOSE_ACTIVE_PROMOTIONS: { target: 'idle' },
  CLOSE_PAYMENT_METHOD: { target: 'idle' },
  CLOSE_PAYMENT_REDIRECT: {
    target: 'idle',
    assign: { paymentRedirectUrl: null } as Record<string, unknown>,
  },
  CLOSE_DEACTIVATE: { target: 'idle' },
  CLOSE_STATUS_LIST: { target: 'idle' },
  CLOSE_AUTO_RENEW_SUCCESS: { target: 'idle' },
  CLOSE_AUTO_RENEW_FAIL: { target: 'idle' },
};

/**
 * Одна модалка на экран; переходы только через события (async — через mergeContext + send).
 */
export const advertisementActionsMachineSchema: StateMachineSchema<
  AdvertisementActionsState,
  AdvertisementActionsEvent
> = {
  id: 'advertisementActions',
  initialState: 'idle',
  states: {
    idle: {
      on: {
        OPEN_LISTING_ACTIONS: { target: 'listingActions' },
        SHOW_ACTIVE_PROMOTIONS: { target: 'activePromotions' },
        OPEN_DEACTIVATE: { target: 'deactivateConfirm' },
        OPEN_STATUS_LIST: { target: 'statusList' },
        OPEN_PAYMENT_METHOD: { target: 'paymentMethod' },
        OPEN_PAYMENT_REDIRECT: { target: 'paymentRedirect' },
        OPEN_AUTO_RENEW_SUCCESS: { target: 'autoRenewSuccess' },
        OPEN_AUTO_RENEW_FAIL: { target: 'autoRenewFail' },
      },
    },
    listingActions: {
      on: {
        ...toIdle,
        SHOW_ACTIVE_PROMOTIONS: { target: 'activePromotions' },
        OPEN_DEACTIVATE: { target: 'deactivateConfirm' },
      },
    },
    activePromotions: {
      on: {
        ...toIdle,
        OPEN_PAYMENT_METHOD: { target: 'paymentMethod' },
      },
    },
    paymentMethod: {
      on: {
        ...toIdle,
        OPEN_PAYMENT_REDIRECT: { target: 'paymentRedirect' },
      },
    },
    paymentRedirect: {
      on: {
        ...toIdle,
      },
    },
    deactivateConfirm: {
      on: {
        ...toIdle,
      },
    },
    statusList: {
      on: {
        ...toIdle,
      },
    },
    autoRenewSuccess: {
      on: {
        ...toIdle,
      },
    },
    autoRenewFail: {
      on: {
        ...toIdle,
      },
    },
  },
};

export function advertisementMachineSnapshotToModalFlags(snapshot: MachineSnapshot<
  AdvertisementActionsState,
  AdvertisementActionsMachineContext
>): {
  activePromotionsModalVisible: boolean;
  listingActionsModalVisible: boolean;
  deactivateModalVisible: boolean;
  statusListModalVisible: boolean;
  paymentMethodModalVisible: boolean;
  paymentRedirectModalVisible: boolean;
  autoRenewSuccessModalVisible: boolean;
  autoRenewFailModalVisible: boolean;
} {
  const s = snapshot.state;
  return {
    activePromotionsModalVisible: s === 'activePromotions',
    listingActionsModalVisible: s === 'listingActions',
    deactivateModalVisible: s === 'deactivateConfirm',
    statusListModalVisible: s === 'statusList',
    paymentMethodModalVisible: s === 'paymentMethod',
    paymentRedirectModalVisible: s === 'paymentRedirect',
    autoRenewSuccessModalVisible: s === 'autoRenewSuccess',
    autoRenewFailModalVisible: s === 'autoRenewFail',
  };
}
