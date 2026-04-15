import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';

import { createActionModalStyles } from './ActionModal.styles';
import type { ActionModalScreenProps } from './ActionModal.types';

export function ActionModalScreen({
  visible,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  onPrimaryPress,
  onSecondaryPress,
  testIDPrefix,
  primaryLoading = false,
  tertiaryLabel,
  onTertiaryPress,
}: ActionModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createActionModalStyles(theme.colors), [theme.colors]);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onSecondaryPress} backgroundColor='transparent'>
      <View style={styles.card}>
        <Typography weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='body' weight='light' style={styles.description}>
          {description}
        </Typography>

        {tertiaryLabel && onTertiaryPress ? (
          <CtaButton
            label={tertiaryLabel}
            onPress={onTertiaryPress}
            testID={`${testIDPrefix}-tertiary`}
            size='s'
            variant='primary'
          />
        ) : null}

        {primaryLabel && <CtaButton
          label={primaryLabel}
          onPress={onPrimaryPress}
          testID={`${testIDPrefix}-primary`}
          size='s'
          variant='destructive'
          loading={primaryLoading}
        />}

        <CtaButton
          label={secondaryLabel}
          onPress={onSecondaryPress}
          testID={`${testIDPrefix}-secondary`}
          size='s'
          variant='modalSecondary'
        />
      </View>
    </ModalWrapper>
  );
}
