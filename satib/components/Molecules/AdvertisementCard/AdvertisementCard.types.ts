import type { AdvertisementItemModel } from '@/components/Organisms/AdvertisementList';

/** User-facing strings for AdvertisementCard — prepare via Lingui in the parent or `useAdvertisementCardCopy`. */
export type AdvertisementCardCopy = {
  moderationBadge: string;
  advertiseCta: string;
  editCta: string;
  /** Подпись для кнопки «ещё» (VoiceOver / TalkBack). */
  moreMenuA11yLabel: string;
};

export type AdvertisementCardProps = {
  item: AdvertisementItemModel;
  copy: AdvertisementCardCopy;
  onPressAdvertise: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
  /** Тап по заголовку; без колбэка заголовок не интерактивен. */
  onPressTitle?: (item: AdvertisementItemModel) => void;
};

