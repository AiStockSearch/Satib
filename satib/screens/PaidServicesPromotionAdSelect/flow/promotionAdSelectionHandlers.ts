import type { Dispatch } from 'react';

import type {
  PaidServicesFlowAction,
  PaidServicesFlowState,
} from '@/screens/PaidServices/flow/paidServicesFlowTypes';

import type { PromotionAdSelectVm } from '../domain/promotionAdSelectVm';
import {
  buildNextSelectedAdIdsOnItemToggle,
  buildNextSelectedAdIdsOnToggleAll,
} from '../domain/promotionAdSelectVm';

export function createPromotionAdSelectionHandlers(params: {
  vm: PromotionAdSelectVm;
  selectedMode: PaidServicesFlowState['promotionAdSelection']['selectedMode'];
  dispatch: Dispatch<PaidServicesFlowAction>;
}) {
  const { vm, selectedMode, dispatch } = params;

  const onToggleItem = (adId: string) => {
    const nextSelectedAdIds = buildNextSelectedAdIdsOnItemToggle({
      pageItems: vm.pageItems,
      selectedAdIds: vm.selectedAdIds,
      selectedMode,
      adId,
    });

    if (nextSelectedAdIds === vm.selectedAdIds) {
      return;
    }

    dispatch({
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: nextSelectedAdIds,
        singleSelectedAdId: selectedMode === 'single' ? (nextSelectedAdIds[0] ?? null) : null,
      },
    });
  };

  const onToggleAllOnPage = () => {
    const nextSelectedAdIds = buildNextSelectedAdIdsOnToggleAll({
      pageItems: vm.pageItems,
      selectedAdIds: vm.selectedAdIds,
    });
    if (nextSelectedAdIds === vm.selectedAdIds) {
      return;
    }

    dispatch({
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: nextSelectedAdIds,
        singleSelectedAdId: selectedMode === 'single' ? (nextSelectedAdIds[0] ?? null) : null,
      },
    });
  };

  return {
    onToggleItem,
    onToggleAllOnPage,
  };
}
