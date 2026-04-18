import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';

import { MARKETING_MAP_DEMO_MOSCOW_CENTER } from '@/components/Organisms/Marketing/MarketingMapBlock/marketingMapPreview.constants';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import type { AppStackParamList } from '@/navigation/types';

import { Linking } from 'react-native';
import { AboutView } from './About.screen';
import type { AboutViewModel } from './About.types';
import { useAboutCustomText } from './hooks/useAboutCustomText';
import { useNavigation } from '@react-navigation/native';

type Props = NativeStackScreenProps<AppStackParamList, 'About'>;

const useNavigationLinks = ({ copy }: { copy: any }) => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const onPressContactCta = useCallback(() => {
    navigation.navigate(APP_ROUTER.Contacts);
  }, [navigation]);

  const onPressAppStore = useCallback(() => {
    navigation.navigate(APP_ROUTER.Details, {
      itemId: 'home-app-store',
      title: copy.downloadAppStoreLabel,
    });
  }, [copy.downloadAppStoreLabel, navigation]);

  const onPressGooglePlay = useCallback(() => {
    navigation.navigate(APP_ROUTER.Details, {
      itemId: 'home-google-play',
      title: copy.downloadGooglePlayLabel,
    });
  }, [copy.downloadGooglePlayLabel, navigation]);

  const onPressAboutCta = useCallback(() => {
    navigation.navigate(APP_ROUTER.Details, {
      itemId: 'home-about',
      title: copy.aboutDetailsTitle,
    });
  }, [copy.aboutDetailsTitle, navigation]);

  return {
    onPressAboutCta,
    onPressContactCta,
    onPressAppStore,
    onPressGooglePlay,
  };
};

export function AboutScreen() {
  const copy = useAboutCustomText();
  const { openExternalUrls } = useExternalBrowserFlow({
    onReturn: () => undefined,
    onFailure: () => undefined,
  });

  const {
    onPressAboutCta,
    onPressContactCta,
    onPressAppStore,
    onPressGooglePlay
  } = useNavigationLinks({ copy });

  const vm = useMemo<AboutViewModel>(() => {
    return {
      headerTitle: copy.headerTitle,
      about: {
        pill: copy.aboutPill,
        title: copy.aboutTitle,
        description: copy.aboutDescription,
        ctaLabel: copy.aboutCtaLabel,
      },
      values: {
        title: copy.valuesTitle,
        subtitle: copy.valuesSubtitle,
        items: [
          {
            title: copy.valuesItemTitleSimplicity,
            description: copy.valuesItemDescriptionSimplicity,
          },
          {
            title: copy.valuesItemTitleSafety,
            description: copy.valuesItemDescriptionSafety,
          },
          {
            title: copy.valuesItemTitleTrust,
            description: copy.valuesItemDescriptionTrust,
          },
        ],
      },
      features: {
        title: copy.featuresTitle,
        items: [
          {
            title: copy.featuresItemTitleUi,
            description: copy.featuresItemDescriptionUi,
          },
          {
            title: copy.featuresItemTitleAssortment,
            description: copy.featuresItemDescriptionAssortment,
          },
          {
            title: copy.featuresItemTitleSupport,
            description: copy.featuresItemDescriptionSupport,
          },
        ],
      },
      download: {
        title: copy.downloadTitle,
        subtitle: copy.downloadSubtitle,
        appStoreLabel: copy.downloadAppStoreLabel,
        googlePlayLabel: copy.downloadGooglePlayLabel,
      },
      contacts: {
        title: copy.contactsTitle,
        subtitle: copy.contactsSubtitle,
        ctaLabel: copy.contactsCtaLabel,

        items: [
          { type: 'phone', label: copy.contactsPhoneLabel, value: copy.contactsPhoneValue },
          { type: 'time', label: copy.contactsWorkTimeLabel, value: copy.contactsWorkTimeValue },
          { type: 'email', label: copy.contactsEmailLabel, value: copy.contactsEmailValue },
          {
            type: 'address',
            label: copy.contactsAddressLabel,
            value: copy.contactsAddressValue,
          },
        ],
      },
      map: {
        caption: copy.mapCaption,
        mapLatitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.latitude,
        mapLongitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.longitude,
      },
      footer: {
        legalText: copy.footerLegalText,
        telegramLabel: copy.footerTelegramLabel,
        instagramLabel: copy.footerInstagramLabel,
      },
    };
  }, [copy]);

  const onPressContactRow = (type: 'phone' | 'email' | 'address') => {
    switch (type) {
      case 'phone': {
        const phone = vm.contacts.items.find((item) => item.type === 'phone')?.value;
        if (phone) void Linking.openURL(`tel:${phone}`);
        break;
      }
      case 'email': {
        const email = vm.contacts.items.find((item) => item.type === 'email')?.value;
        if (email) void Linking.openURL(`mailto:${email}`);
        break;
      }
      case 'address': {
        const address = vm.contacts.items.find((item) => item.type === 'address')?.value;
        const encodedAddress = address
          ? encodeURIComponent(address.replace(/\s+/g, ' ').trim())
          : undefined;
        if (!encodedAddress) break;
        void openExternalUrls([`https://www.google.com/maps/place/${encodedAddress}`]);
        break;
      }
    }
  };

  return (
    <AboutView
      vm={vm}
      onPressAboutCta={onPressAboutCta}
      onPressContactCta={onPressContactCta}
      onPressAppStore={onPressAppStore}
      onPressGooglePlay={onPressGooglePlay}
      onPressContactRow={onPressContactRow}
    />
  );
}

