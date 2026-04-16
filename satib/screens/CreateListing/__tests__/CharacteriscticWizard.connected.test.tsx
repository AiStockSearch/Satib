import { fireEvent, waitFor } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { CharacteristicWizard } from '../components/CharacteriscticWizard/connected';
import type { CharacteristicWizardCopy } from '../components/CharacteriscticWizard/types';

const COPY: CharacteristicWizardCopy = {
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
  inputValueTitle: 'Enter value',
  inputSubmitLabel: 'Apply',
  inputCancelLabel: 'Cancel',
  requiredFieldErrorText: 'Required field',
  invalidNumberErrorText: 'Invalid number',
};

describe('CharacteristicWizard', () => {
  it('renders loading state', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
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
        <CharacteristicWizard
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
        <CharacteristicWizard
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

    const { getByTestId, queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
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
    await waitFor(() => {
      expect(queryByTestId('listing-wizard-step2-pick-used')).toBeNull();
    });
  });

  it('marks missing required fields with row-level error', () => {
    const schema = [{ code: 'brand', type: 'text', title: { ru: 'Марка' }, is_required: true }] as any;

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    expect(getByTestId('listing-wizard-step2-row-brand.error')).toBeTruthy();
  });

  it('treats fields with runtime options as list-only picker', async () => {
    const onChange = jest.fn();
    const schema = [
      {
        code: 'rooms',
        type: 'integer',
        title: { ru: 'Количество комнат' },
        options: [
          { value: '1', translations: { ru: '1 комната' } },
          { value: '2', translations: { ru: '2 комнаты' } },
        ],
      },
    ] as any;

    const { getByTestId, queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={onChange}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step2-row-rooms'));

    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-pick-2')).toBeTruthy();
    });
    expect(queryByTestId('listing-wizard-step2-input-card')).toBeNull();

    fireEvent.press(getByTestId('listing-wizard-step2-pick-2'));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith('rooms', '2');
    });
  });

  it('shows text modal for numeric field without options', async () => {
    const schema = [{ code: 'mileage', type: 'integer', title: { ru: 'Пробег' } }] as any;

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step2-row-mileage'));

    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-input-card')).toBeTruthy();
    });
  });

  it('shows inline error for invalid numeric input and blocks apply', async () => {
    const onChange = jest.fn();
    const schema = [{ code: 'mileage', type: 'integer', title: { ru: 'Пробег' } }] as any;

    const { getByTestId, queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{}}
          onChangeCharacteristic={onChange}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step2-row-mileage'));

    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-input-card')).toBeTruthy();
    });

    fireEvent.changeText(getByTestId('listing-wizard-step2-input.input'), 'abc');
    fireEvent.press(getByTestId('listing-wizard-step2-input-apply'));

    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-input.error')).toBeTruthy();
    });
    expect(onChange).not.toHaveBeenCalled();
    expect(queryByTestId('listing-wizard-step2-input-card')).toBeTruthy();
  });

  it('resets text modal value when switching fallback select fields', async () => {
    const schema = [
      { code: 'brand', type: 'select', title: { ru: 'Марка' } },
      { code: 'model', type: 'select', title: { ru: 'Модель' } },
    ] as any;

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <CharacteristicWizard
          schema={schema}
          loading={false}
          errorText={null}
          characteristics={{ brand: 'Hydai', model: 'DX-200' }}
          onChangeCharacteristic={() => undefined}
          copy={COPY}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step2-row-model'));
    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-input.input').props.value).toBe('DX-200');
    });
    fireEvent.press(getByTestId('listing-wizard-step2-input-cancel'));

    fireEvent.press(getByTestId('listing-wizard-step2-row-brand'));
    await waitFor(() => {
      expect(getByTestId('listing-wizard-step2-input.input').props.value).toBe('Hydai');
    });
  });
});

