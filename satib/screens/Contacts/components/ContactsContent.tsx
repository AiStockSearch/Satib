/* eslint-disable lingui/no-unlocalized-strings */
import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingContactsBlock } from '@/components/Organisms/Marketing/MarketingContactsBlock';
import { MarketingMapBlock } from '@/components/Organisms/Marketing/MarketingMapBlock';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

import type { ContactsHandlers, ContactsViewModel } from '../Contacts.types';

export type ContactsContentProps = {
  vm: ContactsViewModel;
} & ContactsHandlers;

export const ContactsContent = memo(function ContactsContent({
  vm,
  onPressBack,
  onPressContactCta,
  onPressContactRow,
}: ContactsContentProps) {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const backgroundColor = Colors[colorScheme].background;
  const iconColor = Colors[colorScheme].text;

  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={[styles.contentContainer, { paddingTop: insets.top, backgroundColor }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Pressable
          accessibilityRole='button'
          hitSlop={10}
          onPress={onPressBack}
          style={styles.backButton}
          testID='contacts-back'
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={20}
            tintColor={iconColor}
          />
        </Pressable>
      </View>

      <MarketingContactsBlock
        title={vm.contacts.title}
        subtitle={vm.contacts.subtitle}
        ctaLabel={vm.contacts.ctaLabel}
        items={vm.contacts.items}
        onPressCta={onPressContactCta}
        handlePressRow={onPressContactRow}
      />

      <View style={styles.mapWrap}>
        <MarketingMapBlock caption={vm.mapCaption} />
      </View>

      <LegalFooter />
    </ScrollView>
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
    backgroundColor: '#F2F3F5',
  },
  mapWrap: {
    paddingHorizontal: s(16),
  },
});

