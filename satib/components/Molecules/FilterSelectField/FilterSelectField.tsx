import { AppTextField } from '@/components/Molecules/AppTextField';
import { memo } from 'react';

type FilterSelectFieldProps = {
  label: string;
  value: string;
  testID: string;
  onPress: () => void;
  isRequired?: boolean;
  disabled?: boolean;
  status?: 'default' | 'success' | 'error';
  errorText?: string;
};

export const FilterSelectField = memo(function FilterSelectField({
  label,
  value,
  testID,
  onPress,
  isRequired,
  disabled = false,
  status,
  errorText,
}: FilterSelectFieldProps) {
  const required = isRequired ?? label.includes('*');
  const fallbackStatus = required && value.trim().length === 0 ? 'error' : undefined;
  const resolvedStatus = status ?? fallbackStatus;

  return (
      <AppTextField
        testID={testID}
        value={value}
        label={label}
        mode='picker'
        editable={!disabled}
        onChangeText={() => null}
        status={resolvedStatus}
        errorText={errorText}
        onPress={disabled ? undefined : onPress}
        inputProps={{multiline:true}}
      />
  );
});
