
/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import type { AddressSearchSuggestion } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { MapsSelectWizard } from '../components/MapsSelectWizard/connected';
import type { MapsSelectWizardCopy } from '../components/MapsSelectWizard/types';

const MOCK_COPY: MapsSelectWizardCopy = {
  searchPlaceholder: 'Поиск адреса',
  searchAccessibilityLabel: 'Поле поиска адреса',
};

const SUGGESTION: AddressSearchSuggestion = {
  id: 's-1',
  primaryText: 'ул. Навои',
  secondaryText: 'Ташкент',
  kind: 'street',
  sortRank: 1,
  position: { latitude: 41.31, longitude: 69.28 },
  formattedLabel: 'Ташкент, ул. Навои, 1',
};

type Extra = Partial<React.ComponentProps<typeof MapsSelectWizard>>;

function renderStep1(extra: Extra = {}) {
  const onSearchQueryChange = extra.onSearchQueryChange ?? jest.fn();
  const onSelectSuggestion = extra.onSelectSuggestion ?? jest.fn();
  const onMapPickCoordinate = extra.onMapPickCoordinate ?? jest.fn();
  const onMyLocationPress = extra.onMyLocationPress ?? jest.fn();

  return renderWithRestyle(
    <LinguiProvider>
      <MapsSelectWizard
        searchQuery={extra.searchQuery ?? ''}
        onSearchQueryChange={onSearchQueryChange}
        suggestions={extra.suggestions ?? []}
        searchLoading={extra.searchLoading ?? false}
        onSelectSuggestion={onSelectSuggestion}
        markerLatitude={extra.markerLatitude ?? null}
        markerLongitude={extra.markerLongitude ?? null}
        onMapPickCoordinate={onMapPickCoordinate}
        onMyLocationPress={onMyLocationPress}
        copy={extra.copy ?? MOCK_COPY}
        markerAccessibilityHint={extra.markerAccessibilityHint ?? 'Маркер'}
        myLocationAccessibilityLabel={extra.myLocationAccessibilityLabel ?? 'Я здесь'}
      />
    </LinguiProvider>,
  );
}

describe('MapsSelectWizard', () => {
  it('renders root and search field', () => {
    const { getByTestId } = renderStep1();
    expect(getByTestId('listing-wizard-step1-root')).toBeTruthy();
    expect(getByTestId('listing-wizard-step1-search')).toBeTruthy();
  });

  it('shows loading indicator when searchLoading', () => {
    const { getByTestId } = renderStep1({ searchLoading: true });
    expect(getByTestId('listing-wizard-step1-search-loading')).toBeTruthy();
  });

  it('does not show loading when searchLoading is false', () => {
    const { queryByTestId } = renderStep1({ searchLoading: false });
    expect(queryByTestId('listing-wizard-step1-search-loading')).toBeNull();
  });

  it('renders suggestions list and calls onSelectSuggestion', () => {
    const onSelectSuggestion = jest.fn();
    const { getByTestId } = renderStep1({
      suggestions: [SUGGESTION],
      onSelectSuggestion,
    });
    expect(getByTestId('listing-wizard-step1-suggestions')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-step1-suggestion-s-1'));
    expect(onSelectSuggestion).toHaveBeenCalledWith(SUGGESTION);
  });

  it('calls onSearchQueryChange when user types in search', () => {
    const onSearchQueryChange = jest.fn();
    const { getByTestId } = renderStep1({ onSearchQueryChange });
    fireEvent.changeText(getByTestId('listing-wizard-step1-search.input'), 'Таш');
    expect(onSearchQueryChange).toHaveBeenCalledWith('Таш');
  });

  it('calls onMyLocationPress when my location button is pressed', () => {
    const onMyLocationPress = jest.fn();
    const { getByTestId } = renderStep1({ onMyLocationPress });
    fireEvent.press(getByTestId('listing-wizard-step1-my-location'));
    expect(onMyLocationPress).toHaveBeenCalled();
  });

  it('renders map container', () => {
    const { getByTestId } = renderStep1();
    expect(getByTestId('listing-wizard-step1-map-shell')).toBeTruthy();
  });

  it('calls onMapPickCoordinate when pick marker is pressed', () => {
    const onMapPickCoordinate = jest.fn();
    const { getByTestId } = renderStep1({
      markerLatitude: 55.7508,
      markerLongitude: 37.617,
      onMapPickCoordinate,
    });
    fireEvent.press(getByTestId('listing-wizard-step1-pick-marker'));
    expect(onMapPickCoordinate).toHaveBeenCalledWith(55.7508, 37.617);
  });
});

