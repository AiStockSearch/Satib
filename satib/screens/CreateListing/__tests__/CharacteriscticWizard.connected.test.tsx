import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { CharacteriscticWizard } from '../components/CharacteriscticWizard/connected';
import type { CharacteriscticWizardCopy } from '../components/CharacteriscticWizard/types';

const COPY: CharacteriscticWizardCopy = {
  emptyTitle: 'Empty',
  emptyDescription: 'No fields',
  errorTitle: 'Error',
  retryLabel: 'Retry',
  yesLabel: 'Yes',
  noLabel: 'No',
  pickValueTitle: 'Pick',
  pickValueSearchPlaceholder: 'Search',
  applyLabel: 'Apply',
  closeLabel: 'Close',
  inputSubmitLabel: 'Apply',
  inputCancelLabel: 'Cancel',
};

describe('CharacteriscticWizard', () => {
  it('renders loading state', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteriscticWizard
          schema={null}
          loading
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );
    expect(getByTestId('listing-wizard-step2-loading')).toBeTruthy();
  });

  it('renders error state with retry button', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteriscticWizard
          schema={null}
          loading={false}
          errorText='Network error'
          characteristics={{}}
          onChangeCharacteristic={() => undefined}
          onRetry={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );
    expect(getByTestId('listing-wizard-step2-error')).toBeTruthy();
    expect(getByTestId('listing-wizard-step2-retry')).toBeTruthy();
  });

  it('renders empty state when schema has no visible fields', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteriscticWizard
          schema={[]}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );
    expect(getByTestId('listing-wizard-step2-empty')).toBeTruthy();
  });

  it('select pick updates characteristic', async () => {
    const onChange = jest.fn();
    const schema = [
      {
        code: 'condition',
        type: 'select',
        title: { ru: 'Состояние' },
        options: [
          { value: 'new', translations: { ru: 'Новое' } },
          { value: 'used', translations: { ru: 'Б/у' } },
        ],
      },
    ] as any;

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteriscticWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={onChange}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step2-row-condition'));

    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-pick-used')).toBeTruthy();
    });

    fireEvent.press(getByTestId('listing-wizard-step2-pick-used'));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith('condition', 'used');
    });
  });
});

