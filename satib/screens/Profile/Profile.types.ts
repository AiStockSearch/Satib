import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

export type ProfileViewProps = {
  screenBg: string;
  name: string;
  /** Числовой рейтинг 0–5 для звёзд (см. ProfileSummary). */
  rating: number;
  /** Количество отзывов. */
  reviewsCount: number;

  avatarUri: string | null;
  onAvatarUriChange: (uri: string | null, meta?: { assetId?: string }) => Promise<void>;

  financeRows: SettingsActionRowModel[];
  actionRows: SettingsActionRowModel[];
  logoutRows: SettingsActionRowModel[];

  separatorColor: string;
  blockBackgroundColor: string;
  blockBorderColor: string;
  bottomInset: number;
  topInset: number;
};

