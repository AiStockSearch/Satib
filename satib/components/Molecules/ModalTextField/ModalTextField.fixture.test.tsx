/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import fixtures from './ModalTextField.fixture';

describe('ModalTextField fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['SingleLine', 'TextArea', 'TextAreaPlaceholderOnly']));
  });

  it('renders TextArea fixture', () => {
    const TextArea = fixtures.TextArea as React.ComponentType;
    const { getByText } = renderWithRestyle(<TextArea />);
    expect(getByText('Комментарий')).toBeTruthy();
    expect(getByText('23/1000')).toBeTruthy();
  });

  it('does not count placeholder as typed text', () => {
    const TextAreaPlaceholderOnly = fixtures.TextAreaPlaceholderOnly as React.ComponentType;
    const { getByText } = renderWithRestyle(<TextAreaPlaceholderOnly />);
    expect(getByText('0/1000')).toBeTruthy();
  });
});
