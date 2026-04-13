import { memo, useCallback, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { PaidServicesCheckoutFooter } from '@/components/Molecules/PaidServicesCheckoutFooter';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { PaidServicesPackageCard } from '@/screens/PaidServices/components/PaidServicesPackageCard';
import { PaidServicesPromoBanner } from '@/screens/PaidServices/components/PaidServicesPromoBanner';
import { ms, s, vs } from '@/utils/scale';

import type { PaidServicesPackagesViewProps } from './PaidServicesPackages.types';

export const PaidServicesPackagesView = memo(function PaidServicesPackagesView(props: PaidServicesPackagesViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: props.screenBg },
        termsLink: {
          marginTop: vs(4),
          marginBottom: vs(16),
          alignSelf: 'flex-start',
        },
        termsLinkText: {
          color: theme.colors.foregroundSubdued,
          fontSize: ms(13),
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
          {props.promoBannerMessage ? <PaidServicesPromoBanner message={props.promoBannerMessage} /> : null}
          <Pressable onPress={props.onPressTermsLink} style={themed.termsLink} testID='paid-services-packages-terms-link'>
            <Typography variant='caption' style={themed.termsLinkText}>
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
