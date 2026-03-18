export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
  Modal: { from?: 'tab-one' | 'tab-two' } | undefined;
};

export type AuthStackParamList = {
  SignIn: undefined;
};

export type AppStackParamList = {
  RootTabs: undefined;
  Details: { itemId: string; title?: string };
};

export type RootTabsParamList = {
  TabOne: undefined;
  TabTwo: undefined;
};
