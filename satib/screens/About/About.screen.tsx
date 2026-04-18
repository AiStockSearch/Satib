import { memo, useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingAboutBlock } from '@/components/Organisms/Marketing/MarketingAboutBlock';
import { MarketingContactsBlock } from '@/components/Organisms/Marketing/MarketingContactsBlock';
import { MarketingDownloadBlock } from '@/components/Organisms/Marketing/MarketingDownloadBlock';
import { MarketingFeaturesBlock } from '@/components/Organisms/Marketing/MarketingFeaturesBlock';
import { MarketingValuesBlock } from '@/components/Organisms/Marketing/MarketingValuesBlock';
import { useColorScheme } from '@/components/useColorScheme';
import Colors, { colors } from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from '@/utils/scale';
import type { AboutHandlers, AboutViewModel } from './About.types';

export type AboutViewProps = {
  vm: AboutViewModel;
} & AboutHandlers;

export const AboutView = memo(function AboutView({
  vm,
  onPressAboutCta,
  onPressContactCta,
  onPressAppStore,
  onPressGooglePlay,
  onPressContactRow,
}: AboutViewProps) {
  const insets = useSafeAreaInsets();
  const bg = colors.mainColor.background;

  const styles = useMemo(() => {
    return StyleSheet.create({
      content: {
        flexGrow: 1,
        paddingTop: insets.top,
        gap:vs(32),
        backgroundColor: bg,
      },
    });
  }, [bg, insets.top]);

  return (
    <ScrollView
      bounces={false}
      nestedScrollEnabled
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <MarketingAboutBlock
        pill={vm.about.pill}
        title={vm.about.title}
        description={vm.about.description}
        ctaLabel={vm.about.ctaLabel}
        onPressCta={onPressAboutCta}
      />
      <MarketingValuesBlock title={vm.values.title} subtitle={vm.values.subtitle} items={vm.values.items} />
      <MarketingFeaturesBlock title={vm.features.title} items={vm.features.items} />

      <MarketingDownloadBlock
        title={vm.download.title}
        subtitle={vm.download.subtitle}
        appStoreLabel={vm.download.appStoreLabel}
        googlePlayLabel={vm.download.googlePlayLabel}
        onPressAppStore={onPressAppStore}
        onPressGooglePlay={onPressGooglePlay}
      />
      <MarketingContactsBlock
        title={vm.contacts.title}
        subtitle={vm.contacts.subtitle}
        ctaLabel={vm.contacts.ctaLabel}
        items={vm.contacts.items}
        onPressCta={onPressContactCta}
        handlePressRow={onPressContactRow}
      />

      <LegalFooter />
    </ScrollView>
  );
});

