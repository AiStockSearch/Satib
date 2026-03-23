/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import fixtures from './ModalTextField.fixture';

describe('ModalTextField fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['SingleLine', 'TextArea']));
  });

  it('renders TextArea fixture', () => {
    const TextArea = fixtures.TextArea as React.ComponentType;
    const { getByText } = render(<TextArea />);
    expect(getByText('Комментарий')).toBeTruthy();
    expect(getByText('23/1000')).toBeTruthy();
  });
});
