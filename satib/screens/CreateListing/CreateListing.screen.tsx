import { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ListingWizardCtaDock } from '@/components/Molecules/ListingWizardCtaDock';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { PublishListingProgressModalScreen } from './components/PublishListingProgressModal';
import { createCreateListingStyles } from './CreateListing.styles';
import type { CreateListingViewProps } from './CreateListing.types';
import { renderCreateListingStep } from './steps/renderCreateListingStep';

export function CreateListingView({
  headerTitle,
  stepIndex,
  steps,
  stepProps,
  ctaVm,
  ctaPrimaryDisabled,
  onPressHeaderBack,
  onPressHeaderHome,
  headerHomeAccessibilityLabel,
  onPressPrimaryCta,
  onPressSecondaryCta,
  onPressPreviewCta,
  publishProgressModalVisible,
  publishProgressModalMode,
  publishProgressModalConfirmTitle,
  publishProgressModalConfirmDescription,
  publishProgressModalYesLabel,
  publishProgressModalNoLabel,
  publishProgressModalRunTitle,
  publishProgressModalEntries,
  publishProgressModalErrorSummary,
  publishProgressModalShowRunFooter,
  publishProgressModalRetryEnabled,
  publishProgressModalCloseLabel,
  publishProgressModalRetryLabel,
  publishProgressModalPublishRunDismissDisabled,
  onPublishProgressModalConfirmYes,
  onPublishProgressModalConfirmNo,
  onPublishProgressModalClose,
  onPublishProgressModalRetry,
  publishProgressModalTestIDPrefix,
}: CreateListingViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(
    () => createCreateListingStyles(theme.colors, insets.bottom),
    [insets.bottom, theme.colors],
  );

  const effectiveHeaderTitle = steps[stepIndex]?.title ?? headerTitle;
  const headerRightActions = useMemo(
    () => [
      {
        key: 'go-home',
        accessibilityLabel: headerHomeAccessibilityLabel,
        icon: stepIndex === 0 ? 'house.fill' : 'xmark',
        onPress: onPressHeaderHome,
        testID: 'listing-wizard-header-home',
      },
    ],
    [headerHomeAccessibilityLabel, onPressHeaderHome, stepIndex],
  );

  return (
    <>
    <View style={styles.root}>
      <AppHeader
        mode='title'
        backgroundColor={theme.colors.headerListingCanvasBg}
        actionGlyphTint={theme.colors.headerChromeGlyphOnPill}
        title={effectiveHeaderTitle}
        canGoBack
        goBack
        onPressBack={onPressHeaderBack}
        rightActions={headerRightActions}
        backButtonTestID='listing-wizard-header-back'
        titleTestID='listing-wizard-header-title'
        testID='listing-wizard-screen-header'
        withoutInsets={false}
      />

      <View style={styles.list}>{renderCreateListingStep(stepIndex, stepProps)}</View>

      <View style={styles.ctaDockOuter}>
        <ListingWizardCtaDock
          layout={ctaVm.layout}
          primaryLabel={ctaVm.primaryLabel}
          secondaryLabel={ctaVm.secondaryLabel}
          showSecondary={ctaVm.showSecondary}
          primaryDisabled={ctaPrimaryDisabled}
          previewLabel={ctaVm.previewLabel}
          onPressPrimary={onPressPrimaryCta}
          onPressSecondary={onPressSecondaryCta}
          onPressPreview={onPressPreviewCta}
        />
      </View>
    </View>
    <PublishListingProgressModalScreen
      visible={publishProgressModalVisible}
      mode={publishProgressModalMode}
      confirmTitle={publishProgressModalConfirmTitle}
      confirmDescription={publishProgressModalConfirmDescription}
      yesLabel={publishProgressModalYesLabel}
      noLabel={publishProgressModalNoLabel}
      runTitle={publishProgressModalRunTitle}
      entries={publishProgressModalEntries}
      errorSummary={publishProgressModalErrorSummary}
      showRunFooter={publishProgressModalShowRunFooter}
      retryEnabled={publishProgressModalRetryEnabled}
      closeLabel={publishProgressModalCloseLabel}
      retryLabel={publishProgressModalRetryLabel}
      publishRunDismissDisabled={publishProgressModalPublishRunDismissDisabled}
      onConfirmYes={onPublishProgressModalConfirmYes}
      onConfirmNo={onPublishProgressModalConfirmNo}
      onCloseRun={onPublishProgressModalClose}
      onRetryRun={onPublishProgressModalRetry}
      testIDPrefix={publishProgressModalTestIDPrefix}
    />
    </>
  );
}
