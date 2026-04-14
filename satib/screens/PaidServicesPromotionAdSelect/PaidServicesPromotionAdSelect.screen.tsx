/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { ms, s, vs } from '@/utils/scale';

import type { PromotionAdSelectPageItem } from './PaidServicesPromotionAdSelect.connected';
import type { PromotionAdSelectCalculatorRow } from './components/PromotionAdSelectCostCalculator';
import { PromotionAdSelectCostCalculator } from './components/PromotionAdSelectCostCalculator';
import { PromotionAdSelectCheckoutFooter } from './components/PromotionAdSelectCheckoutFooter';
import { PromotionAdSelectHeaderSection } from './components/PromotionAdSelectHeaderSection';
import { PromotionAdSelectListItem } from './components/PromotionAdSelectListItem';

// view renders already-localized strings from connected.

export type PaidServicesPromotionAdSelectViewProps = {
  screenBg: string;
  title: string;
  continueLabel: string;
  canContinue: boolean;
  pageItems: PromotionAdSelectPageItem[];
  selectedAdIds: string[];
  onToggleItem: (adId: string) => void;
  onToggleAllOnPage: () => void;
  stepSubtitle: string;
  stepTitle: string;
  selectAllLabel: string;
  selectedCountLabel: string;
  disabledReasonLabel: string;
  calculatorTitle: string;
  calculatorRows: PromotionAdSelectCalculatorRow[];
  calculatorPerDayLabel: string;
  calculatorPerDayValue: string;
  calculatorPerAdLabel: string;
  calculatorPerAdValue: string;
  totals: {
    perAdPrice: number;
    selectedCount: number;
    totalPrice: number;
  };
  onPressBack: () => void;
  onPressContinue: () => void;
};

export const PaidServicesPromotionAdSelectView = memo(function PaidServicesPromotionAdSelectView({
  screenBg,
  title,
  continueLabel,
  canContinue,
  pageItems,
  selectedAdIds,
  onToggleItem,
  onToggleAllOnPage,
  stepSubtitle,
  stepTitle,
  selectAllLabel,
  selectedCountLabel,
  disabledReasonLabel,
  calculatorTitle,
  calculatorRows,
  calculatorPerDayLabel,
  calculatorPerDayValue,
  calculatorPerAdLabel,
  calculatorPerAdValue,
  totals,
  onPressBack,
  onPressContinue,
}: PaidServicesPromotionAdSelectViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () => ({
      screen: { backgroundColor: screenBg },
      card: {
        backgroundColor: theme.colors.settingsCardSurface,
        borderColor: theme.colors.settingsRowSeparator,
      },
      stepTitle: { color: theme.colors.foregroundRegular },
      separator: { backgroundColor: theme.colors.settingsRowSeparator },
    }),
    [screenBg, theme.colors]
  );

  const selectableCountOnPage = useMemo(
    () => pageItems.filter((x) => x.selectable).length,
    [pageItems]
  );
  const selectedSelectableOnPageCount = useMemo(() => {
    const selectedSet = new Set(selectedAdIds);
    return pageItems.filter((x) => x.selectable && selectedSet.has(x.id)).length;
  }, [pageItems, selectedAdIds]);
  const isSelectAllChecked =
    selectableCountOnPage > 0 && selectedSelectableOnPageCount === selectableCountOnPage;

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-ad-select-screen'>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} />
      <ScrollView style={styles.content} testID='paid-services-ad-select-content'>
        <PromotionAdSelectHeaderSection
          stepSubtitle={stepSubtitle}
          title={stepTitle}
          selectAllLabel={selectAllLabel}
          isSelectAllChecked={isSelectAllChecked}
          onToggleAllOnPage={onToggleAllOnPage}
        />

        <View style={[styles.listCard, themed.card]}>
          <View style={styles.listContent}>
            {pageItems.map((item) => {
              return (
                <View key={item.id}>
                  <PromotionAdSelectListItem
                    testID={`paid-services-ad-select-checkbox-${item.id}`}
                    title={item.title}
                    checked={item.checked}
                    disabled={!item.selectable}
                    disabledReason={!item.selectable ? disabledReasonLabel : undefined}
                    onPress={() => onToggleItem(item.id)}
                  />
                  <View style={[styles.separator, themed.separator]} />
                </View>
              )
            })}
          </View>
        </View>

        <PromotionAdSelectCostCalculator
          title={calculatorTitle}
          rows={calculatorRows}
          perDayLabel={calculatorPerDayLabel}
          perDayValue={calculatorPerDayValue}
          perAdLabel={calculatorPerAdLabel}
          perAdValue={calculatorPerAdValue}
        />
      </ScrollView>

      <PromotionAdSelectCheckoutFooter
        selectedCountLabel={selectedCountLabel}
        selectedCount={totals.selectedCount}
        totalValue={String(totals.totalPrice)}
        continueLabel={continueLabel}
        canContinue={canContinue}
        onPressContinue={onPressContinue}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    gap: vs(12),
  },
  listCard: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: ms(12),
    overflow: 'hidden',
  },
  listContent: {
    paddingVertical: vs(4),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: s(16),
  },
});
