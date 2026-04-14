export type AdvertisementTitleSearchModalProps = {
  visible: boolean;
  /** Текущее значение поиска (подставляется при открытии). */
  value: string;
  onClose: () => void;
  /** Вызывается по «Применить». */
  onApply: (value: string) => void;
  testIDPrefix?: string;
};

export type AdvertisementTitleSearchModalCopy = {
  title: string;
  close: string;
  label: string;
  placeholder: string;
  apply: string;
  cancel: string;
};

export type AdvertisementTitleSearchModalScreenProps = {
  visible: boolean;
  draft: string;
  copy: AdvertisementTitleSearchModalCopy;
  testIDPrefix: string;
  onClose: () => void;
  onApply: () => void;
  onDraftChange: (value: string) => void;
};

