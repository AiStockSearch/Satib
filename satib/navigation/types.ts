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
  Profile:undefined;
  About: undefined;
  Favorites: undefined;
  Chats: undefined;
  OurCompany: undefined;
  Contacts: undefined;
  Policy: undefined;
  CreateListing: undefined;
  Details: { itemId: string; title?: string };
  Notifications: undefined;
  NotFound: undefined;
  HowToOrder: undefined;
};
