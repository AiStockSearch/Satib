export type AuthSegmentedTabId = 'login' | 'register';

export type AuthSegmentedTabsProps = {
  activeId: AuthSegmentedTabId;
  leftLabel: string;
  rightLabel: string;
  onChange: (next: AuthSegmentedTabId) => void;
  testIDPrefix?: string;
};

