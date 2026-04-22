import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';

import type { VehicleCascadeBlockProps } from './VehicleCascadeBlock.types';

const KIND_DEFS: { id: VehicleKind; labelKey: keyof VehicleCascadeBlockProps['copy'] }[] = [
  { id: 'AUTO', labelKey: 'kindAuto' },
  { id: 'TRUCK', labelKey: 'kindTruck' },
  { id: 'MOTORCYCLE', labelKey: 'kindMoto' },
  { id: 'BOAT', labelKey: 'kindBoat' },
];

export const VehicleCascadeBlock = memo(function VehicleCascadeBlock(props: VehicleCascadeBlockProps) {
  const { kind, yearValue, makeValue, modelValue, onOpenKind, onOpenYear, onOpenMake, onOpenModel, copy } = props;

  const kindDisplay = useMemo(() => {
    if (!kind) return '';
    const row = KIND_DEFS.find((x) => x.id === kind);
    return row ? copy[row.labelKey] : kind;
  }, [copy, kind]);

  const yearDisplay = yearValue.trim();
  const makeDisplay = makeValue.trim();
  const modelDisplay = modelValue.trim();

  return (
    <View style={styles.block} testID='vehicle-cascade-root'>
      <FilterSelectField
        label={copy.kindLabel}
        value={kindDisplay}
        testID='vehicle-cascade-kind'
        onPress={onOpenKind}
      />
      <FilterSelectField
        label={copy.yearLabel}
        value={yearDisplay}
        testID='vehicle-cascade-year'
        disabled={!kind}
        onPress={() => {
          if (kind) onOpenYear();
        }}
      />
      <FilterSelectField
        label={copy.makeLabel}
        value={makeDisplay}
        testID='vehicle-cascade-make'
        disabled={!kind || !yearDisplay}
        onPress={() => {
          if (kind && yearDisplay) onOpenMake();
        }}
      />
      <FilterSelectField
        label={copy.modelLabel}
        value={modelDisplay}
        testID='vehicle-cascade-model'
        disabled={!kind || !yearDisplay || !makeDisplay}
        onPress={() => {
          if (kind && yearDisplay && makeDisplay) onOpenModel();
        }}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  block: { gap: 2 },
});
