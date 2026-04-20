import { memo, useCallback } from 'react';
import { ScrollView, StyleSheet, ViewStyle, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import {
  PaidServicesPromotionPreview,
  PaidServicesPromotionPreviewFooter,
  PaidServicesPromotionPreviewModeSwitch,
} from '@/components/Organisms/PaidServicesPromotionPreview';
import { PaidServicesAppliedCalculatorSection } from '@/components/Organisms/PaidServicesAppliedCalculatorSection';
import { PaidServicesPromotionServicesSection } from '@/components/Organisms/PaidServicesPromotionServicesSection';
import { Typography } from '@/components/Typography';
import { AppHeader } from '@/wrapper/AppHeader';
import { vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import { PaidServicesPromotionStepper } from './components/PaidServicesPromotionStepper';
import { TopDaysModal } from './components/TopDaysModal';
import type { PaidServicesPromotionViewProps } from './types';


export const PaidServicesPromotionView = memo(function PaidServicesPromotionView(props: PaidServicesPromotionViewProps) {
  const canRenderContent = props.stateModel.status === 'content';
  const stylePreview = (): ViewStyle[] => {
    switch (props.previewMode) {
      case "desktop":
        return [{ flex: 1 }, {}]
      case "mobile":
        return [{ flexDirection: 'row' }, {}]
      case "reels":
        return [{ flexDirection: 'row' }, {
          paddingHorizontal: 0,
          paddingVertical: 0,
        }]
      default:
        return [{}, {}]
    }
  }
  const renderContent = useCallback(
    () => (
      <>
        <PaidServicesPromotionServicesSection
          sectionTitle={props.copy.servicesTitle}
          serviceRows={props.serviceRows}
          topDaysLabel={props.copy.topDaysLabel}
          topDaysValueLabel={props.topDaysValueLabel}
          topTierHintMessage={props.copy.topTierHintMessage}
          onToggleService={props.onToggleService}
          onOpenTopDaysModal={props.onOpenTopDaysModal}
        />

        <PaidServicesAppliedCalculatorSection
          sectionTitle={props.copy.appliedServicesTitle}
          appliedCalculatorRows={props.appliedCalculatorRows}
          appliedPerDayLabel={props.copy.appliedPerDayLabel}
          appliedPerDayValue={props.appliedPerDayValue}
          appliedTotalLabel={props.copy.appliedTotalLabel}
          appliedTotalValue={props.appliedTotalValue}
        />
        <View style={{ backgroundColor: '#FFFFFF', paddingHorizontal: vs(14), borderRadius: vs(10), paddingVertical: vs(12), paddingTop: vs(6), borderWidth: 1, borderColor: '#E4E4E4' }}>
          <Typography weight='semibold' style={props.customStyles.previewSectionTitle}>
            {props.copy.previewSectionTitle}
          </Typography>
          <View style={styles.previewModeSwitchSpacing}>
            <PaidServicesPromotionPreviewModeSwitch
              value={props.previewMode}
              onChange={props.onChangePreviewMode}
              desktopAccessibilityLabel={props.copy.previewModeDesktopA11y}
              mobileAccessibilityLabel={props.copy.previewModeMobileA11y}
              reelsAccessibilityLabel={props.copy.previewModeReelsA11y}
            />
          </View>
          <View style={stylePreview()[0]}>
            <View style={[props.customStyles.previewCard, stylePreview()[1]]} testID='paid-services-promotion-preview'>
              <PaidServicesPromotionPreview
                previewMode={props.previewMode}
                previewVm={props.previewVm}
                listingCore={props.previewListing}
                labels={{ urgentBadge: props.copy.previewUrgentBadgeLabel }}
              />
            </View>
          </View>
          <PaidServicesPromotionPreviewFooter message={props.copy.previewGrowthFooterMessage} />
        </View>

      </>
    ),
    [props],
  );

  return (
    <View style={[styles.root, props.customStyles.screen]} testID='paid-services-promotion-screen'>
      <AppHeader 
          backgroundColor={colorsConstants.mainColor.background}
          actionGlyphTint={colorsConstants.mainColor.text} 
      title={props.copy.title} canGoBack onPressBack={props.onPressBack} />
      <View style={styles.body}>
        <ScrollView contentContainerStyle={props.customStyles.scrollContent} showsVerticalScrollIndicator={false}>
          <PaidServicesPromotionStepper
            testID='paid-services-promotion-stepper'
            step1Subtitle={props.copy.step1Subtitle}
            active={[true,false]}
          />
          {canRenderContent ? renderContent() : null}
        </ScrollView>
        <View style={props.customStyles.footer}>
          <CtaButton
            testID='paid-services-promotion-next'
            label={props.copy.nextLabel}
            onPress={props.onPressNext}
            disabled={!props.canProceed}
            fullWidth
            size='m'
          />
        </View>
      </View>
      <TopDaysModal
        visible={props.isTopDaysModalVisible}
        title={props.copy.topDaysModalTitle}
        closeLabel={props.copy.topDaysModalCloseLabel}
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
  previewModeSwitchSpacing: {
    marginBottom: vs(10),
  },
});
