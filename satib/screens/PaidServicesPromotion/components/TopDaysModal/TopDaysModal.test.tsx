/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { TopDaysModal } from './TopDaysModal';

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        modalWrapperOverlayScrim: 'rgba(0,0,0,0.3)',
        modalSheetCanvasBg: '#f0f0f0',
        borderSubtle: '#ccc',
        foregroundRegular: '#111',
        foregroundSubdued: '#666',
        backgroundSurface: '#fff',
        highlightPrimary: '#0277bd',
        modalRowSelectedWash: '#e3f2fd',
      },
    }),
  };
});

const OPTIONS = [
  { days: 3, durationLabel: '3 дня', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '700 сум' },
  { days: 7, durationLabel: '7 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '500 сум' },
] as const;

describe('TopDaysModal', () => {
  it('calls onPick with days when a card is pressed', () => {
    const onPick = jest.fn();
    const onClose = jest.fn();

    render(
      <TopDaysModal
        visible
        title='Выберите количество дней в топе'
        closeLabel='Закрыть'
        options={OPTIONS}
        selected={3}
        onPick={onPick}
        onClose={onClose}
      />,
    );

    fireEvent.press(screen.getByTestId('paid-services-promotion-top-days-choice-7'));
    expect(onPick).toHaveBeenCalledWith(7);
  });

  it('calls onClose when backdrop (scrim) is pressed', () => {
    const onClose = jest.fn();
    render(
      <TopDaysModal
        visible
        title='T'
        closeLabel='Закрыть'
        options={OPTIONS}
        onPick={jest.fn()}
        onClose={onClose}
      />,
    );

    fireEvent.press(screen.getByTestId('paid-services-promotion-top-days-modal-backdrop'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose when close label is pressed', () => {
    const onClose = jest.fn();
    render(
      <TopDaysModal
        visible
        title='T'
        closeLabel='Закрыть'
        options={OPTIONS}
        onPick={jest.fn()}
        onClose={onClose}
      />,
    );

    fireEvent.press(screen.getByTestId('paid-services-promotion-top-days-modal-close'));
    expect(onClose).toHaveBeenCalled();
  });
});
