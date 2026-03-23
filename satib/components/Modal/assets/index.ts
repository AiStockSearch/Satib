import type { ComponentType } from 'react';

import { FallbackIcon } from './icons/FallbackIcon';

export type ModalIconName =
  | 'flag'
  | 'edit'
  | 'deactivate'
  | 'autorenew'
  | 'promotion'
  | 'chat'
  | 'warning';

export type ModalIconProps = {
  size?: number;
  color?: string;
};

export const modalIcons: Record<ModalIconName, ComponentType<ModalIconProps>> = {
  flag: FallbackIcon,
  edit: FallbackIcon,
  deactivate: FallbackIcon,
  autorenew: FallbackIcon,
  promotion: FallbackIcon,
  chat: FallbackIcon,
  warning: FallbackIcon,
};

export function getModalIcon(name?: string) {
  if (!name) return FallbackIcon;
  return modalIcons[name as ModalIconName] ?? FallbackIcon;
}
