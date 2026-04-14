/* eslint-disable lingui/no-unlocalized-strings */
import { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';

import type { PromotionAdSelectPageItem } from './PaidServicesPromotionAdSelect.connected';
import type { PromotionAdSelectCalculatorRow } from './components/PromotionAdSelectCostCalculator';
import { PromotionAdSelectCostCalculator } from './components/PromotionAdSelectCostCalculator';
import { PromotionAdSelectCheckoutFooter } from './components/PromotionAdSelectCheckoutFooter';
import { PromotionAdSelectHeaderSection } from './components/PromotionAdSelectHeaderSection';
import { PromotionAdSelectListItem } from './components/PromotionAdSelectListItem';

// view renders already-localized strings from connected.

export type PaidServicesPromotionAdSelectViewProps = {
  copy: {
    title: string;
    continueLabel: string;
    stepSubtitle: string;
    stepTitle: string;
    selectAllLabel: string;
    selectedCountLabel: string;
    disabledReasonLabel: string;
    calculatorTitle: string;
    calculatorPerDayLabel: string;
    calculatorPerAdLabel: string;
  };
  customStyles: {
    screen: object;
    content: object;
    separator: object;
  };
  stateModel: {
    status: 'loading' | 'empty' | 'error' | 'content';
  };
  canContinue: boolean;
  pageItems: PromotionAdSelectPageItem[];
  selectedAdIds: string[];
  onToggleItem: (adId: string) => void;
  onToggleAllOnPage: () => void;
  calculatorRows: PromotionAdSelectCalculatorRow[];
  calculatorPerDayValue: string;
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
  copy,
  customStyles,
  stateModel,
  canContinue,
  pageItems,
  selectedAdIds,
  onToggleItem,
  onToggleAllOnPage,
  calculatorRows,
  calculatorPerDayValue,
  calculatorPerAdValue,
  totals,
  onPressBack,
  onPressContinue,
}: PaidServicesPromotionAdSelectViewProps) {
  const canRenderContent = stateModel.status === 'content';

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
    <View style={[styles.root, customStyles.screen]} testID='paid-services-ad-select-screen'>
      <AppHeader variant='light' title={copy.title} canGoBack onPressBack={onPressBack} />
      <ScrollView style={customStyles.content} testID='paid-services-ad-select-content'>
        <PromotionAdSelectHeaderSection
          stepSubtitle={copy.stepSubtitle}
          title={copy.stepTitle}
          selectAllLabel={copy.selectAllLabel}
          isSelectAllChecked={isSelectAllChecked}
          onToggleAllOnPage={onToggleAllOnPage}
        />
        {canRenderContent
          ? pageItems.map((item) => {
              return (
                <View key={item.id}>
                  <PromotionAdSelectListItem
                    testID={`paid-services-ad-select-checkbox-${item.id}`}
                    title={item.title}
                    checked={item.checked}
                    disabled={!item.selectable}
                    disabledReason={!item.selectable ? copy.disabledReasonLabel : undefined}
                    images={item.display.images}
                    priceKind={item.display.price.kind}
                    priceText={item.display.price.text}
                    addressText={item.display.address.text}
                    badgeText={item.display.promotionBadgeText}
                    activityText={item.display.statusText}
                    isPriceHighlighted={item.display.price.isHighlighted}
                    onPress={() => onToggleItem(item.id)}
                  />
                  <View style={customStyles.separator} />
                </View>
              );
            })
          : null}

        <PromotionAdSelectCostCalculator
          title={copy.calculatorTitle}
          rows={calculatorRows}
          perDayLabel={copy.calculatorPerDayLabel}
          perDayValue={calculatorPerDayValue}
          perAdLabel={copy.calculatorPerAdLabel}
          perAdValue={calculatorPerAdValue}
        />
      </ScrollView>

      <PromotionAdSelectCheckoutFooter
        selectedCountLabel={copy.selectedCountLabel}
        selectedCount={totals.selectedCount}
        totalValue={String(totals.totalPrice)}
        continueLabel={copy.continueLabel}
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
});
