import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { getFloatingBottomTabClearance } from '@/components/AppBottomTabs/metrics';
import { PaymentMethodModalScreen } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.screen';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ms, s, vs } from '@/utils/scale';

import { PaidServicesHubTabs } from './components/PaidServicesHubTabs';
import { PaidServicesPackageCard } from './components/PaidServicesPackageCard';
import { PaidServicesPromoBanner } from './components/PaidServicesPromoBanner';
import type { PaidServicesViewProps } from './PaidServices.types';

export const PaidServicesView = memo(function PaidServicesView(props: PaidServicesViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: props.screenBg },
        footer: {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.settingsRowSeparator,
          backgroundColor: theme.colors.settingsCardSurface,
          paddingHorizontal: s(16),
          paddingTop: vs(12),
          paddingBottom: Math.max(getFloatingBottomTabClearance(props.bottomInset), vs(12)),
        },
        summaryRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: vs(10),
        },
        summaryLeft: {
          color: theme.colors.foregroundRegular,
          flex: 1,
          marginRight: s(8),
        },
        summaryRight: {
          color: theme.colors.foregroundRegular,
          fontWeight: '700',
        },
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
    [props.bottomInset, props.screenBg, theme.colors],
  );

  const renderRow = useCallback(
    (row: PaidServicesViewProps['rows'][number]) => (
      <PaidServicesPackageCard
        key={row.id}
        testID={`paid-services-row-${row.id}`}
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
    <>
      <View style={[styles.root, themed.screen]} testID='paid-services-screen'>
        <AppHeader variant='light' title={props.title} canGoBack onPressBack={props.onPressBack} />
        <View style={styles.body}>
          <ScrollView style={styles.scroll} contentContainerStyle={themed.scrollPad} showsVerticalScrollIndicator={false}>
            <PaidServicesHubTabs
              active={props.mainTab}
              packagesLabel={props.packagesTabLabel}
              promotionLabel={props.promotionTabLabel}
              onChange={props.onChangeMainTab}
            />
            <Typography variant='heading2' weight='semibold' style={styles.sectionTitle}>
              {props.sectionTitle}
            </Typography>
            {props.rows.map(renderRow)}
            {props.promoBannerMessage ? <PaidServicesPromoBanner message={props.promoBannerMessage} /> : null}
            <Pressable onPress={props.onPressTermsLink} style={themed.termsLink} testID='paid-services-terms-link'>
              <Typography variant='caption' style={themed.termsLinkText}>
                {props.termsLinkLabel}
              </Typography>
            </Pressable>
          </ScrollView>
          <View style={themed.footer}>
            <View style={themed.summaryRow}>
              <Typography variant='body' weight='medium' style={themed.summaryLeft}>
                {props.footerSummaryLeft}
              </Typography>
              <Typography variant='body' weight='bold' style={themed.summaryRight}>
                {props.footerTotalFormatted}
              </Typography>
            </View>
            <CtaButton
              testID='paid-services-proceed'
              label={props.proceedLabel}
              onPress={props.onPressProceed}
              variant='primarySolid'
              size='m'
              disabled={props.proceedDisabled}
            />
            <View style={styles.checkboxWrap}>
              <SettingsFormCheckboxRow
                testID='paid-services-terms-checkbox'
                label={props.termsCheckboxLabel}
                checked={props.termsAccepted}
                onToggle={props.onToggleTerms}
              />
            </View>
          </View>
        </View>
      </View>
      <PaymentMethodModalScreen {...props.paymentSheet} />
    </>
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
  },
  checkboxWrap: {
    marginTop: vs(12),
  },
});
