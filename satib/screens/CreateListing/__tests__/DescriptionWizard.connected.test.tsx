import React from 'react';
import { render } from '@testing-library/react-native';

import { DescriptionWizard } from '../components/DescriptionWizard/connected';

describe('DescriptionWizard', () => {
  it('shows counter and min-length hint for short text', () => {
    const r = render(
      <DescriptionWizard
        description='коротко'
        minLen={5}
        maxLen={2000}
        onDescriptionChange={() => undefined}
        copy={{
          placeholder: 'Опишите подробности вашего объявления',
          minLengthHint: 'Введите не менее 5 символов',
          countText: (n) => `${n}/2000`,
        }}
      />,
    );

    expect(r.getByTestId('listing-wizard-step4-count').props.children).toBe('7/2000');
    expect(r.getByTestId('listing-wizard-step4-min-hint').props.children).toBe(' ');
  });
});

