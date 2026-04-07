import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type ListingWizardCtaDockLayout = 'nextBack' | 'previewPublish';

export type ListingWizardCtaDockProps = {
  layout: ListingWizardCtaDockLayout;
  primaryLabel: string;
  secondaryLabel: string;
  showSecondary: boolean;
  primaryDisabled?: boolean;
  previewLabel?: string;
  onPressPrimary: () => void;
  onPressSecondary: () => void;
  onPressPreview?: () => void;
};

export function ListingWizardCtaDock(props: ListingWizardCtaDockProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  if (props.layout === 'previewPublish') {
    const { primaryLabel, previewLabel, onPressPrimary, onPressPreview, primaryDisabled } = props;
    return (
      <View style={styles.dock}>
        <View style={styles.row}>
          <CtaButton
            label={previewLabel ?? ''}
            size='m'
            variant='neutralSolid'
            flex
            disabled={primaryDisabled}
            onPress={onPressPreview ?? (() => undefined)}
            testID='listing-wizard-cta-preview'
          />
          <CtaButton
            label={primaryLabel}
            size='m'
            variant='primarySolid'
            flex
            disabled={primaryDisabled}
            onPress={onPressPrimary}
            testID='listing-wizard-cta-publish'
          />
        </View>
      </View>
    );
  }

  const {
    primaryLabel,
    secondaryLabel,
    showSecondary,
    primaryDisabled,
    onPressPrimary,
    onPressSecondary,
  } = props;

  return (
    <View style={styles.dock}>
      <View style={styles.row}>
        {showSecondary ? (
          <CtaButton
            label={secondaryLabel}
            size='m'
            variant='neutralSolid'
            flex
            onPress={onPressSecondary}
            testID='listing-wizard-cta-back'
          />
        ) : null}
        <CtaButton
          label={primaryLabel}
          size='m'
          variant='primarySolid'
          flex
          disabled={primaryDisabled}
          onPress={onPressPrimary}
          testID='listing-wizard-cta-next'
        />
      </View>
    </View>
  );
}

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    dock: {
      paddingHorizontal: s(10),
      paddingVertical: vs(10),
      marginHorizontal: s(14),
      marginBottom: vs(14),
      borderRadius: ms(12),
      minHeight: vs(58),
      backgroundColor: colors.backgroundSurface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(12),
    },
    single: {
      width: '100%',
    },
  });
}
