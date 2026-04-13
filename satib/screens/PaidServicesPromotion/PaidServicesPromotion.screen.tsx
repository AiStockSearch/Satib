import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { PaidServicesAppliedRow } from '@/components/Molecules/PaidServicesAppliedRow';
import { Typography } from '@/components/Typography';
import { PaidServicesPromoBanner } from '@/screens/PaidServices/components/PaidServicesPromoBanner';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ms, s, vs } from '@/utils/scale';

import { PaidServicesPromotionServiceRow } from './components/PaidServicesPromotionServiceRow';
import { PaidServicesPromotionStepper } from './components/PaidServicesPromotionStepper';
import { TopDaysModal } from './components/TopDaysModal';
import type { PaidServicesPromotionViewProps } from './types';

export const PaidServicesPromotionView = memo(function PaidServicesPromotionView(props: PaidServicesPromotionViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: props.screenBg },
        card: {
          backgroundColor: theme.colors.backgroundSurface,
          borderColor: theme.colors.borderSubtle,
        },
        mutedText: { color: theme.colors.foregroundSubdued },
        divider: { backgroundColor: theme.colors.borderSubtle },
        topDaysRow: {
          backgroundColor: theme.colors.modalRowMutedBg,
          borderColor: theme.colors.borderSubtle,
        },
      }),
    [props.screenBg, theme.colors],
  );

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-promotion-screen'>
      <AppHeader variant='light' title={props.title} canGoBack onPressBack={props.onPressBack} />
      <View style={styles.body}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <PaidServicesPromotionStepper testID='paid-services-promotion-stepper' step1Subtitle={props.step1Subtitle} />

          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.servicesTitle}
          </Typography>
          <View style={[styles.card, themed.card]}>
            {props.serviceRows.map((row, idx) => (
              <View key={row.key}>
                <PaidServicesPromotionServiceRow
                  row={row}
                  onToggle={(value) => props.onToggleService(row.key, value)}
                />
                {row.key === 'top' && row.enabled ? (
                  <Pressable
                    testID='paid-services-promotion-top-days-trigger'
                    style={[styles.topDaysRow, themed.topDaysRow]}
                    onPress={props.onOpenTopDaysModal}
                    accessibilityRole='button'>
                    <Typography variant='caption' style={themed.mutedText}>
                      {props.topDaysLabel}
                    </Typography>
                    <View style={styles.topDaysValueCluster}>
                      <Typography weight='semibold'>{props.topDaysValueLabel}</Typography>
                      <SymbolView
                        name={'chevron.down' as React.ComponentProps<typeof SymbolView>['name']}
                        size={s(14)}
                        tintColor={theme.colors.foregroundSubdued}
                      />
                    </View>
                  </Pressable>
                ) : null}
                {row.key === 'top' && row.enabled ? (
                  <PaidServicesPromoBanner tone='success' message={props.topTierHintMessage} />
                ) : null}
                {idx < props.serviceRows.length - 1 ? <View style={[styles.rowDivider, themed.divider]} /> : null}
              </View>
            ))}
          </View>

          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.appliedServicesTitle}
          </Typography>
          <View style={[styles.card, themed.card]} testID='paid-services-promotion-applied-card'>
            {props.appliedCalculatorRows.map((row, idx) => (
              <View
                key={row.rowKey}
                style={idx > 0 ? styles.appliedRowSpacing : undefined}
                testID={`paid-services-promotion-applied-row-wrap-${row.rowKey}`}>
                <PaidServicesAppliedRow
                  label={row.label}
                  variant={row.variant}
                  testID={`paid-services-promotion-applied-row-${row.rowKey}`}
                />
              </View>
            ))}
            <View style={styles.appliedRowSpacing}>
              <PaidServicesAppliedRow
                label={props.appliedPerDayLabel}
                variant={{ type: 'text', value: props.appliedPerDayValue }}
                testID='paid-services-promotion-applied-per-day'
              />
            </View>
            <View style={styles.appliedRowSpacing}>
              <PaidServicesAppliedRow
                label={props.appliedTotalLabel}
                variant={{ type: 'text', value: props.appliedTotalValue }}
                valueWeight='semibold'
                testID='paid-services-promotion-applied-total'
              />
            </View>
          </View>

          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.previewTitle}
          </Typography>
          <View style={[styles.preview, themed.card]} testID='paid-services-promotion-preview' />
        </ScrollView>
        <View style={styles.footer}>
          <CtaButton
            testID='paid-services-promotion-next'
            label={props.nextLabel}
            onPress={props.onPressNext}
            disabled={!props.canProceed}
            fullWidth
            size='m'
          />
        </View>
      </View>
      <TopDaysModal
        visible={props.isTopDaysModalVisible}
        title={props.topDaysModalTitle}
        closeLabel={props.topDaysModalCloseLabel}
        options={props.topDaysModalOptions}
        selected={props.selectedTopDays}
        onPick={props.onPickTopDays}
        onClose={props.onCloseTopDaysModal}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { flex: 1 },
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(24),
  },
  sectionTitle: {
    fontSize: ms(18),
    lineHeight: vs(24),
    marginBottom: vs(10),
  },
  card: {
    borderWidth: 1,
    borderRadius: ms(14),
    paddingHorizontal: s(12),
    paddingVertical: vs(12),
    marginBottom: vs(14),
  },
  rowDivider: {
    height: 1,
    marginVertical: vs(12),
  },
  topDaysRow: {
    borderWidth: 1,
    borderRadius: ms(10),
    paddingHorizontal: s(10),
    paddingVertical: vs(9),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(8),
  },
  topDaysValueCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
  },
  appliedRowSpacing: {
    marginTop: vs(10),
  },
  preview: {
    height: vs(148),
    borderWidth: 1,
    borderRadius: ms(14),
    marginBottom: vs(12),
  },
  footer: {
    paddingHorizontal: s(16),
    paddingBottom: vs(14),
  },
});
