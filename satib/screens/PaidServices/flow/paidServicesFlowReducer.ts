import type { PaidServicesFlowAction, PaidServicesFlowState } from './paidServicesFlowTypes';

export function paidServicesFlowReducer(
  state: PaidServicesFlowState,
  action: PaidServicesFlowAction
): PaidServicesFlowState {
  switch (action.type) {
    case 'packages/set':
      return { ...state, packages: { ...state.packages, ...action.payload } };
    case 'promotion/set':
      return { ...state, promotion: action.payload };
    case 'promotionAdSelection/set': {
      const { pageState, ...promotionAdSelectionPayload } = action.payload;
      return {
        ...state,
        promotionAdSelection: {
          ...state.promotionAdSelection,
          ...promotionAdSelectionPayload,
          ...(pageState
            ? {
                pageState: {
                  ...state.promotionAdSelection.pageState,
                  ...pageState,
                },
              }
            : {}),
        },
      };
    }
    case 'placement/set':
      return { ...state, placement: action.payload };
    case 'flowFlags/set':
      return { ...state, flowFlags: { ...state.flowFlags, ...action.payload } };
    default:
      return state;
  }
}
