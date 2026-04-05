import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { ListingWizardProvider, useListingWizard } from './ListingWizardContext';

function OutsideConsumer() {
  useListingWizard();
  return <Text>x</Text>;
}

function BumpStep() {
  const { state, dispatch } = useListingWizard();
  return (
    <Pressable testID="bump-step" onPress={() => dispatch({ type: 'WIZARD_NEXT' })}>
      <Text testID="step-index">{String(state.stepIndex)}</Text>
    </Pressable>
  );
}

function SetTitle() {
  const { state, dispatch } = useListingWizard();
  return (
    <Pressable testID="set-title" onPress={() => dispatch({ type: 'DRAFT_SET_TITLE', title: 'Hello' })}>
      <Text testID="draft-title">{state.draft.title}</Text>
    </Pressable>
  );
}

describe('ListingWizardContext', () => {
  it('throws when useListingWizard is used outside ListingWizardProvider', () => {
    expect(() => render(<OutsideConsumer />)).toThrow('useListingWizard must be used within ListingWizardProvider');
  });

  it('provides initial state inside ListingWizardProvider', () => {
    const { getByTestId } = render(
      <ListingWizardProvider>
        <BumpStep />
      </ListingWizardProvider>,
    );
    expect(getByTestId('step-index')).toHaveTextContent('0');
  });

  it('dispatch from context updates state for consumers', () => {
    const { getByTestId } = render(
      <ListingWizardProvider>
        <BumpStep />
      </ListingWizardProvider>,
    );
    fireEvent.press(getByTestId('bump-step'));
    expect(getByTestId('step-index')).toHaveTextContent('1');
  });

  it('draft updates propagate through context', () => {
    const { getByTestId } = render(
      <ListingWizardProvider>
        <SetTitle />
      </ListingWizardProvider>,
    );
    expect(getByTestId('draft-title')).toHaveTextContent('');
    fireEvent.press(getByTestId('set-title'));
    expect(getByTestId('draft-title')).toHaveTextContent('Hello');
  });
});
