export type SmoothToggleSwitchProps = {
  value: boolean;
  onValueChange: (nextValue: boolean) => void;
  testID?: string;
  disabled?: boolean;
};
