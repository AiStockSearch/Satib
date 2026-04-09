export type AdvertisementTitleSearchModalProps = {
  visible: boolean;
  /** Текущее значение поиска (подставляется при открытии). */
  value: string;
  onClose: () => void;
  /** Вызывается по «Применить». */
  onApply: (value: string) => void;
  testIDPrefix?: string;
};

