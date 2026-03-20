import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type ProfileViewProps = {
  screenBg: string;
  name: string;
  /** Числовой рейтинг 0–5 для звёзд (см. ProfileSummary). */
  rating: number;
  /** Количество отзывов. */
  reviewsCount: number;

  financeRows: SettingsActionRowModel[];
  actionRows: SettingsActionRowModel[];
  logoutRows: SettingsActionRowModel[];

  separatorColor: string;
  bottomInset: number;
  topInset: number;
};

