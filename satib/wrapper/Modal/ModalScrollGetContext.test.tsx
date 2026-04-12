/**
 * ModalScrollGetContext — прокидывает scrollToY и layout.y в render-prop.
 */
import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';

import { ModalScrollContext } from './provider.modal';
import { ModalScrollGetContext } from './ModalScrollGetContext';

describe('ModalScrollGetContext', () => {
  it('passes null scroll context when outside provider', () => {
    render(
      <ModalScrollGetContext>
        {(ctx, y) => (
          <>
            <Text testID='ctx'>{ctx === null ? 'null' : 'ok'}</Text>
            <Text testID='y'>{y}</Text>
          </>
        )}
      </ModalScrollGetContext>
    );

    expect(screen.getByTestId('ctx').props.children).toBe('null');
    expect(screen.getByTestId('y').props.children).toBe(0);
  });

  it('passes scroll context from provider', () => {
    const scrollToY = jest.fn();
    render(
      <ModalScrollContext.Provider value={{ scrollToY }}>
        <ModalScrollGetContext>
          {(ctx) => <Text testID='has'>{ctx ? 'has' : 'no'}</Text>}
        </ModalScrollGetContext>
      </ModalScrollContext.Provider>
    );

    expect(screen.getByTestId('has').props.children).toBe('has');
  });
});
