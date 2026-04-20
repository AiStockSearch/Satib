/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { ActionModalTextInputSheetScreen } from './ActionModalTextInputSheet.screen';

describe('ActionModalTextInputSheetScreen', () => {
  it('enables autofocus and disables select-on-focus for input field', () => {
    const { getByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <ActionModalTextInputSheetScreen
          visible
          title='Введите значение'
          closeLabel='Закрыть'
          label='Желаемая должность'
          placeholder='Желаемая должность'
          value='Маляр'
          onChangeText={() => undefined}
          primaryLabel='Применить'
          secondaryLabel='Отмена'
          onPrimaryPress={() => undefined}
          onSecondaryPress={() => undefined}
          testIDPrefix='action-modal-text-input'
        />
      </AppRestyleProvider>
    );

    const input = getByTestId('action-modal-text-input.input');

    expect(input.props.autoFocus).toBe(true);
    expect(input.props.selectTextOnFocus).toBe(false);
  });
});
