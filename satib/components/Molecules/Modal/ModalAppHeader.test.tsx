import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ModalAppHeader } from './ModalAppHeader';

describe('ModalAppHeader', () => {
  it('renders title and close button', () => {
    const onClose = jest.fn();
    const { getByText, getByTestId } = render(
      <ModalAppHeader title='Title' closeLabel='Close' onClose={onClose} testIDPrefix='header' />,
    );

    expect(getByText('Title')).toBeTruthy();
    fireEvent.press(getByTestId('header-close-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('hides close button when showCloseButton is false', () => {
    const { queryByTestId } = render(
      <ModalAppHeader title='Title' showCloseButton={false} onClose={jest.fn()} testIDPrefix='header' />,
    );
    expect(queryByTestId('header-close-button')).toBeNull();
  });

  it('uses explicit closeButtonTestID when provided', () => {
    const onClose = jest.fn();
    const { getByTestId } = render(
      <ModalAppHeader
        title='Title'
        closeLabel='Close'
        onClose={onClose}
        testIDPrefix='header'
        closeButtonTestID='language-modal-close'
      />,
    );

    fireEvent.press(getByTestId('language-modal-close'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
