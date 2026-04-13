import React, { memo, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ms, s, vs } from '@/utils/scale';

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
        stepDotActive: { backgroundColor: theme.colors.highlightPrimary },
        stepDotIdle: { backgroundColor: theme.colors.borderSubtle },
        topDaysRow: {
          backgroundColor: theme.colors.modalRowMutedBg,
          borderColor: theme.colors.borderSubtle,
        },
        iconPlaceholder: {
          backgroundColor: theme.colors.modalRowPressedBg,
        },
      }),
    [props.screenBg, theme.colors],
  );

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-promotion-screen'>
      <AppHeader variant='light' title={props.title} canGoBack onPressBack={props.onPressBack} />
      <View style={styles.body}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.stepper} testID='paid-services-promotion-stepper'>
            <View style={[styles.stepDot, themed.stepDotActive]} />
            <View style={[styles.stepLine, themed.divider]} />
            <View style={[styles.stepDot, themed.stepDotIdle]} />
            <Typography variant='caption' style={[styles.stepLabel, themed.mutedText]}>
              {props.stepIndicatorLabel}
            </Typography>
          </View>

          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.servicesTitle}
          </Typography>
          <View style={[styles.card, themed.card]}>
            {props.serviceRows.map((row, idx) => (
              <View key={row.key}>
                <View style={styles.serviceRow}>
                  <View style={styles.serviceMeta}>
                    <View style={[styles.iconPlaceholder, themed.iconPlaceholder]} />
                    <View style={styles.serviceTextWrap}>
                      <Typography variant='body'>{row.title}</Typography>
                      {row.priceLabel ? (
                        <Typography variant='caption' style={themed.mutedText}>
                          {row.priceLabel}
                        </Typography>
                      ) : null}
                    </View>
                  </View>
                  <Switch
                    value={row.enabled}
                    onValueChange={(value) => props.onToggleService(row.key, value)}
                    testID={`paid-services-promotion-switch-${row.key}`}
                  />
                </View>
                {row.key === 'top' && row.enabled ? (
                  <Pressable
                    testID='paid-services-promotion-top-days-trigger'
                    style={[styles.topDaysRow, themed.topDaysRow]}
                    onPress={props.onOpenTopDaysModal}>
                    <Typography variant='caption' style={themed.mutedText}>
                      {props.topDaysLabel}
                    </Typography>
                    <Typography weight='semibold'>{props.topDaysValueLabel}</Typography>
                  </Pressable>
                ) : null}
                {idx < props.serviceRows.length - 1 ? <View style={[styles.rowDivider, themed.divider]} /> : null}
              </View>
            ))}
          </View>

          <Typography weight='semibold' style={styles.sectionTitle}>
            {props.appliedServicesTitle}
          </Typography>
          <View style={[styles.card, themed.card]} testID='paid-services-promotion-applied-card'>
            {props.appliedServicesLines.map((line, idx) => (
              <Typography key={`${line}-${idx}`} variant='caption' style={idx > 0 ? styles.appliedLine : undefined}>
                {line}
              </Typography>
            ))}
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
        choices={props.topDayChoices}
        selected={props.selectedTopDays}
        confirmLabel={props.topDaysConfirmLabel}
        onSelect={props.onSelectTopDaysChoice}
        onConfirm={props.onConfirmTopDays}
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
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(16),
  },
  stepDot: {
    width: s(10),
    height: s(10),
    borderRadius: 999,
  },
  stepLine: {
    width: s(20),
    height: 1,
    marginHorizontal: s(6),
  },
  stepLabel: {
    marginLeft: s(8),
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
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(8),
  },
  serviceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: s(10),
  },
  iconPlaceholder: {
    width: s(28),
    height: s(28),
    borderRadius: ms(8),
  },
  serviceTextWrap: {
    flex: 1,
  },
  rowDivider: {
    height: 1,
    marginVertical: vs(10),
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
  appliedLine: {
    marginTop: vs(6),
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
