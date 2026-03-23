export type ActionModalScreenProps = {
  visible: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimaryPress: () => void;
  onSecondaryPress: () => void;
  primaryButtonColor: string;
  secondaryButtonColor: string;
  testIDPrefix: string;
};

export type ActionModalProps = {
  visible: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimaryPress: () => void;
  onSecondaryPress: () => void;
  primaryButtonColor?: string;
  secondaryButtonColor?: string;
  testIDPrefix?: string;
};
