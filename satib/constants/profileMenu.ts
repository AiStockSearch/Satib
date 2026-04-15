import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import type { RoutesWithoutParams } from '@/navigation/types.helpers';

type ProfileRowTemplate = Pick<SettingsActionRowModel, 'id' | 'leftIcon' | 'badgeCount'> & {
  labelKey:
    | 'balance'
    | 'bonuses'
    | 'packageLeft'
    | 'myAdvertisements'
    | 'messages'
    | 'notifications'
    | 'paidServices'
    | 'profileSettings'
    | 'reviews'
    | 'payments'
    | 'help'
    | 'logout';
  valueKey?: 'balance' | 'bonuses' | 'packageLeft';
  navigateTo?: RoutesWithoutParams;
};

export const PROFILE_HEADER_DEFAULTS = {
  fullName: 'Виктор Андреев',
  rating: '4.9',
  reviewsCount: 75,
} as const;

export const PROFILE_FINANCE_ROW_TEMPLATES: ProfileRowTemplate[] = [
  {
    id: 'balance',
    labelKey: 'balance',
    valueKey: 'balance',
    leftIcon: { ios: 'wallet.pass', android: 'wallet', web: 'wallet' } as any,
    navigateTo: 'MyWallet',
  },
  // {
  //   id: 'bonuses',
  //   labelKey: 'bonuses',
  //   valueKey: 'bonuses',
  //   leftIcon: { ios: 'gift', android: 'redeem', web: 'redeem' } as any,
  // },
  // {
  //   id: 'package-left',
  //   labelKey: 'packageLeft',
  //   valueKey: 'packageLeft',
  //   leftIcon: { ios: 'info.circle', android: 'info', web: 'info' } as any,
  // },
];

export const PROFILE_ACTION_ROW_TEMPLATES: ProfileRowTemplate[] = [
  {
    id: 'my-advertisements',
    labelKey: 'myAdvertisements',
    leftIcon: { ios: 'square.grid.2x2', android: 'grid_view', web: 'grid_view' } as any,
    navigateTo: 'Advertisement',
  },
  {
    id: 'messages',
    labelKey: 'messages',
    leftIcon: { ios: 'bubble.left', android: 'chat', web: 'chat' } as any,
    navigateTo: 'Chats' as unknown as RoutesWithoutParams,
  },
  {
    id: 'notifications',
    labelKey: 'notifications',
    leftIcon: { ios: 'bell', android: 'notifications', web: 'notifications' } as any,
    navigateTo: 'Notifications',
  },
  {
    id: 'paid-services',
    labelKey: 'paidServices',
    leftIcon: { ios: 'wand.and.stars', android: 'auto_fix_high', web: 'auto_fix_high' } as any,
    navigateTo: 'PaidServicesFlow',
  },
  {
    id: 'profile-settings',
    labelKey: 'profileSettings',
    leftIcon: { ios: 'person.crop.circle.badge.gearshape', android: 'manage_accounts', web: 'manage_accounts' } as any,
    navigateTo: 'Settings',
  },
  // {
  //   id: 'reviews',
  //   labelKey: 'reviews',
  //   leftIcon: { ios: 'star', android: 'star_outline', web: 'star_outline' } as any,
  //   navigateTo: 'Reviews',
  // },
  {
    id: 'payments',
    labelKey: 'payments',
    leftIcon: { ios: 'creditcard', android: 'credit_card', web: 'credit_card' } as any,
    navigateTo: 'Payments',
  },
  {
    id: 'help',
    labelKey: 'help',
    leftIcon: { ios: 'questionmark.circle', android: 'help_outline', web: 'help_outline' } as any,
  },
];

export const PROFILE_LOGOUT_ROW_TEMPLATE: ProfileRowTemplate = {
  id: 'logout',
  labelKey: 'logout',
  leftIcon: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' } as any,
};

