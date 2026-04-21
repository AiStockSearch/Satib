import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import type { RoutesWithoutParams } from '@/navigation/types.helpers';
import { SymbolView } from 'expo-symbols';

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
  fullName: '',
  rating: '',
  reviewsCount: 0,
} as const;

class generateProfileHeaderDefaults {
  static generate(props: [string, RoutesWithoutParams, React.ComponentProps<typeof SymbolView>['name']]):any {
    const [id,navigateTo,leftIcon]=props
    return {
      id,
      labelKey: id,
      valueKey: id,
      leftIcon,
      navigateTo,
    } as const;
  }
}

export const PROFILE_FINANCE_ROW_TEMPLATES: ProfileRowTemplate[] = [
  generateProfileHeaderDefaults.generate(['balance', 'MyWallet', {
    ios: 'wallet.pass',
    android: 'wallet',
    web: 'wallet',
  }]),
  // generateProfileHeaderDefaults.generate(['bonuses', 'MyWallet', {
  //   ios: 'gift',
  //   android: 'redeem',
  //   web: 'redeem',
  // }]),
  // generateProfileHeaderDefaults.generate(['packageLeft', 'MyWallet', {
  //   ios: 'info.circle',
  //   android: 'info',
  //   web: 'info',
  // }]),
];

export const PROFILE_ACTION_ROW_TEMPLATES: ProfileRowTemplate[] = [
  generateProfileHeaderDefaults.generate(['myAdvertisements', 'Advertisement', {
    ios: 'info.circle',
    android: 'grid_view',
    web: 'grid_view',
  }]),
  generateProfileHeaderDefaults.generate(['messages', 'Chats', {
    ios: 'bubble.left',
    android: 'chat',
    web: 'chat',
  }]),
  generateProfileHeaderDefaults.generate(['notifications', 'Notifications', {
    ios: 'bell',
    android: 'notifications',
    web: 'notifications',
  }]),
  // generateProfileHeaderDefaults.generate(['paidServices', 'PaidServicesFlow', {
  //   ios: 'wand.and.stars',
  //   android: 'auto_fix_high',
  //   web: 'auto_fix_high',
  // }]),
  generateProfileHeaderDefaults.generate(['profileSettings', 'Settings', {
    ios: 'person.crop.circle.badge.gearshape',
    android: 'manage_accounts',
    web: 'manage_accounts',
  }]),
  generateProfileHeaderDefaults.generate(['reviews', 'Reviews', {
    ios: 'star',
    android: 'star_outline',
    web: 'star_outline',
  }]),
  generateProfileHeaderDefaults.generate(['payments', 'Payments', {
    ios: 'creditcard',
    android: 'credit_card',
    web: 'credit_card',
  }]),
  generateProfileHeaderDefaults.generate(['help', 'Help', {
    ios: 'questionmark.circle',
    android: 'help_outline',
    web: 'help_outline',
  }]),
];

export const PROFILE_LOGOUT_ROW_TEMPLATE: ProfileRowTemplate = {
  id: 'logout',
  labelKey: 'logout',
  leftIcon: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' } as any,
};

