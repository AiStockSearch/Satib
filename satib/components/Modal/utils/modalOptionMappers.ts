import type { ModalOptionItem } from '@/components/Molecules/Modal';

export function mapToModalOptionItem(input: {
  id: string;
  label: string;
  subtitle?: string;
  trailingText?: string;
  trailingCount?: number;
  disabled?: boolean;
}): ModalOptionItem {
  return {
    id: input.id,
    label: input.label,
    subtitle: input.subtitle,
    trailingText: input.trailingText,
    trailingCount: input.trailingCount,
    disabled: input.disabled,
    leading: { type: 'none' },
  };
}
