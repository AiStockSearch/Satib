import type { MarketingContactsBlockProps } from '@/components/Organisms/Marketing/MarketingContactsBlock';

export type ContactsViewModel = {
  contacts: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    items: MarketingContactsBlockProps['items'];
  };
  mapCaption: string;
  useYandexMap: boolean;
  mapLatitude?: number;
  mapLongitude?: number;
};

export type ContactsHandlers = {
  onPressBack: () => void;
  onPressContactCta: () => void;
  onPressContactRow: (label: 'phone' | 'email' | 'address') => void;
};

