/* eslint-disable lingui/no-unlocalized-strings */
import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingMapBlock } from '@/components/Organisms/Marketing/MarketingMapBlock';
import { MarketingRequisitesBlock } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

import type { OurCompanyHandlers, OurCompanyViewModel } from '../OurCompany.types';

export type OurCompanyContentProps = {
  vm: OurCompanyViewModel;
} & OurCompanyHandlers;

export const OurCompanyContent = memo(function OurCompanyContent({
  vm,
  onPressBack,
}: OurCompanyContentProps) {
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
      <View style={styles.headerRow} testID='our-company-header'>
        <Pressable
          testID='our-company-back-button'
          accessibilityRole='button'
          accessibilityLabel='Назад'
          hitSlop={10}
          onPress={onPressBack}
          style={styles.backButton}
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={20}
            tintColor={iconColor}
          />
        </Pressable>
      </View>

      <MarketingRequisitesBlock
        title={vm.requisitesTitle}
        rows={vm.requisitesRows}
        testID='our-company-requisites-block'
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
