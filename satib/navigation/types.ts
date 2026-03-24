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
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Favorites: undefined;
  Chats: undefined;
  ChatDialog: { chatId: string; title: string };
  OurCompany: undefined;
  Contacts: undefined;
  Policy: undefined;
  EditContacts: undefined;
  EditEmail: undefined;
  RequisitesSettings: undefined;
  DeleteAccount: undefined;
  CreateListing: undefined;
  Details: { itemId: string; title?: string };
  Notifications: undefined;
  NotificationsSettings: undefined;
  Advertisement: undefined;
  Reviews:
    | {
        mode?: 'my' | 'seller';
        sellerId?: string;
        sellerName?: string;
      }
    | undefined;
  Payments: undefined;
  MyWallet: undefined;
  NotFound: undefined;
  HowToOrder: undefined;
  RealEstateCategory: undefined;
  CategoryFilters:
    | {
        pickedMap?: {
          lat: number;
          lng: number;
          address: string;
          source: 'yandex' | 'webview';
        };
      }
    | undefined;
  CategoryFiltersMapPicker: {
    source: 'yandex' | 'webview';
    initialAddress?: string;
    initialLat?: number;
    initialLng?: number;
  };
};
