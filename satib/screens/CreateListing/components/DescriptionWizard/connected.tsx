import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';

import { createDescriptionWizardStyles } from './styles';
import { DescriptionWizardView } from './screen';
import type { DescriptionWizardProps } from './types';

export const DescriptionWizard = memo(function DescriptionWizard({
  description,
  minLen,
  maxLen,
  onDescriptionChange,
  copy,
}: DescriptionWizardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);

  const onChangeText = useCallback(
    (v: string) => {
      onDescriptionChange(v.length > maxLen ? v.slice(0, maxLen) : v);
    },
    [maxLen, onDescriptionChange],
  );

  return (
    <DescriptionWizardView
      description={description}
      minLen={minLen}
      copy={copy}
      styles={styles}
      placeholderTextColor={theme.colors.foregroundSubdued}
      onChangeText={onChangeText}
    />
  );
});

