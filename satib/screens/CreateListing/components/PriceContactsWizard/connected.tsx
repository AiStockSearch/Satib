import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';

import { createPriceContactsWizardStyles } from './styles';
import { PriceContactsWizardView } from './screen';
import type { PriceContactsWizardMode, PriceContactsWizardProps } from './types';

function isNumericLike(input: string): boolean {
  const trimmed = String(input).trim();
  return trimmed.length === 0 || /^[0-9]+$/.test(trimmed);
}

export const PriceContactsWizard = memo(function PriceContactsWizard({
  mode,
  priceAmount,
  negotiable,
  exchangePossible: _exchangePossible,
  contactPhone,
  onChangeMode,
  onChangePriceAmount,
  onToggleNegotiable,
  onChangeContactPhone,
  copy,
}: PriceContactsWizardProps) {
  const theme = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      createPriceContactsWizardStyles({
        backgroundCanvas: theme.colors.backgroundSubdued,
        figmaTextSecondary: theme.colors.figmaTextSecondary,
        figmaTextTertiary: theme.colors.figmaTextTertiary,
      }),
    [theme.colors.backgroundSubdued, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
  );

  const onPressMode = useCallback(
    (next: PriceContactsWizardMode) => {
      onChangeMode(next);
    },
    [onChangeMode],
  );

  const onPriceChangeText = useCallback(
    (v: string) => {
      // UX: поле суммы принимает только цифры; пустая строка допустима (для free/exchange/negotiable).
      if (!isNumericLike(v)) return;
      onChangePriceAmount(v);
    },
    [onChangePriceAmount],
  );

  return (
    <PriceContactsWizardView
      mode={mode}
      priceAmount={priceAmount}
      negotiable={negotiable}
      contactPhone={contactPhone}
      copy={copy}
      styles={styles}
      onPressMode={onPressMode}
      onChangePriceAmount={onPriceChangeText}
      onToggleNegotiable={onToggleNegotiable}
      onChangeContactPhone={onChangeContactPhone}
    />
  );
});

