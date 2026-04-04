import React, { useMemo } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { useTheme } from '@shopify/restyle';

import { ListingDetailsAskCompose } from './ListingDetailsAskCompose';
import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import type { AppRestyleTheme } from '@/theme';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function ComposeUnderTheme() {
  const theme = useTheme<AppRestyleTheme>();
  const sectionStyles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskCompose
      questionTitle='Спросите у продавца'
      sectionTitleStyle={sectionStyles.sectionTitle}
      inputPlaceholder='Привет'
      quickQuestions={['Вопрос 1']}
      onSubmitQuestion={jest.fn()}
    />
  );
}

describe('ListingDetailsAskCompose', () => {
  it('renders title, input and quick question', () => {
    const { getByTestId, getByText } = renderWithRestyle(<ComposeUnderTheme />);
    expect(getByText('Спросите у продавца')).toBeTruthy();
    expect(getByTestId('listing-ask-seller-input')).toBeTruthy();
    expect(getByText('Вопрос 1')).toBeTruthy();
  });

  it('fills input when quick question is pressed', () => {
    const { getByTestId, getByText } = renderWithRestyle(<ComposeUnderTheme />);
    fireEvent.press(getByText('Вопрос 1'));
    const input = getByTestId('listing-ask-seller-input');
    expect(input.props.value).toBe('Вопрос 1');
  });
});
