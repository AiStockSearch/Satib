/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingContactsBlock } from '@/components/Organisms/Marketing/MarketingContactsBlock';
import { MarketingMapBlock } from '@/components/Organisms/Marketing/MarketingMapBlock';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs, ms } from '@/utils/scale';

import type { ContactsHandlers, ContactsViewModel } from '../Contacts.types';
import { AppHeader } from '@/wrapper/AppHeader';

export type ContactsContentProps = {
  vm: ContactsViewModel;
} & ContactsHandlers;

export const ContactsContent = memo(function ContactsContent({
  vm,
  onPressBack,
  onPressContactCta,
  onPressContactRow,
}: ContactsContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        scrollCanvas: { backgroundColor: '#ffffff' },
        backButton: { backgroundColor: colors.staticInfoBackButtonBg },
      }),
    [colors]
  );

  return (
    <>
      <AppHeader
        title={''}
        goBack={true}
        canGoBack={true}
        onPressBack={onPressBack}
        backgroundColor='#ffffff'
        actionGlyphTint='#000000'
      />
    <ScrollView
      bounces={false}
      nestedScrollEnabled
      contentContainerStyle={[styles.contentContainer, themed.scrollCanvas]}
      showsVerticalScrollIndicator={false}
    >

<View style={{margin:vs(16),backgroundColor: '#ededed',borderRadius: ms(16)}}>
      <MarketingContactsBlock
        title={vm.contacts.title}
        subtitle={vm.contacts.subtitle}
        ctaLabel={vm.contacts.ctaLabel}
        items={vm.contacts.items}
        onPressCta={onPressContactCta}
        handlePressRow={onPressContactRow}
        />

        </View>

      {/* <View style={styles.mapWrap}>
        <MarketingMapBlock
          caption={vm.mapCaption}
          testID='contacts-marketing-map'
          latitude={vm.mapLatitude}
          longitude={vm.mapLongitude}
        />
      </View> */}

      <LegalFooter />
    </ScrollView>
    </>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: vs(20),
  },
  headerRow: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
  },
  backButton: {
    width: s(28),
    height: s(28),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(8),
  },
  mapWrap: {
    paddingHorizontal: s(16),
  },
});

