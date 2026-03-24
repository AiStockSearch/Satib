import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeAccordionCard } from './HomeAccordionCard';
import { AppRestyleProvider } from '@/theme';

function renderAccordion(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

const item = {
  id: 'a1',
  title: 'T1',
  subtitle: 'S1',
};

describe('HomeAccordionCard', () => {
  it('renders pressable with stable testID', () => {
    const { getByTestId } = renderAccordion(<HomeAccordionCard item={item} onPressItem={() => undefined} />);

    expect(getByTestId('home-accordion-item-a1')).toBeTruthy();
  });

  it('calls onPressItem with item', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderAccordion(<HomeAccordionCard item={item} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-accordion-item-a1'));
    expect(onPressItem).toHaveBeenCalledTimes(1);
    expect(onPressItem).toHaveBeenCalledWith(item);
  });
});
