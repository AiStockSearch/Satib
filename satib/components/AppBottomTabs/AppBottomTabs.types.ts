export type AppTabKey = 'Home' | 'Favorites' | 'Chats' | 'Profile';

export type AppBottomTabsRef = {
  setActiveTab: (tab: AppTabKey) => void;
  setVisible: (visible: boolean) => void;
};

/** Бейдж на иконке таба: точка (чаты) или число (избранное). */
export type AppBottomTabsIconBadge =
  | Readonly<{ kind: 'dot'; accessibilityLabel: string }>
  | Readonly<{ kind: 'count'; count: number; accessibilityLabel: string }>;

export type AppBottomTabsViewProps = {
  activeTab: AppTabKey;
  onTabPress: (tab: AppTabKey) => void;
  onTabLongPress?: (tab: AppTabKey) => void;
  onCtaPress: () => void;
  /** Подпись a11y для центральной CTA — готовится в connected (Lingui). */
  ctaAccessibilityLabel: string;
  /** Бейдж «новое в чатах» — подпись готовится в connected. */
  chatsIconBadge?: AppBottomTabsIconBadge;
  /** Бейдж «N в избранном» — счётчик из Famous, подпись в connected (Lingui plural). */
  favoritesIconBadge?: AppBottomTabsIconBadge;
  visible?: boolean;
  testID?: string;
};
