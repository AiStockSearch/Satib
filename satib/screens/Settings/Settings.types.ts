import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type SettingsBlockModel = {
  id: string;
  rows: SettingsActionRowModel[];
  backgroundColor: string;
};

export type SettingsScreenViewProps = {
  screenBg: string;
  cardBorder: string;
  separatorColor: string;
  bottomInset: number;
  blocks: SettingsBlockModel[];
  headerTitle: string;
  onPressBack: () => void;
};

