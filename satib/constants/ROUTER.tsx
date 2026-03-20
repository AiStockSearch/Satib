import type { AppStackParamList, AuthStackParamList } from '@/navigation/types';

export const APP_ROUTER = {
  Home: 'Home',
  About: 'About',
  Favorites: 'Favorites',
  Chats: 'Chats',
  OurCompany: 'OurCompany',
  Contacts: 'Contacts',
  Policy: 'Policy',
  Profile: 'Profile',
  CreateListing: 'CreateListing',
  Details: 'Details',
  Notifications: 'Notifications',
  NotFound: 'NotFound',
  HowToOrder: 'HowToOrder',
} as const satisfies Record<keyof AppStackParamList, keyof AppStackParamList>;

export const AUTH_ROUTER = {
  SignIn: 'SignIn',
} as const satisfies Record<keyof AuthStackParamList, keyof AuthStackParamList>;
