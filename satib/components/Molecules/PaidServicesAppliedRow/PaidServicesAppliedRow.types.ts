export type PaidServicesAppliedRowProps = {
  label: string;
  variant: { type: 'text'; value: string } | { type: 'check' };
  /** Вес значения при `variant.type === 'text'` (по умолчанию medium). */
  valueWeight?: 'medium' | 'semibold';
  testID?: string;
};
