/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingWizardStepPlaceholder } from '../components/ListingWizardStepPlaceholder';

describe('ListingWizardStepPlaceholder', () => {
  it('renders title, testID and accessibilityLabel', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <ListingWizardStepPlaceholder title='Step label' testID='wizard-step-x' />,
    );
    const root = getByTestId('wizard-step-x');
    expect(root.props.accessibilityLabel).toBe('Step label');
    expect(getByText('Step label')).toBeTruthy();
    expect(getByText('…')).toBeTruthy();
  });
});
