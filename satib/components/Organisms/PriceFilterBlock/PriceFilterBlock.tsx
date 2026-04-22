import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import type { TextFieldScrollMeta } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { Typography } from '@/components/Typography';
import { NumericRangeInputs } from '@/components/Molecules/NumericRangeInputs/NumericRangeInputs';
import { PriceRangeSlider } from '@/components/Molecules/PriceRangeSlider/PriceRangeSlider';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import {
  PRICE_MAX_LIMIT,
  PRICE_MIN_GAP,
  clampNumber,
  parsePrice,
  percentToValue,
  valueToPercent,
} from './priceSliderMath';

export type PriceFilterBlockTextFieldSectionScroll = {
  registerField: (id: string, meta: TextFieldScrollMeta) => void;
  scheduleFocusScroll: (id: string) => void;
  sectionIndex: number;
  itemIndex: number;
  minFieldId: string;
  maxFieldId: string;
};

type PriceFilterBlockProps = {
  label: string;
  minPrice: string;
  maxPrice: string;
  onSetMinPrice: (value: string) => void;
  onSetMaxPrice: (value: string) => void;
  /** Если false — только поля «От/До», без нижнего слайдера-«плашки». */
  showSlider?: boolean;
  /** Прокрутка `SectionList` к строке с ценой при фокусе в полях «От/До». */
  textFieldSectionScroll?: PriceFilterBlockTextFieldSectionScroll;
};

export const PriceFilterBlock = memo(function PriceFilterBlock({
  label,
  minPrice,
  maxPrice,
  onSetMinPrice,
  onSetMaxPrice,
  showSlider = true,
  textFieldSectionScroll,
}: PriceFilterBlockProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { gap: s(8) },
        label: { color: theme.colors.categoryFilterPrimaryText, fontSize: 16, lineHeight: 18 },
      }),
    [theme.colors]
  );
  const [priceTrackWidth, setPriceTrackWidth] = useState(0);
  const minStartPercentRef = useRef(0);
  const maxStartPercentRef = useRef(100);
  const dragMinPercentRef = useRef<number | null>(null);
  const dragMaxPercentRef = useRef<number | null>(null);
  const previewRafRef = useRef<number | null>(null);
  const [, setPreviewVersion] = useState(0);

  const minPriceValue = parsePrice(minPrice, 0);
  const maxPriceRaw = parsePrice(maxPrice, PRICE_MAX_LIMIT);
  const maxPriceValue = Math.max(maxPriceRaw, minPriceValue);
  const minPercent = valueToPercent(minPriceValue);
  const maxPercent = valueToPercent(maxPriceValue);
  const minGapPercent = valueToPercent(PRICE_MIN_GAP);
  const effectiveMinPercent = dragMinPercentRef.current ?? minPercent;
  const effectiveMaxPercent = dragMaxPercentRef.current ?? maxPercent;

  const requestPreviewRender = () => {
    if (previewRafRef.current != null) return;
    previewRafRef.current = requestAnimationFrame(() => {
      previewRafRef.current = null;
      setPreviewVersion((prev) => prev + 1);
    });
  };

  const minThumbResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          minStartPercentRef.current = effectiveMinPercent;
          dragMinPercentRef.current = effectiveMinPercent;
          requestPreviewRender();
        },
        onPanResponderMove: (_, gestureState) => {
          if (priceTrackWidth <= 0) return;
          const maxBound = dragMaxPercentRef.current ?? maxPercent;
          const deltaPercent = (gestureState.dx / priceTrackWidth) * 100;
          const nextPercent = clampNumber(
            minStartPercentRef.current + deltaPercent,
            0,
            maxBound - minGapPercent
          );
          dragMinPercentRef.current = nextPercent;
          requestPreviewRender();
        },
        onPanResponderRelease: () => {
          const finalPercent = dragMinPercentRef.current ?? minPercent;
          onSetMinPrice(String(percentToValue(finalPercent)));
          dragMinPercentRef.current = null;
          requestPreviewRender();
        },
        onPanResponderTerminate: () => {
          dragMinPercentRef.current = null;
          requestPreviewRender();
        },
      }),
    [
      effectiveMinPercent,
      maxPercent,
      minGapPercent,
      minPercent,
      onSetMinPrice,
      priceTrackWidth,
    ]
  );

  const maxThumbResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          maxStartPercentRef.current = effectiveMaxPercent;
          dragMaxPercentRef.current = effectiveMaxPercent;
          requestPreviewRender();
        },
        onPanResponderMove: (_, gestureState) => {
          if (priceTrackWidth <= 0) return;
          const minBound = dragMinPercentRef.current ?? minPercent;
          const deltaPercent = (gestureState.dx / priceTrackWidth) * 100;
          const nextPercent = clampNumber(
            maxStartPercentRef.current + deltaPercent,
            minBound + minGapPercent,
            100
          );
          dragMaxPercentRef.current = nextPercent;
          requestPreviewRender();
        },
        onPanResponderRelease: () => {
          const finalPercent = dragMaxPercentRef.current ?? maxPercent;
          onSetMaxPrice(String(percentToValue(finalPercent)));
          dragMaxPercentRef.current = null;
          requestPreviewRender();
        },
        onPanResponderTerminate: () => {
          dragMaxPercentRef.current = null;
          requestPreviewRender();
        },
      }),
    [
      effectiveMaxPercent,
      maxPercent,
      minGapPercent,
      minPercent,
      onSetMaxPrice,
      priceTrackWidth,
    ]
  );

  return (
    <View style={styles.container}>
      <Typography weight='light' style={styles.label}>
        {label}
      </Typography>
      <NumericRangeInputs
        minTestID='category-filters-price-min'
        maxTestID='category-filters-price-max'
        minValue={minPrice}
        maxValue={maxPrice}
        minPlaceholder='От'
        maxPlaceholder='До'
        onSetMin={onSetMinPrice}
        onSetMax={onSetMaxPrice}
        textFieldSectionScroll={textFieldSectionScroll}
      />
      {showSlider ? (
        <PriceRangeSlider
          minPercent={effectiveMinPercent}
          maxPercent={effectiveMaxPercent}
          onTrackLayout={setPriceTrackWidth}
          minThumbResponder={minThumbResponder}
          maxThumbResponder={maxThumbResponder}
        />
      ) : null}
    </View>
  );
});

