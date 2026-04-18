export type PaidServicesSuccessVariant = 'promotion_single' | 'promotion_package' | null;

export type PaidServicesSuccessViewProps = {
  bottomInset: number;
  screenBg: string;
  title: string;
  /** Режим после оплаты продвижения на шаге выбора объявлений; null — классический экран «заказ оформлен». */
  successVariant: PaidServicesSuccessVariant;
  headline: string;
  detailMessage: string;
  orderLabel: string;
  orderRef: string;
  goProfileLabel: string;
  goHomeLabel: string;
  /** Вариант «одно объявление»: подписи и действия двух кнопок. */
  promotionSinglePrimaryLabel: string;
  promotionSingleSecondaryLabel: string;
  /** Вариант «несколько объявлений» (пакетное продвижение). */
  promotionPackagePrimaryLabel: string;
  promotionPackageSecondaryLabel: string;
  onPressBack: () => void;
  onPressGoProfile: () => void;
  onPressGoHome: () => void;
  onPressPromotionSinglePrimary: () => void;
  onPressPromotionSingleSecondary: () => void;
  onPressPromotionPackagePrimary: () => void;
  onPressPromotionPackageSecondary: () => void;
};
