/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingMapBlock } from '@/components/Organisms/Marketing/MarketingMapBlock';
import { MarketingRequisitesBlock } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';

import type { OurCompanyHandlers, OurCompanyViewModel } from '../OurCompany.types';
import { AppHeader } from '@/wrapper/AppHeader';

export type OurCompanyContentProps = {
  vm: OurCompanyViewModel;
} & OurCompanyHandlers;

export const OurCompanyContent = memo(function OurCompanyContent({
  vm,
  onPressBack,
}: OurCompanyContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        scrollCanvas: { backgroundColor: colors.backgroundRegular },
        backButton: { backgroundColor: colors.staticInfoBackButtonBg },
      }),
    [colors]
  );

  return (
    <ScrollView
      bounces={false}
      nestedScrollEnabled
      contentContainerStyle={[styles.contentContainer, themed.scrollCanvas]}
      showsVerticalScrollIndicator={false}
    >

      <AppHeader
        title={''}
        goBack={true}
        canGoBack={true}
        onPressBack={onPressBack}
        backgroundColor='#ffffff'
        actionGlyphTint='#000000'
      />

      <View style={{ backgroundColor: '#ffffff',paddingBottom: vs(30) }}>
        <MarketingRequisitesBlock
          title={vm.requisitesTitle}
          rows={vm.requisitesRows}
          testID='our-company-requisites-block'
        />
      </View>
      {/* <View style={styles.mapWrap}>
        <MarketingMapBlock
          caption={vm.mapCaption}
          testID='our-company-marketing-map'
          latitude={vm.mapLatitude}
          longitude={vm.mapLongitude}
        />
      </View> */}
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
  },
  mapWrap: {
    paddingHorizontal: s(16),
  },
});
