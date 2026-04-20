import { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { colorsInputStyles } from '@/constants/Colors';
import type {
  PriceContactsWizardCurrency,
  PriceContactsWizardMode,
  PriceContactsWizardViewProps,
} from './types';

const CURRENCY_TAB_ORDER: PriceContactsWizardCurrency[] = ['UZS', 'KZT', 'TJS', 'USD'];

function buttonVariantByActive(isActive: boolean) {
  return isActive ? 'neutralSolid' : 'whiteSolid';
}

export function PriceContactsWizardView(props: PriceContactsWizardViewProps) {
  const {
    mode,
    priceAmount,
    priceCurrency,
    negotiable,
    copy,
    styles,
    onPressMode,
    onChangePriceAmount,
    onChangePriceCurrency,
    onToggleNegotiable,
  } = props;

  const priceEditable = useMemo(() => mode === 'price' && !negotiable, [mode, negotiable]);
  const showPriceField = useMemo(() => mode === 'price', [mode]);
  const showNegotiableToggle = useMemo(() => mode === 'price', [mode]);
  const currencyEntries = useMemo(
    () =>
      CURRENCY_TAB_ORDER.map((currency) => {
        return [currency, copy.currencyOptions[currency]] as [PriceContactsWizardCurrency, string];
      }),
    [copy.currencyOptions]
  );
  const modeHintText = useMemo(() => {
    if (mode === 'free') return copy.modeHintFree ?? '';
    if (mode === 'exchange') return copy.modeHintExchange ?? '';
    // mode === 'price'
    if (negotiable) return copy.modeHintNegotiable ?? '';
    return copy.modeHintPrice ?? '';
  }, [
    copy.modeHintExchange,
    copy.modeHintFree,
    copy.modeHintNegotiable,
    copy.modeHintPrice,
    mode,
    negotiable,
  ]);

  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={styles.root}
      testID='listing-wizard-step5-root'
    >
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID='listing-wizard-step-5-root' />
      <View style={styles.tabsRow} testID='listing-wizard-step5-tabs'>
        <CtaButton
          testID='listing-wizard-step5-tab-price'
          label={copy.priceTabLabel}
          onPress={() => onPressMode('price')}
          variant={buttonVariantByActive(mode === 'price')}
          size='s'
          labelStyle={styles.tabLabelText}
          flex
        />
        <CtaButton
          testID='listing-wizard-step5-tab-free'
          label={copy.freeTabLabel}
          onPress={() => onPressMode('free')}
          variant={buttonVariantByActive(mode === 'free')}
          size='s'
          labelStyle={styles.tabLabelText}
          flex
        />
        <CtaButton
          testID='listing-wizard-step5-tab-exchange'
          label={copy.exchangeTabLabel}
          onPress={() => onPressMode('exchange')}
          variant={buttonVariantByActive(mode === 'exchange')}
          size='s'
          labelStyle={styles.tabLabelText}
          flex
        />
      </View>

      {modeHintText ? (
        <Typography style={styles.modeHintText} testID='listing-wizard-step5-mode-hint'>
          {modeHintText}
        </Typography>
      ) : null}

      {showPriceField ? (
        <>
          <AppTextField
            testID='listing-wizard-step5-price'
            inputTestID='listing-wizard-step5-price.input'
            label={copy.priceLabel}
            value={priceAmount}
            placeholder={copy.pricePlaceholder}
            style={colorsInputStyles.input}
            onChangeText={onChangePriceAmount}
            editable={priceEditable}
            inputProps={{ keyboardType: 'numeric' }}
          />
          <View style={styles.currencyTabsBlock} testID='listing-wizard-step5-currency-tabs'>
            <Typography
              style={styles.rowLabel}
              weight='semibold'
              testID='listing-wizard-step5-currency-label'
            >
              {copy.currencyLabel}
            </Typography>
            <View style={styles.currencyChecklist}>
              {currencyEntries.map(([currency, label]) => (
                <SettingsFormCheckboxRow
                  key={currency}
                  testID={`listing-wizard-step5-currency-${currency}`}
                  label={label}
                  checked={priceCurrency === currency}
                  controlType='radio'
                  onToggle={() => onChangePriceCurrency(currency)}
                />
              ))}
            </View>
          </View>
        </>
      ) : null}

      {showNegotiableToggle ? (
        <View
          style={[styles.row, styles.negotiableRow]}
          testID='listing-wizard-step5-negotiable-row'
        >
          <Typography
            style={styles.rowLabel}
            weight='semibold'
            testID='listing-wizard-step5-negotiable-label'
          >
            {copy.negotiableLabel}
          </Typography>
          <SmoothToggleSwitch
            testID='listing-wizard-step5-negotiable'
            value={negotiable}
            onValueChange={onToggleNegotiable}
          />
        </View>
      ) : null}
    </ScrollView>
  );
}

export function isPriceContactsWizardMode(value: string): value is PriceContactsWizardMode {
  return value === 'price' || value === 'free' || value === 'exchange';
}
