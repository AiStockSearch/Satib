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

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { createCreateListingStyles } from '../CreateListing.styles';
import type { CreateListingFlowParamList } from './CreateListingFlowParamList';
import { useCreateListingWizardVm } from './CreateListingWizardVmContext';

type CreateListingFlowNavigation = NativeStackNavigationProp<CreateListingFlowParamList>;

function routeNameByIndex(idx: ListingWizardStepIndex): keyof CreateListingFlowParamList {
  switch (idx) {
    case 0:
      return 'CreateListingStep0';
    case 1:
      return 'CreateListingStep1';
    case 2:
      return 'CreateListingStep2';
    case 3:
      return 'CreateListingStep3';
    case 4:
      return 'CreateListingStep4';
    case 5:
      return 'CreateListingStep5';
    case 6:
      return 'CreateListingStep6';
    case 7:
      return 'CreateListingStep7';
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
  const styles = useMemo(() => createCreateListingStyles(theme.colors), [theme.colors]);
  const ctaDockOuterStyle = useMemo(() => [styles.ctaDockOuter, { paddingBottom: insets.bottom }], [insets.bottom, styles.ctaDockOuter]);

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

  return (
    <ListingWizardCategoryPickersProvider {...categoryPickerSlotProps}>
      <View style={styles.root}>
        <AppHeader
          mode='title'
          variant='listing'
          title={headerTitle}
          canGoBack
          goBack
          onPressBack={onPressHeaderBack}
          backButtonTestID='listing-wizard-header-back'
          titleTestID='listing-wizard-header-title'
          testID='listing-wizard-screen-header'
          withoutInsets={false}
        />

        <View style={styles.list}>{children}</View>

        <View style={ctaDockOuterStyle}>
          <ListingWizardCtaDock
            layout={viewProps.ctaVm.layout}
            primaryLabel={viewProps.ctaVm.primaryLabel}
            secondaryLabel={viewProps.ctaVm.secondaryLabel}
            showSecondary={viewProps.ctaVm.showSecondary}
            primaryDisabled={viewProps.ctaVm.primaryDisabled}
            previewLabel={viewProps.ctaVm.previewLabel}
            onPressPrimary={viewProps.onPressPrimaryCta}
            onPressSecondary={viewProps.onPressSecondaryCta}
            onPressPreview={viewProps.onPressPreviewCta}
          />
        </View>
      </View>
    </ListingWizardCategoryPickersProvider>
  );
}

