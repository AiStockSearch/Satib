import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { PaidServicesCheckoutFooter } from '@/components/Molecules/PaidServicesCheckoutFooter';
import PaidServicesPromoBanner, { usePaidServicesPromoBannerLayout } from '@/components/Molecules/PaidServicesPromoBanner';
import { PaidServicesPackageCard } from '@/components/Organisms/PaidServicesPackageCard/PaidServicesPackageCard';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { SvgXml } from 'react-native-svg';
import type { PaidServicesPackagesViewProps } from './PaidServicesPackages.types';


const svg = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 15.75C12.7279 15.75 15.75 12.7279 15.75 9C15.75 5.27208 12.7279 2.25 9 2.25C5.27208 2.25 2.25 5.27208 2.25 9C2.25 12.7279 5.27208 15.75 9 15.75Z" stroke="#45484B" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 13.5C9.46599 13.5 9.84375 13.1222 9.84375 12.6562C9.84375 12.1903 9.46599 11.8125 9 11.8125C8.53401 11.8125 8.15625 12.1903 8.15625 12.6562C8.15625 13.1222 8.53401 13.5 9 13.5Z" fill="#45484B"/>
<path d="M9 10.125V9.5625C9.38938 9.5625 9.77002 9.44704 10.0938 9.23071C10.4175 9.01438 10.6699 8.7069 10.8189 8.34716C10.9679 7.98742 11.0069 7.59157 10.9309 7.20967C10.855 6.82777 10.6675 6.47697 10.3921 6.20163C10.1168 5.9263 9.76598 5.73879 9.38408 5.66283C9.00218 5.58687 8.60633 5.62585 8.24659 5.77486C7.88685 5.92387 7.57937 6.17621 7.36304 6.49997C7.14672 6.82373 7.03125 7.20437 7.03125 7.59375" stroke="#45484B" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const PaidServicesPackagesView = memo(function PaidServicesPackagesView(props: PaidServicesPackagesViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const {value,onLayout} = usePaidServicesPromoBannerLayout();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: props.screenBg },
        termsLink: {
          marginTop: vs(4),
          marginBottom: vs(16),
          alignSelf: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(3),
        },
        termsLinkText: {
          color: theme.colors.foregroundSubdued,
          fontSize: ms(13),
          lineHeight: vs(16),
        },
        scrollPad: {
          paddingHorizontal: s(16),
          paddingBottom: vs(24),
        },
      }),
    [props.screenBg, theme.colors],
  );

  const renderRow = useCallback(
    (row: PaidServicesPackagesViewProps['rows'][number]) => (
      <PaidServicesPackageCard
        key={row.id}
        testID={`paid-services-packages-row-${row.id}`}
        title={row.title}
        discountLabel={row.discountLabel}
        totalFormatted={row.totalFormatted}
        perUnitFormatted={row.perUnitFormatted}
        perUnitCaption={row.perUnitCaption}
        selected={row.selected}
        onPress={() => props.onSelectRow(row.id)}
      />
    ),
    [props],
  );


  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-packages-screen'>
      <AppHeader variant='light' title={props.title} canGoBack onPressBack={props.onPressBack} />
      <View style={styles.body}>
        <ScrollView style={styles.scroll} contentContainerStyle={themed.scrollPad} showsVerticalScrollIndicator={false}>
          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.sectionTitle}
          </Typography>
          {props.rows.map(renderRow)}
          {props.promoBannerMessage ?
          <View  onLayout={onLayout} style={{flex:1}}>
            <PaidServicesPromoBanner width={value.width} />
            </View>
            : null}
          <Pressable onPress={props.onPressTermsLink} style={themed.termsLink} testID='paid-services-packages-terms-link'>
            <SvgXml xml={svg} width={s(18)} height={s(18)} />
            <Typography weight='regular' style={themed.termsLinkText}>
              {props.termsLinkLabel}
            </Typography>
          </Pressable>
        </ScrollView>
        <PaidServicesCheckoutFooter
          bottomInset={props.bottomInset}
          footerSummaryLeft={props.footerSummaryLeft}
          footerTotalFormatted={props.footerTotalFormatted}
          proceedLabel={props.proceedLabel}
          proceedDisabled={props.proceedDisabled}
          onPressProceed={props.onPressProceed}
          termsCheckboxLabel={props.termsCheckboxLabel}
          termsAccepted={props.termsAccepted}
          onToggleTerms={props.onToggleTerms}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  sectionTitle: {
    marginBottom: vs(12),
    fontSize: ms(22),
    lineHeight: vs(28),
  },
});
