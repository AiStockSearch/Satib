import { AppTextField } from '@/components/Molecules/AppTextField';
import { memo } from 'react';

type FilterSelectFieldProps = {
  label: string;
  value: string;
  testID: string;
  onPress: () => void;
  disabled?: boolean;
};

export const FilterSelectField = memo(function FilterSelectField({
  label,
  value,
  testID,
  onPress,
  disabled = false,
}: FilterSelectFieldProps) {
  return (
      <AppTextField
        testID={testID}
        value={value}
        label={label}
        mode='picker'
        editable={!disabled}
        onChangeText={() => null}
        status={label.includes('*') &&value.length<2 ? "error" : undefined}
        onPress={disabled ? undefined : onPress}
        inputProps={{multiline:true}}
      />
  );
});
