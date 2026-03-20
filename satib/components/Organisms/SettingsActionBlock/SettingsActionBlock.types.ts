import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type SettingsActionBlockProps = {
  id: string;
  rows: SettingsActionRowModel[];
  testID?: string;
  backgroundColor: string;
  borderColor: string;
  separatorColor: string;
};

