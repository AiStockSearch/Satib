import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import { CtaButton } from '@/components/Molecules/CtaButton';

import type { PriceContactsWizardMode, PriceContactsWizardViewProps } from './types';
import { vs } from '@/utils/scale';

function buttonVariantByActive(isActive: boolean) {
  return isActive ? 'neutralSolid' : 'whiteSolid';
}

export function PriceContactsWizardView(props: PriceContactsWizardViewProps) {
  const { mode, priceAmount, negotiable, copy, styles, onPressMode, onChangePriceAmount, onToggleNegotiable } = props;

  const priceEditable = useMemo(() => mode === 'price' && !negotiable, [mode, negotiable]);
  const showPriceField = useMemo(() => mode === 'price', [mode]);

  return (
    <ScrollView contentContainerStyle={styles.root} testID="listing-wizard-step5-root">
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID="listing-wizard-step-5-root" />
      <View style={styles.tabsRow} testID="listing-wizard-step5-tabs">
        <CtaButton
          testID="listing-wizard-step5-tab-price"
          label={copy.priceTabLabel}
          onPress={() => onPressMode('price')}
          variant={buttonVariantByActive(mode === 'price')}
          size="s"
          flex
        />
        <CtaButton
          testID="listing-wizard-step5-tab-free"
          label={copy.freeTabLabel}
          onPress={() => onPressMode('free')}
          variant={buttonVariantByActive(mode === 'free')}
          size="s"
          flex
        />
        <CtaButton
          testID="listing-wizard-step5-tab-exchange"
          label={copy.exchangeTabLabel}
          onPress={() => onPressMode('exchange')}
          variant={buttonVariantByActive(mode === 'exchange')}
          size="s"
          flex
        />
      </View>

        {showPriceField ? (
          <AppTextField
            testID="listing-wizard-step5-price"
            inputTestID="listing-wizard-step5-price.input"
            label={copy.priceLabel}
            value={priceAmount}
            placeholder={copy.pricePlaceholder}
            onChangeText={onChangePriceAmount}
            editable={priceEditable}
            rightAccessory={
              <Typography style={styles.currencyText} testID="listing-wizard-step5-price.currency">
                {copy.currencySuffix}
              </Typography>
            }
            inputProps={{ keyboardType: 'numeric' }}
          />
        ) : null}

        <View style={[styles.row,{marginTop: vs(12)}]} testID="listing-wizard-step5-negotiable-row">
          <Typography style={styles.rowLabel} weight="semibold" testID="listing-wizard-step5-negotiable-label">
            {copy.negotiableLabel}
          </Typography>
          <SmoothToggleSwitch
            testID="listing-wizard-step5-negotiable"
            value={negotiable}
            onValueChange={onToggleNegotiable}
            disabled={mode !== 'price'}
          />
        </View>
    </ScrollView>
  );
}

export function isPriceContactsWizardMode(value: string): value is PriceContactsWizardMode {
  return value === 'price' || value === 'free' || value === 'exchange';
}

