export type AboutViewModel = {
  headerTitle: string;

  about: {
    pill: string;
    title: string;
    description: string;
    ctaLabel: string;
  };

  values: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string }>;
  };

  features: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };

  download: {
    title: string;
    subtitle: string;
    appStoreLabel: string;
    googlePlayLabel: string;
  };

  contacts: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    items: Array<{ type: 'phone' | 'email' | 'address' | 'time'; label: string; value: string }>;
  };

  map: {
    caption: string;
    mapLatitude?: number;
    mapLongitude?: number;
  };

  useYandexMap: boolean;

  footer: {
    legalText: string;
    telegramLabel: string;
    instagramLabel: string;
  };
};

export type AboutHandlers = {
  onPressAboutCta: () => void;
  onPressContactCta: () => void;
  onPressAppStore: () => void;
  onPressGooglePlay: () => void;
  onPressContactRow: (type: 'phone' | 'email' | 'address') => void;
};

