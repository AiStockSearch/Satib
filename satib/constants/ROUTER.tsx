import type {
  AppStackParamList,
  AuthStackParamList,
  ChatStackParamList,
  HomeStackParamList,
  MenuStackParamList,
} from '@/navigation/types';

/** Маршруты App + вложенный `ChatDialog` (ключ стека чатов, не корня App). */
type AppRouterMap = {
  [K in keyof AppStackParamList]: K;
} & {
  /** Nested Chats stack routes (not top-level App routes). */
  ChatDialog: keyof ChatStackParamList & 'ChatDialog';
  Help: keyof ChatStackParamList & 'Help';
  Faq: keyof ChatStackParamList & 'Faq';
  /** Nested Home stack routes (not top-level App routes). */
  HomeSubcategories: keyof HomeStackParamList & 'HomeSubcategories';
  HomeFeed: keyof HomeStackParamList & 'HomeFeed';
  HomeSearch: keyof HomeStackParamList & 'HomeSearch';
  /** Nested Menu stack routes (not top-level App routes). */
  MenuHome: keyof MenuStackParamList & 'MenuHome';
  MenuCategory: keyof MenuStackParamList & 'MenuCategory';
  MenuSubcategory: keyof MenuStackParamList & 'MenuSubcategory';
  MenuLocation: keyof MenuStackParamList & 'MenuLocation';
  Placeholder: keyof MenuStackParamList & 'Placeholder';
};

export const APP_ROUTER = {
  Home: 'Home',
  Menu: 'Menu',
  HomeFeed: 'HomeFeed',
  HomeSearch: 'HomeSearch',
  HomeSubcategories: 'HomeSubcategories',
  MenuHome: 'MenuHome',
  MenuCategory: 'MenuCategory',
  MenuSubcategory: 'MenuSubcategory',
  MenuLocation: 'MenuLocation',
  Placeholder: 'Placeholder',
  Settings: 'Settings',
  About: 'About',
  Favorites: 'Favorites',
  Chats: 'Chats',
  ChatDialog: 'ChatDialog',
  Help: 'Help',
  Faq: 'Faq',
  OurCompany: 'OurCompany',
  Contacts: 'Contacts',
  Policy: 'Policy',
  Profile: 'Profile',
  EditContacts: 'EditContacts',
  EditEmail: 'EditEmail',
  RequisitesSettings: 'RequisitesSettings',
  CreateListing: 'CreateListing',
  Details: 'Details',
  DetailsMap: 'DetailsMap',
  RealtyMap: 'RealtyMap',
  Notifications: 'Notifications',
  NotificationsSettings: 'NotificationsSettings',
  Advertisement: 'Advertisement',
  Reviews: 'Reviews',
  Payments: 'Payments',
  PaidServicesFlow: 'PaidServicesFlow',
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
