import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: undefined;
  App: NavigatorScreenParams<AppStackParamList>;
  Modal: { from?: 'tab-one' | 'tab-two' } | undefined;
};

export type AuthStackParamList = {
  SignIn: undefined;
};

export type AppStackParamList = {
  Home: undefined;
  Favorites: undefined;
  Chats: undefined;
  Profile: undefined;
  CreateListing: undefined;
  Details: { itemId: string; title?: string };
  Notifications: undefined;
  NotFound: undefined;
  HowToOrder: undefined;
};
