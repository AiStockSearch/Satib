import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ListingWizardCtaDock } from '@/components/Molecules/ListingWizardCtaDock';
import { StatusModal } from '@/components/Modal/StatusModal/StatusModal';
import { PublishListingProgressModalScreen } from '../components/PublishListingProgressModal';
import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { createCreateListingStyles } from '../CreateListing.styles';
import type { CreateListingFlowParamList } from './CreateListingFlowParamList';
import { useCreateListingWizardVm } from './CreateListingWizardVmContext';
import { CREATE_LISTING_FLOW_ROUTER } from './CreateListingFlowRouter';

type CreateListingFlowNavigation = NativeStackNavigationProp<CreateListingFlowParamList>;

function routeNameByIndex(idx: ListingWizardStepIndex): keyof CreateListingFlowParamList {
  switch (idx) {
    case 0:
      return CREATE_LISTING_FLOW_ROUTER.Step0;
    case 1:
      return CREATE_LISTING_FLOW_ROUTER.Step1;
    case 2:
      return CREATE_LISTING_FLOW_ROUTER.Step2;
    case 3:
      return CREATE_LISTING_FLOW_ROUTER.Step3;
    case 4:
      return CREATE_LISTING_FLOW_ROUTER.Step4;
    case 5:
      return CREATE_LISTING_FLOW_ROUTER.Step5;
    case 6:
      return CREATE_LISTING_FLOW_ROUTER.Step6;
    case 7:
      return CREATE_LISTING_FLOW_ROUTER.Step7;
  }
}

export function CreateListingStepShell({
  stepIndex,
  children,
}: {
  stepIndex: ListingWizardStepIndex;
  children: React.ReactNode;
}) {
  const navigation = useNavigation<CreateListingFlowNavigation>();
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createCreateListingStyles(theme.colors, insets.bottom), [theme.colors, insets.bottom]);

  const { viewProps, categoryPickerSlotProps } = useCreateListingWizardVm();
  const headerTitle = viewProps.steps[stepIndex]?.title ?? viewProps.headerTitle;

  useEffect(() => {
    if (viewProps.stepIndex === stepIndex) return;

    if (viewProps.stepIndex > stepIndex) {
      navigation.navigate(routeNameByIndex(viewProps.stepIndex));
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(routeNameByIndex(viewProps.stepIndex));
  }, [navigation, stepIndex, viewProps.stepIndex]);

  const onPressHeaderBack = useCallback(() => {
    viewProps.onPressHeaderBack();
  }, [viewProps]);
  const headerRightActions = useMemo(
    () => [
      {
        key: 'go-home',
        accessibilityLabel: viewProps.headerHomeAccessibilityLabel,
        icon: stepIndex === 0 ? 'house.fill' : 'xmark',
        onPress: viewProps.onPressHeaderHome,
        testID: 'listing-wizard-header-home',
      },
    ],
    [stepIndex, viewProps.headerHomeAccessibilityLabel, viewProps.onPressHeaderHome],
  );

  return (
    <>
    <ListingWizardCategoryPickersProvider {...categoryPickerSlotProps}>
      <View style={styles.root}>
        <AppHeader
          mode='title'
          backgroundColor={theme.colors.headerListingCanvasBg}
          actionGlyphTint={theme.colors.headerChromeGlyphOnPill}
          title={headerTitle}
          canGoBack
          goBack
          onPressBack={onPressHeaderBack}
          rightActions={headerRightActions}
          backButtonTestID='listing-wizard-header-back'
          titleTestID='listing-wizard-header-title'
          testID='listing-wizard-screen-header'
          withoutInsets={false}
        />

        <View style={styles.list}>{children}</View>

        <View style={styles.ctaDockOuter}>
          <ListingWizardCtaDock
            layout={viewProps.ctaVm.layout}
            primaryLabel={viewProps.ctaVm.primaryLabel}
            secondaryLabel={viewProps.ctaVm.secondaryLabel}
            showSecondary={viewProps.ctaVm.showSecondary}
            primaryDisabled={viewProps.ctaPrimaryDisabled}
            previewLabel={viewProps.ctaVm.previewLabel}
            onPressPrimary={viewProps.onPressPrimaryCta}
            onPressSecondary={viewProps.onPressSecondaryCta}
            onPressPreview={viewProps.onPressPreviewCta}
          />
        </View>
      </View>
    </ListingWizardCategoryPickersProvider>
        <StatusModal
          visible={viewProps.moderationModalVisible}
          iconType='success'
          title={viewProps.moderationModalTitle}
          description={viewProps.moderationModalDescription}
          buttonLabel={viewProps.moderationModalButtonLabel}
          onClose={viewProps.onCloseModerationModal}
          testIDPrefix='listing-wizard-publish-moderation'
          />
        <StatusModal
          visible={viewProps.adBlockedModalVisible}
          iconType='error'
          title={viewProps.adBlockedModalTitle}
          description={viewProps.adBlockedModalDescription}
          buttonLabel={viewProps.adBlockedModalButtonLabel}
          onClose={viewProps.onCloseAdBlockedModal}
          testIDPrefix='listing-wizard-publish-ad-blocked'
        />
        <StatusModal
          visible={viewProps.reverseGeocodeLimitModalVisible}
          iconType='caution'
          title={viewProps.reverseGeocodeLimitModalTitle}
          description={viewProps.reverseGeocodeLimitModalDescription}
          buttonLabel={viewProps.reverseGeocodeLimitModalButtonLabel}
          onClose={viewProps.onCloseReverseGeocodeLimitModal}
          testIDPrefix='listing-wizard-reverse-geocode-limit'
        />
        <PublishListingProgressModalScreen
          visible={viewProps.publishProgressModalVisible}
          mode={viewProps.publishProgressModalMode}
          confirmTitle={viewProps.publishProgressModalConfirmTitle}
          confirmDescription={viewProps.publishProgressModalConfirmDescription}
          yesLabel={viewProps.publishProgressModalYesLabel}
          noLabel={viewProps.publishProgressModalNoLabel}
          runTitle={viewProps.publishProgressModalRunTitle}
          entries={viewProps.publishProgressModalEntries}
          errorSummary={viewProps.publishProgressModalErrorSummary}
          showRunFooter={viewProps.publishProgressModalShowRunFooter}
          retryEnabled={viewProps.publishProgressModalRetryEnabled}
          closeLabel={viewProps.publishProgressModalCloseLabel}
          retryLabel={viewProps.publishProgressModalRetryLabel}
          publishRunDismissDisabled={viewProps.publishProgressModalPublishRunDismissDisabled}
          onConfirmYes={viewProps.onPublishProgressModalConfirmYes}
          onConfirmNo={viewProps.onPublishProgressModalConfirmNo}
          onCloseRun={viewProps.onPublishProgressModalClose}
          onRetryRun={viewProps.onPublishProgressModalRetry}
          testIDPrefix={viewProps.publishProgressModalTestIDPrefix}
        />
    </>
  );
}

