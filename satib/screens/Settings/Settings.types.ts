import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type SettingsBlockModel = {
  id: string;
  rows: SettingsActionRowModel[];
  backgroundColor: string;
};

export type SettingsScreenViewProps = {
  screenBg: string;
  topInset: number;
  cardBorder: string;
  separatorColor: string;
  bottomInset: number;
  blocks: SettingsBlockModel[];
  avatarUri: string | null;
  onAvatarChange: (uri: string | null) => void;
};

