import React from 'react';
import { render } from '@testing-library/react-native';
import { FilterSelectField } from './FilterSelectField';

const mockAppTextField = jest.fn(() => null);

jest.mock('@/components/Molecules/AppTextField', () => ({
  AppTextField: (props: unknown) => mockAppTextField(props),
}));

describe('FilterSelectField', () => {
  beforeEach(() => {
    mockAppTextField.mockClear();
  });

  it('shows fallback error when required and value is empty', () => {
    render(
      <FilterSelectField
        label='Категория *'
        value=''
        testID='filter-select-required-fallback'
        onPress={() => undefined}
      />,
    );

    expect(mockAppTextField).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'error',
        errorText: undefined,
      }),
    );
  });

  it('does not show fallback error for required non-empty single-char value', () => {
    render(
      <FilterSelectField
        label='Категория *'
        value='A'
        testID='filter-select-required-single-char'
        onPress={() => undefined}
      />,
    );

    expect(mockAppTextField).toHaveBeenCalledWith(
      expect.objectContaining({
        status: undefined,
      }),
    );
  });

  it('does not override explicit status/errorText from caller', () => {
    render(
      <FilterSelectField
        label='Категория *'
        value=''
        status='success'
        errorText='Все корректно'
        testID='filter-select-explicit-status'
        onPress={() => undefined}
      />,
    );

    expect(mockAppTextField).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'success',
        errorText: 'Все корректно',
      }),
    );
  });

  it('uses explicit isRequired over label marker for fallback behavior', () => {
    const onPress = () => undefined;

    render(
      <FilterSelectField
        label='Категория'
        isRequired
        value='  '
        testID='filter-select-explicit-required-true'
        onPress={onPress}
      />,
    );

    expect(mockAppTextField).toHaveBeenLastCalledWith(
      expect.objectContaining({
        status: 'error',
      }),
    );

    render(
      <FilterSelectField
        label='Категория *'
        isRequired={false}
        value=''
        testID='filter-select-explicit-required-false'
        onPress={onPress}
      />,
    );

    expect(mockAppTextField).toHaveBeenLastCalledWith(
      expect.objectContaining({
        status: undefined,
      }),
    );
  });
});
