export type AppTabKey = 'Home' | 'Favorites' | 'Chats' | 'Profile';

export type AppBottomTabsRef = {
  setActiveTab: (tab: AppTabKey) => void;
  setVisible: (visible: boolean) => void;
};

export type AppBottomTabsViewProps = {
  activeTab: AppTabKey;
  onTabPress: (tab: AppTabKey) => void;
  onTabLongPress?: (tab: AppTabKey) => void;
  onCtaPress: () => void;
  unreadChats?: boolean;
  visible?: boolean;
  testID?: string;
};
