/* eslint-disable lingui/no-unlocalized-strings */
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { MarketingRequisitesBlock } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import type { OurCompanyHandlers, OurCompanyViewModel } from '../OurCompany.types';

export type OurCompanyContentProps = {
  vm: OurCompanyViewModel;
} & OurCompanyHandlers;

export const OurCompanyContent = memo(function OurCompanyContent({
  vm,
  onPressBack,
}: OurCompanyContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        scrollCanvas: { backgroundColor: colorsConstants.mainColor.background },
        backButton: { backgroundColor: colorsConstants.mainColor.background },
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
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
      />
      <ScrollView
        bounces={false}
        nestedScrollEnabled
        contentContainerStyle={[styles.contentContainer, themed.scrollCanvas]}
        showsVerticalScrollIndicator={false}
      >
          <MarketingRequisitesBlock
            title={vm.requisitesTitle}
            rows={vm.requisitesRows}
            testID='our-company-requisites-block'
          />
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
