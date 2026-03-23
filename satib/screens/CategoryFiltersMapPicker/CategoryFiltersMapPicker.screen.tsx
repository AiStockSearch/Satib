import React, { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Typography } from '@/components/Typography';
import { View as ThemedView } from '@/components/Themed';
import { s, vs } from '@/utils/scale';
import type { CategoryFiltersMapPickerViewModel } from './CategoryFiltersMapPicker.types';

type Props = {
  vm: CategoryFiltersMapPickerViewModel;
  source: 'yandex' | 'webview';
  lat: string;
  lng: string;
  address: string;
  onChangeLat: (value: string) => void;
  onChangeLng: (value: string) => void;
  onChangeAddress: (value: string) => void;
  onPickPreset: (lat: string, lng: string, address: string) => void;
  onSave: () => void;
  onCancel: () => void;
};

export const CategoryFiltersMapPickerView = memo(function CategoryFiltersMapPickerView({
  vm,
  source,
  lat,
  lng,
  address,
  onChangeLat,
  onChangeLng,
  onChangeAddress,
  onPickPreset,
  onSave,
  onCancel,
}: Props) {
  return (
    <ThemedView style={styles.screen} lightColor='#fff' darkColor='#000' testID='category-map-picker-screen'>
      <View style={styles.header}>
        <Typography variant='h1' weight='semibold'>
          {source === 'yandex' ? vm.titleYandex : vm.titleWebView}
        </Typography>
        <Typography variant='t' style={styles.subtitle}>
          {vm.subtitle}
        </Typography>
      </View>

      <Pressable
        testID='category-map-picker-canvas'
        style={styles.canvas}
        onPress={() => onPickPreset('41.311081', '69.240562', 'Ташкент, центр')}
      >
        <Typography variant='t' style={styles.canvasText}>
          {vm.pickPointLabel}
        </Typography>
      </Pressable>

      <View style={styles.form}>
        <Typography variant='caption'>{vm.latitudeLabel}</Typography>
        <TextInput
          testID='category-map-picker-lat'
          value={lat}
          onChangeText={onChangeLat}
          keyboardType='numeric'
          style={styles.input}
        />
        <Typography variant='caption'>{vm.longitudeLabel}</Typography>
        <TextInput
          testID='category-map-picker-lng'
          value={lng}
          onChangeText={onChangeLng}
          keyboardType='numeric'
          style={styles.input}
        />
        <Typography variant='caption'>{vm.addressLabel}</Typography>
        <TextInput
          testID='category-map-picker-address'
          value={address}
          onChangeText={onChangeAddress}
          style={styles.input}
        />
      </View>

      <View style={styles.footer}>
        <Pressable testID='category-map-picker-cancel' style={styles.secondaryButton} onPress={onCancel}>
          <Typography variant='t'>{vm.cancelLabel}</Typography>
        </Pressable>
        <Pressable testID='category-map-picker-save' style={styles.primaryButton} onPress={onSave}>
          <Typography variant='t' weight='semibold' style={styles.primaryLabel}>
            {vm.saveLabel}
          </Typography>
        </Pressable>
      </View>
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1, padding: s(16) },
  header: { gap: vs(6), marginBottom: vs(12) },
  subtitle: { color: 'rgba(0,0,0,0.6)' },
  canvas: {
    minHeight: vs(180),
    borderRadius: s(12),
    backgroundColor: '#f0f2f6',
    borderWidth: s(1),
    borderColor: '#e0e4ea',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(14),
  },
  canvasText: { color: '#333' },
  form: { gap: vs(8) },
  input: {
    minHeight: vs(40),
    borderRadius: s(10),
    borderWidth: s(1),
    borderColor: '#d9d9d9',
    paddingHorizontal: s(12),
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    gap: s(8),
    paddingTop: vs(16),
  },
  secondaryButton: {
    flex: 1,
    minHeight: vs(44),
    borderRadius: s(10),
    borderWidth: s(1),
    borderColor: '#d0d0d0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    flex: 1,
    minHeight: vs(44),
    borderRadius: s(10),
    backgroundColor: '#4ea6e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: { color: '#fff' },
});
