import type React from 'react';
import type { SymbolView } from 'expo-symbols';

export type SettingsActionRowModel = {
  id: string;
  label: string;
  value?: string;
  badgeCount?: number;
  leftIcon?: React.ComponentProps<typeof SymbolView>['name'];
  kind?: 'default' | 'logout';
  onPress?: () => void;
};

export type SettingsActionRowProps = {
  row: SettingsActionRowModel;
  separatorColor: string;
  showSeparator: boolean;
  iconColor: string;
  /** Chevron tint; Cosmos / settings blocks may pass explicit hex. */
  chevronColor?: string;
};

