import { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { PaidServicesAppliedCalculatorSection } from '@/components/Organisms/PaidServicesAppliedCalculatorSection';
import { PaidServicesPromotionServicesSection } from '@/components/Organisms/PaidServicesPromotionServicesSection';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ms, s, vs } from '@/utils/scale';

import { PaidServicesPromotionPreviewFooter } from './components/PaidServicesPromotionPreviewFooter';
import { PaidServicesPromotionPreviewHost } from './components/PaidServicesPromotionPreviewHost';
import { PaidServicesPromotionPreviewModeSwitch } from './components/PaidServicesPromotionPreviewModeSwitch';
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
        previewSectionTitle: {
          fontSize: ms(18),
          lineHeight: vs(24),
          marginBottom: vs(10),
          color: theme.colors.foregroundRegular,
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

          <PaidServicesPromotionServicesSection
            sectionTitle={props.servicesTitle}
            serviceRows={props.serviceRows}
            topDaysLabel={props.topDaysLabel}
            topDaysValueLabel={props.topDaysValueLabel}
            topTierHintMessage={props.topTierHintMessage}
            onToggleService={props.onToggleService}
            onOpenTopDaysModal={props.onOpenTopDaysModal}
          />

          <PaidServicesAppliedCalculatorSection
            sectionTitle={props.appliedServicesTitle}
            appliedCalculatorRows={props.appliedCalculatorRows}
            appliedPerDayLabel={props.appliedPerDayLabel}
            appliedPerDayValue={props.appliedPerDayValue}
            appliedTotalLabel={props.appliedTotalLabel}
            appliedTotalValue={props.appliedTotalValue}
          />

          <Typography weight='semibold' style={themed.previewSectionTitle}>
            {props.previewSectionTitle}
          </Typography>
          <View style={styles.previewModeSwitchSpacing}>
            <PaidServicesPromotionPreviewModeSwitch
              value={props.previewMode}
              onChange={props.onChangePreviewMode}
              desktopAccessibilityLabel={props.previewModeDesktopA11y}
              mobileAccessibilityLabel={props.previewModeMobileA11y}
              reelsAccessibilityLabel={props.previewModeReelsA11y}
            />
          </View>
          <View style={[styles.preview, themed.card]} testID='paid-services-promotion-preview'>
            <PaidServicesPromotionPreviewHost
              mode={props.previewMode}
              vm={props.previewVm}
              listing={props.previewListing}
              urgentBadgeLabel={props.previewUrgentBadgeLabel}
            />
          </View>
          <PaidServicesPromotionPreviewFooter message={props.previewGrowthFooterMessage} />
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
  previewModeSwitchSpacing: {
    marginBottom: vs(10),
  },
  preview: {
    minHeight: vs(148),
    borderWidth: 1,
    borderRadius: ms(14),
    marginBottom: vs(12),
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(10),
    paddingVertical: vs(12),
  },
  footer: {
    paddingHorizontal: s(16),
    paddingBottom: vs(14),
  },
});
