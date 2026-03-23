import React, { memo, useMemo, useState } from 'react';
import { Pressable, SectionList, StyleSheet, Switch, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';
import { Typography } from '@/components/Typography';
import { View as ThemedView } from '@/components/Themed';
import { s, vs } from '@/utils/scale';

import type { CategoryFiltersViewModel } from './CategoryFilters.types';

type FilterSectionItem =
  | { id: 'category' }
  | { id: 'location' }
  | { id: 'price' }
  | { id: 'condition' }
  | { id: 'diagonal' }
  | { id: 'manufacturer' }
  | { id: 'model' }
  | { id: 'rating' }
  | { id: 'exchange' };

type MultiSelectModalType = 'manufacturer' | 'model' | null;

const DIAGONAL_OPTIONS = ['21.5"', '23.8"', '24"', '27"'];

const PROCESSOR_MANUFACTURER_OPTIONS = [
  { id: 'amd', label: 'AMD' },
  { id: 'cyrix', label: 'Cyrix' },
  { id: 'ibm', label: 'IBM' },
  { id: 'intel', label: 'Intel' },
  { id: 'sun', label: 'Sun Microsystems' },
  { id: 'mcts', label: 'МЦСТ' },
];

const PROCESSOR_MODEL_OPTIONS = [
  { id: 'core-i3', label: 'Core i3' },
  { id: 'core-i5', label: 'Core i5' },
  { id: 'core-i7', label: 'Core i7' },
  { id: 'ryzen-5', label: 'Ryzen 5' },
  { id: 'ryzen-7', label: 'Ryzen 7' },
  { id: 'athlon', label: 'Athlon' },
];

const CATEGORY_OPTIONS = [
  { id: 'monoblocks', label: 'Моноблоки' },
  { id: 'laptops', label: 'Ноутбуки' },
  { id: 'system-units', label: 'Системные блоки' },
];

const LOCATION_OPTIONS = [
  { id: 'tashkent-mirabad', label: 'Ташкент, Мирабадский р-н' },
  { id: 'tashkent-yunusabad', label: 'Ташкент, Юнусабадский р-н' },
  { id: 'samarkand', label: 'Самарканд' },
];

export type CategoryFiltersViewProps = {
  vm: CategoryFiltersViewModel;
  onClose: () => void;
  onApply: (payload: Record<string, unknown>) => void;
  onClear: () => void;
};

export const CategoryFiltersView = memo(function CategoryFiltersView({
  vm,
  onClose,
  onApply,
  onClear,
}: CategoryFiltersViewProps) {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState(vm.selectedCategory);
  const [selectedLocation, setSelectedLocation] = useState(vm.selectedLocation);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [condition, setCondition] = useState<'any' | 'new' | 'used'>('any');
  const [selectedDiagonal, setSelectedDiagonal] = useState<string>('21.5"');
  const [isManufacturerExpanded, setManufacturerExpanded] = useState(true);
  const [isModelExpanded, setModelExpanded] = useState(false);
  const [selectedManufacturers, setSelectedManufacturers] = useState<string[]>(['cyrix']);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [ratingFrom, setRatingFrom] = useState('4.5');
  const [ratingTo, setRatingTo] = useState('10');
  const [exchangeEnabled, setExchangeEnabled] = useState(true);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [locationSourceModalVisible, setLocationSourceModalVisible] = useState(false);
  const [multiSelectModalType, setMultiSelectModalType] = useState<MultiSelectModalType>(null);

  const sections = useMemo<Array<{ title: string; data: FilterSectionItem[] }>>(
    () => [
      { title: '', data: [{ id: 'category' }, { id: 'location' }, { id: 'price' }] },
      { title: '', data: [{ id: 'condition' }, { id: 'diagonal' }] },
      { title: '', data: [{ id: 'manufacturer' }, { id: 'model' }] },
      { title: '', data: [{ id: 'rating' }, { id: 'exchange' }] },
    ],
    []
  );

  const manufacturerSummary = selectedManufacturers.length
    ? PROCESSOR_MANUFACTURER_OPTIONS.filter((x) => selectedManufacturers.includes(x.id))
        .map((x) => x.label)
        .join(', ')
    : vm.processorManufacturerPlaceholder;

  const modelSummary = selectedModels.length
    ? PROCESSOR_MODEL_OPTIONS.filter((x) => selectedModels.includes(x.id))
        .map((x) => x.label)
        .join(', ')
    : vm.processorModelPlaceholder;

  const handleClear = () => {
    setSelectedCategory(vm.selectedCategory);
    setSelectedLocation(vm.selectedLocation);
    setMinPrice('');
    setMaxPrice('');
    setCondition('any');
    setSelectedDiagonal('21.5"');
    setManufacturerExpanded(true);
    setModelExpanded(false);
    setSelectedManufacturers([]);
    setSelectedModels([]);
    setRatingFrom('0');
    setRatingTo('10');
    setExchangeEnabled(false);
    onClear();
  };

  const handleApply = () => {
    onApply({
      category: selectedCategory,
      location: selectedLocation,
      price: {
        min: minPrice || null,
        max: maxPrice || null,
      },
      condition,
      diagonal: selectedDiagonal,
      processorManufacturers: selectedManufacturers,
      processorModels: selectedModels,
      rating: {
        from: Number(ratingFrom),
        to: Number(ratingTo),
      },
      exchangeEnabled,
    });
  };

  return (
    <ThemedView
      style={styles.screen}
      testID='category-filters-screen'
      lightColor='#f3f3f3'
      darkColor='#000'
    >
      <View style={styles.header}>
        <Pressable testID='category-filters-close' style={styles.iconButton} onPress={onClose}>
          <SymbolView
            name={{ ios: 'xmark', android: 'close', web: 'close' }}
            size={s(18)}
            tintColor='rgba(0,0,0,0.6)'
          />
        </Pressable>
        <Typography variant='h1' weight='semibold' style={styles.title}>
          {vm.title}
        </Typography>
        <Pressable testID='category-filters-clear' style={styles.clearButton} onPress={handleClear}>
          <Typography variant='t' style={styles.clearLabel}>
            {vm.clearLabel}
          </Typography>
        </Pressable>
      </View>

      <SectionList
        testID='category-filters-section-list'
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={() => null}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => {
          if (item.id === 'category') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.categoryLabel}
                </Typography>
                <Pressable
                  testID='category-filters-select-category'
                  style={styles.selectField}
                  onPress={() => setCategoryModalVisible(true)}
                >
                  <Typography variant='t' style={styles.selectValue}>
                    {selectedCategory}
                  </Typography>
                  <SymbolView
                    name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
                    size={s(16)}
                    tintColor='rgba(0,0,0,0.55)'
                  />
                </Pressable>
              </View>
            );
          }

          if (item.id === 'location') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.locationLabel}
                </Typography>
                <Pressable
                  testID='category-filters-select-location'
                  style={styles.selectField}
                  onPress={() => setLocationSourceModalVisible(true)}
                >
                  <Typography variant='t' style={styles.selectValue}>
                    {selectedLocation}
                  </Typography>
                  <SymbolView
                    name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
                    size={s(16)}
                    tintColor='rgba(0,0,0,0.55)'
                  />
                </Pressable>
              </View>
            );
          }

          if (item.id === 'price') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.priceLabel}
                </Typography>
                <View style={styles.priceInputsRow}>
                  <TextInput
                    testID='category-filters-price-min'
                    value={minPrice}
                    onChangeText={setMinPrice}
                    keyboardType='numeric'
                    placeholder='От'
                    placeholderTextColor='rgba(0,0,0,0.35)'
                    style={styles.priceInput}
                  />
                  <TextInput
                    testID='category-filters-price-max'
                    value={maxPrice}
                    onChangeText={setMaxPrice}
                    keyboardType='numeric'
                    placeholder='До'
                    placeholderTextColor='rgba(0,0,0,0.35)'
                    style={styles.priceInput}
                  />
                </View>
                <View style={styles.priceTrack}>
                  <View style={styles.priceTrackFill} />
                  <View style={[styles.priceThumb, styles.priceThumbLeft]} />
                  <View style={[styles.priceThumb, styles.priceThumbRight]} />
                </View>
              </View>
            );
          }

          if (item.id === 'condition') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.conditionLabel}
                </Typography>
                <View style={styles.segmentedRow}>
                  <Pressable
                    testID='category-filters-condition-any'
                    onPress={() => setCondition('any')}
                    style={[
                      styles.segmentedButton,
                      condition === 'any' && styles.segmentedButtonActive,
                    ]}
                  >
                    <Typography
                      style={[
                        styles.segmentedText,
                        condition === 'any' && styles.segmentedTextActive,
                      ]}
                    >
                      {vm.anyConditionLabel}
                    </Typography>
                  </Pressable>
                  <Pressable
                    testID='category-filters-condition-new'
                    onPress={() => setCondition('new')}
                    style={[
                      styles.segmentedButton,
                      condition === 'new' && styles.segmentedButtonActive,
                    ]}
                  >
                    <Typography
                      style={[
                        styles.segmentedText,
                        condition === 'new' && styles.segmentedTextActive,
                      ]}
                    >
                      {vm.newConditionLabel}
                    </Typography>
                  </Pressable>
                  <Pressable
                    testID='category-filters-condition-used'
                    onPress={() => setCondition('used')}
                    style={[
                      styles.segmentedButton,
                      condition === 'used' && styles.segmentedButtonActive,
                    ]}
                  >
                    <Typography
                      style={[
                        styles.segmentedText,
                        condition === 'used' && styles.segmentedTextActive,
                      ]}
                    >
                      {vm.usedConditionLabel}
                    </Typography>
                  </Pressable>
                </View>
              </View>
            );
          }

          if (item.id === 'diagonal') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.diagonalLabel}
                </Typography>
                <View style={styles.radioList}>
                  {DIAGONAL_OPTIONS.map((option) => {
                    const active = selectedDiagonal === option;
                    return (
                      <Pressable
                        key={option}
                        testID={`category-filters-diagonal-${option}`}
                        style={styles.radioItem}
                        onPress={() => setSelectedDiagonal(option)}
                      >
                        <View style={styles.radioOuter}>
                          {active ? <View style={styles.radioInner} /> : null}
                        </View>
                        <Typography style={styles.radioLabel}>{option}</Typography>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          }

          if (item.id === 'manufacturer' || item.id === 'model') {
            const isManufacturer = item.id === 'manufacturer';
            const expanded = isManufacturer ? isManufacturerExpanded : isModelExpanded;
            const title = isManufacturer ? vm.processorManufacturerLabel : vm.processorModelLabel;
            const summary = isManufacturer ? manufacturerSummary : modelSummary;
            const onToggleExpanded = isManufacturer ? setManufacturerExpanded : setModelExpanded;

            return (
              <View style={styles.rowBlock}>
                <Pressable
                  testID={
                    isManufacturer
                      ? 'category-filters-manufacturer-toggle'
                      : 'category-filters-model-toggle'
                  }
                  style={styles.accordionHeader}
                  onPress={() => onToggleExpanded(!expanded)}
                >
                  <Typography variant='t' weight='medium' style={styles.label}>
                    {title}
                  </Typography>
                  <SymbolView
                    name={{
                      ios: expanded ? 'chevron.up' : 'chevron.down',
                      android: expanded ? 'expand_less' : 'expand_more',
                      web: expanded ? 'expand_less' : 'expand_more',
                    }}
                    size={s(16)}
                    tintColor='rgba(0,0,0,0.55)'
                  />
                </Pressable>

                {expanded ? (
                  <Pressable
                    testID={
                      isManufacturer
                        ? 'category-filters-manufacturer-open-modal'
                        : 'category-filters-model-open-modal'
                    }
                    style={styles.searchLikeField}
                    onPress={() =>
                      setMultiSelectModalType(isManufacturer ? 'manufacturer' : 'model')
                    }
                  >
                    <Typography style={styles.searchLikeText} numberOfLines={1}>
                      {summary}
                    </Typography>
                  </Pressable>
                ) : null}
              </View>
            );
          }

          if (item.id === 'rating') {
            return (
              <View style={styles.rowBlock}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.ratingLabel}
                </Typography>
                <View style={styles.priceInputsRow}>
                  <TextInput
                    testID='category-filters-rating-from'
                    value={ratingFrom}
                    onChangeText={setRatingFrom}
                    keyboardType='numeric'
                    placeholder={vm.ratingFromLabel}
                    placeholderTextColor='rgba(0,0,0,0.35)'
                    style={styles.priceInput}
                  />
                  <TextInput
                    testID='category-filters-rating-to'
                    value={ratingTo}
                    onChangeText={setRatingTo}
                    keyboardType='numeric'
                    placeholder={vm.ratingToLabel}
                    placeholderTextColor='rgba(0,0,0,0.35)'
                    style={styles.priceInput}
                  />
                </View>
              </View>
            );
          }

          return (
            <View style={styles.rowBlock}>
              <View style={styles.switchRow}>
                <Typography variant='t' weight='medium' style={styles.label}>
                  {vm.exchangeLabel}
                </Typography>
                <Switch
                  testID='category-filters-exchange-switch'
                  value={exchangeEnabled}
                  onValueChange={setExchangeEnabled}
                />
              </View>
            </View>
          );
        }}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + s(8) }]}>
        <Pressable testID='category-filters-apply' style={styles.applyButton} onPress={handleApply}>
          <Typography variant='t' weight='semibold' style={styles.applyLabel}>
            {vm.applyLabel}
          </Typography>
        </Pressable>
      </View>

      <SearchableListModalConnected
        visible={categoryModalVisible}
        onClose={() => setCategoryModalVisible(false)}
        mode='single'
        searchEnabled={false}
        title={vm.categoryLabel}
        closeLabel='Закрыть'
        items={CATEGORY_OPTIONS}
        selectedIds={CATEGORY_OPTIONS.filter((x) => x.label === selectedCategory).map((x) => x.id)}
        onSubmitSelection={(payload) => {
          const selected = CATEGORY_OPTIONS.find((x) => x.id === payload.selectedIds[0]);
          if (selected) setSelectedCategory(selected.label);
        }}
      />

      <SearchableListModalConnected
        visible={locationSourceModalVisible}
        onClose={() => setLocationSourceModalVisible(false)}
        mode='single'
        searchEnabled={false}
        title={vm.locationLabel}
        closeLabel='Закрыть'
        items={[
          { id: 'list', label: selectedLocation },
          { id: 'geo', label: vm.byGeolocationLabel },
          { id: 'yandex-map', label: vm.chooseOnYandexMapLabel },
          { id: 'webview-map', label: vm.chooseInWebViewMapLabel },
        ]}
        onSubmitSelection={(payload) => {
          const selected = payload.selectedIds[0];
          if (selected === 'list') {
            setLocationModalVisible(true);
            return;
          }
          if (selected === 'geo') {
            setSelectedLocation(vm.byGeolocationLabel);
            return;
          }
          if (selected === 'yandex-map') {
            setSelectedLocation(vm.chooseOnYandexMapLabel);
            return;
          }
          setSelectedLocation(vm.chooseInWebViewMapLabel);
        }}
      />

      <SearchableListModalConnected
        visible={locationModalVisible}
        onClose={() => setLocationModalVisible(false)}
        mode='single'
        title={vm.locationLabel}
        closeLabel='Закрыть'
        items={LOCATION_OPTIONS}
        selectedIds={LOCATION_OPTIONS.filter((x) => x.label === selectedLocation).map((x) => x.id)}
        onSubmitSelection={(payload) => {
          const selected = LOCATION_OPTIONS.find((x) => x.id === payload.selectedIds[0]);
          if (selected) setSelectedLocation(selected.label);
        }}
      />

      <SearchableListModalConnected
        visible={multiSelectModalType !== null}
        onClose={() => setMultiSelectModalType(null)}
        mode='multi'
        title={
          multiSelectModalType === 'manufacturer'
            ? vm.processorManufacturerLabel
            : vm.processorModelLabel
        }
        closeLabel='Закрыть'
        submitLabel='Готово'
        items={
          multiSelectModalType === 'manufacturer'
            ? PROCESSOR_MANUFACTURER_OPTIONS
            : PROCESSOR_MODEL_OPTIONS
        }
        selectedIds={
          multiSelectModalType === 'manufacturer' ? selectedManufacturers : selectedModels
        }
        onChangeSelection={(ids) => {
          if (multiSelectModalType === 'manufacturer') {
            setSelectedManufacturers(ids);
            return;
          }
          setSelectedModels(ids);
        }}
      />
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    minHeight: vs(56),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f3f3f3',
  },
  iconButton: { padding: s(8) },
  title: { color: '#1f1f1f' },
  clearButton: { padding: s(8) },
  clearLabel: { color: '#a14f67' },
  contentContainer: {
    paddingHorizontal: s(16),
    paddingBottom: s(120),
    gap: s(2),
  },
  rowBlock: { paddingTop: s(10), gap: s(8) },
  label: { color: '#242424' },
  selectField: {
    minHeight: vs(42),
    backgroundColor: '#ebebeb',
    borderRadius: s(10),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectValue: { color: '#1f1f1f' },
  priceInputsRow: { flexDirection: 'row', gap: s(8) },
  priceInput: {
    flex: 1,
    minHeight: vs(42),
    backgroundColor: '#f4f4f4',
    borderRadius: s(10),
    paddingHorizontal: s(12),
    color: '#1f1f1f',
  },
  priceTrack: {
    marginTop: s(4),
    height: vs(18),
    justifyContent: 'center',
  },
  priceTrackFill: {
    height: vs(2),
    borderRadius: s(999),
    backgroundColor: '#8b8b8b',
  },
  priceThumb: {
    position: 'absolute',
    width: s(12),
    height: s(12),
    borderRadius: s(999),
    backgroundColor: '#4c4c4c',
  },
  priceThumbLeft: { left: s(0) },
  priceThumbRight: { left: '48%' },
  segmentedRow: { flexDirection: 'row', gap: s(8) },
  segmentedButton: {
    flex: 1,
    minHeight: vs(36),
    borderRadius: s(8),
    backgroundColor: '#ececec',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentedButtonActive: { backgroundColor: '#3b3b3b' },
  segmentedText: { color: '#2b2b2b' },
  segmentedTextActive: { color: '#fff' },
  radioList: { gap: s(10), paddingTop: s(2) },
  radioItem: { flexDirection: 'row', alignItems: 'center', gap: s(10) },
  radioOuter: {
    width: s(16),
    height: s(16),
    borderRadius: s(999),
    borderWidth: s(1),
    borderColor: '#c8c8c8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: s(10),
    height: s(10),
    borderRadius: s(999),
    backgroundColor: '#5fc581',
  },
  radioLabel: { color: '#2d2d2d' },
  accordionHeader: {
    minHeight: vs(28),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchLikeField: {
    minHeight: vs(42),
    borderRadius: s(10),
    backgroundColor: '#f3f3f3',
    borderWidth: s(1),
    borderColor: '#e1e1e1',
    paddingHorizontal: s(12),
    justifyContent: 'center',
  },
  searchLikeText: { color: 'rgba(0,0,0,0.5)' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footer: {
    position: 'absolute',
    left: s(0),
    right: s(0),
    bottom: s(0),
    backgroundColor: '#f3f3f3',
    paddingHorizontal: s(16),
    paddingTop: s(10),
  },
  applyButton: {
    minHeight: vs(44),
    borderRadius: s(10),
    backgroundColor: '#4ea6e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyLabel: { color: '#fff' },
});
