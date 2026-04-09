import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type MenuBlockModel = {
  id: string;
  rows: SettingsActionRowModel[];
};

export type MenuHomeViewProps = {
  screenBg: string;
  cardBg: string;
  separatorColor: string;
  cardBorder: string;
  bottomInset: number;
  headerTitle: string;
  blocks: MenuBlockModel[];
  onPressBack: () => void;

  supportPhoneLabel: string;
  supportWorkHoursText: string;
  onPressSupportCall: () => void;
};

