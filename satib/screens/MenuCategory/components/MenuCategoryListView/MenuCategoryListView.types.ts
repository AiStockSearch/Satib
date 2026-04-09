import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type MenuCategoryListViewProps = {
  screenBg: string;
  cardBg: string;
  headerTitle: string;
  onPressBack: () => void;
  bottomInset: number;
  rows: SettingsActionRowModel[];
  separatorColor: string;
  cardBorder: string;
};

