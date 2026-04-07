import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ListingWizardCtaDock } from '@/components/Molecules/ListingWizardCtaDock';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import { CatalogSelectWizard } from './components/CatalogSelectWizardView';
import { MapsSelectWizard } from './components/MapsSelectWizard';
import { CharacteriscticWizard } from './components/CharacteriscticWizard';
import { MediaDocumentsWizard } from './components/MediaDocumentsWizard';
import { DescriptionWizard } from './components/DescriptionWizard';
import { PriceContactsWizard } from './components/PriceContactsWizard';
import { ContactsWizard } from './components/ContactsWizard';
import { ListingPreviewWizard } from './components/ListingPreviewWizard';
import { createCreateListingStyles } from './CreateListing.styles';
import type { CreateListingViewProps } from './CreateListing.types';

export function CreateListingView({
  headerTitle,
  stepIndex,
  steps,
  stepProps,
  ctaVm,
  onPressHeaderBack,
  onPressPrimaryCta,
  onPressSecondaryCta,
  onPressPreviewCta,
}: CreateListingViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createCreateListingStyles(theme.colors), [theme.colors]);

  const ctaDockOuterStyle = useMemo(
    () => [styles.ctaDockOuter, { paddingBottom: insets.bottom }],
    [insets.bottom, styles.ctaDockOuter],
  );

  const renderStep = (idx: ListingWizardStepIndex) => {
    switch (idx) {
      case 0:
        return <CatalogSelectWizard {...stepProps.step0} />;
      case 1:
        return <MapsSelectWizard {...stepProps.step1} />;
      case 2:
        return <CharacteriscticWizard {...stepProps.step2} />;
      case 3:
        return <MediaDocumentsWizard {...stepProps.step3} />;
      case 4:
        return <DescriptionWizard {...stepProps.step4} />;
      case 5:
        return <PriceContactsWizard {...stepProps.step5} />;
      case 6:
        return <ContactsWizard {...stepProps.step6} />;
      case 7:
        return <ListingPreviewWizard {...stepProps.step7} />;
    }
    return null;
  };

  const effectiveHeaderTitle = steps[stepIndex]?.title ?? headerTitle;

  return (
    <View style={styles.root}>
      <AppHeader
        mode='title'
        variant='listing'
        title={effectiveHeaderTitle}
        canGoBack
        goBack
        onPressBack={onPressHeaderBack}
        backButtonTestID='listing-wizard-header-back'
        titleTestID='listing-wizard-header-title'
        testID='listing-wizard-screen-header'
        withoutInsets={false}
      />

      <View style={styles.list}>{renderStep(stepIndex)}</View>

      <View style={ctaDockOuterStyle}>
        <ListingWizardCtaDock
          layout={ctaVm.layout}
          primaryLabel={ctaVm.primaryLabel}
          secondaryLabel={ctaVm.secondaryLabel}
          showSecondary={ctaVm.showSecondary}
          primaryDisabled={ctaVm.primaryDisabled}
          previewLabel={ctaVm.previewLabel}
          onPressPrimary={onPressPrimaryCta}
          onPressSecondary={onPressSecondaryCta}
          onPressPreview={onPressPreviewCta}
        />
      </View>
    </View>
  );
}
