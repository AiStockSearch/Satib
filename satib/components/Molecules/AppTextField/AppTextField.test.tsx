/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { TextInput } from 'react-native';

import { AppRestyleProvider } from '@/theme';

import { AppTextField } from './AppTextField';
import { AppTextFieldFocusChainDemo } from './AppTextFieldFocusChainDemo';
import { AppTextFieldFlatListDemo } from './AppTextFieldFlatListDemo';
import { AppTextFieldSectionListDemo } from './AppTextFieldSectionListDemo';
import { AppTextFieldZodValidationDemo } from './AppTextFieldZodValidationDemo';

function renderField(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('AppTextField', () => {
  it('renders label and value', () => {
    const { getByText, getByDisplayValue } = renderField(
      <AppTextField label='Имя' value='Виктор' onChangeText={() => undefined} />
    );

    expect(getByText('Имя')).toBeTruthy();
    expect(getByDisplayValue('Виктор')).toBeTruthy();
  });

  it('calls onChangeText on input change', () => {
    const onChangeText = jest.fn();
    const { getByTestId } = renderField(
      <AppTextField label='Имя' value='Виктор' onChangeText={onChangeText} testID='name' />
    );

    fireEvent.changeText(getByTestId('name.input'), 'Петр');
    expect(onChangeText).toHaveBeenCalledWith('Петр');
  });

  it('renders error helper only in error state', () => {
    const { queryByTestId, rerender, getByTestId, getByText } = renderField(
      <AppTextField label='Имя' value='' onChangeText={() => undefined} testID='name' />
    );

    expect(queryByTestId('name.error')).toBeNull();

    rerender(
      <AppRestyleProvider forcedScheme='light'>
        <AppTextField
          label='Имя'
          value=''
          onChangeText={() => undefined}
          testID='name'
          status='error'
          errorText='Обязательное поле для заполнения'
        />
      </AppRestyleProvider>
    );

    expect(getByTestId('name.error')).toBeTruthy();
    expect(getByText('Обязательное поле для заполнения')).toBeTruthy();
  });

  it('shows right icon on success', () => {
    const { queryByTestId } = renderField(
      <AppTextField
        label='Имя'
        value='Виктор'
        onChangeText={() => undefined}
        testID='name'
        status='success'
      />
    );

    expect(queryByTestId('name.rightIcon')).toBeTruthy();
  });

  it('respects editable=false', () => {
    const { getByTestId } = renderField(
      <AppTextField label='Имя' value='Виктор' onChangeText={() => undefined} testID='name' editable={false} />
    );

    expect(getByTestId('name.input').props.editable).toBe(false);
  });

  it('allows overriding selectTextOnFocus', () => {
    const { getByTestId } = renderField(
      <AppTextField
        label='Имя'
        value='Виктор'
        onChangeText={() => undefined}
        testID='name'
        selectTextOnFocus={false}
      />
    );

    expect(getByTestId('name.input').props.selectTextOnFocus).toBe(false);
  });

  it('moves focus to next field on submit (ref focus chain)', () => {
    const focusSpy = jest.spyOn(TextInput.prototype, 'focus');
    const { getByTestId } = renderField(<AppTextFieldFocusChainDemo testID='chain' />);

    fireEvent(getByTestId('chain.first.input'), 'submitEditing');
    expect(focusSpy).toHaveBeenCalled();
  });

  it('scrolls to focused input in SectionList demo', () => {
    const scrollToLocation = jest.fn();
    const { getByTestId } = renderField(
      <AppTextFieldSectionListDemo testID='list' listRefOverride={{ scrollToLocation }} />
    );

    fireEvent(getByTestId('list.firstName.input'), 'focus');
    expect(scrollToLocation).toHaveBeenCalled();
  });

  it('scrolls to focused input in FlatList demo', () => {
    const scrollToIndex = jest.fn();
    const { getByTestId } = renderField(
      <AppTextFieldFlatListDemo testID='flat' listRefOverride={{ scrollToIndex }} />
    );

    fireEvent(getByTestId('flat.a.input'), 'focus');
    expect(scrollToIndex).toHaveBeenCalled();
  });

  it('shows zod error after blur on invalid field', () => {
    const { getByTestId, queryByText } = renderField(<AppTextFieldZodValidationDemo testID='zod' />);

    expect(queryByText('Обязательное поле для заполнения')).toBeNull();

    fireEvent(getByTestId('zod.firstName.input'), 'blur');
    expect(queryByText('Обязательное поле для заполнения')).toBeTruthy();
  });
});

