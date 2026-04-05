import type { AppStackParamList, AuthStackParamList, HomeStackParamList } from '@/navigation/types';

/** Маршруты App + вложенный `ChatDialog` (ключ стека чатов, не корня App). */
type AppRouterMap = {
  [K in keyof AppStackParamList]: K;
} & {
  ChatDialog: 'ChatDialog';
  /** Nested Home stack routes (not top-level App routes). */
  HomeSubcategories: keyof HomeStackParamList & 'HomeSubcategories';
  HomeFeed: keyof HomeStackParamList & 'HomeFeed';
};

export const APP_ROUTER = {
  Home: 'Home',
  HomeFeed: 'HomeFeed',
  HomeSubcategories: 'HomeSubcategories',
  Settings: 'Settings',
  About: 'About',
  Favorites: 'Favorites',
  Chats: 'Chats',
  ChatDialog: 'ChatDialog',
  OurCompany: 'OurCompany',
  Contacts: 'Contacts',
  Policy: 'Policy',
  Profile: 'Profile',
  EditContacts: 'EditContacts',
  EditEmail: 'EditEmail',
  RequisitesSettings: 'RequisitesSettings',
  CreateListing: 'CreateListing',
  Details: 'Details',
  Notifications: 'Notifications',
  NotificationsSettings: 'NotificationsSettings',
  Advertisement: 'Advertisement',
  Reviews: 'Reviews',
  Payments: 'Payments',
  MyWallet: 'MyWallet',
  NotFound: 'NotFound',
  HowToOrder: 'HowToOrder',
  RealEstateCategory: 'RealEstateCategory',
  CategoryFilters: 'CategoryFilters',
  CategoryFiltersMapPicker: 'CategoryFiltersMapPicker',
} as const satisfies AppRouterMap;

export const AUTH_ROUTER = {
  SignIn: 'SignIn',
  SignInPassword: 'SignInPassword',
  SignInSmsStart: 'SignInSmsStart',
  SignInSmsConfirm: 'SignInSmsConfirm',
} as const satisfies Record<keyof AuthStackParamList, keyof AuthStackParamList>;
