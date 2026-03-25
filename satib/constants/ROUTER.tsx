import type { AppStackParamList, AuthStackParamList } from '@/navigation/types';

export const APP_ROUTER = {
  Home: 'Home',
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
  DeleteAccount: 'DeleteAccount',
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
} as const satisfies Record<keyof AppStackParamList, keyof AppStackParamList>;

export const AUTH_ROUTER = {
  SignInSmsStart: 'SignInSmsStart',
  SignInSmsConfirm: 'SignInSmsConfirm',
  SignInPassword: 'SignInPassword',
} as const satisfies Record<keyof AuthStackParamList, keyof AuthStackParamList>;
