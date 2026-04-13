import type { PromotionDraft } from '../domain/promotionDraft';

/** Шаг пакетов: выбранный пакет, правовая галочка, продуктовая опция B (отдельно от terms). */
export type PaidServicesFlowPackagesState = {
  selectedPackageId: string;
  termsAccepted: boolean;
  /** Отдельная продуктовая опция; UI появится позже — пока только в состоянии флоу. */
  optionB: boolean;
  /**
   * Количество поднятий для калькулятора; если не задано — в connected подставляется adsCount выбранного пакета.
   */
  boostsCount: number | null;
};

/** Зарезервировано под экран «Размещение»; пока пустой объект-заглушка. */
export type PaidServicesPlacementState = Record<string, never>;

export type PaidServicesFlowFlags = {
  enteredPromotion: boolean;
};

export type PaidServicesFlowState = {
  packages: PaidServicesFlowPackagesState;
  placement: PaidServicesPlacementState;
  promotion: PromotionDraft;
  flowFlags: PaidServicesFlowFlags;
};

export type PaidServicesFlowAction =
  | { type: 'packages/set'; payload: Partial<PaidServicesFlowPackagesState> }
  | { type: 'promotion/set'; payload: PromotionDraft }
  | { type: 'placement/set'; payload: PaidServicesPlacementState }
  | { type: 'flowFlags/set'; payload: Partial<PaidServicesFlowFlags> };
