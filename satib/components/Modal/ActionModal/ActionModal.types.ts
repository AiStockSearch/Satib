export type ActionModalScreenProps = {
  visible: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimaryPress: () => void;
  onSecondaryPress: () => void;
  testIDPrefix: string;
  /** Блокирует primary при мутации (RC-02). */
  primaryLoading?: boolean;
};

export type ActionModalProps = {
  visible: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimaryPress: () => void;
  onSecondaryPress: () => void;
  testIDPrefix?: string;
  primaryLoading?: boolean;
};
