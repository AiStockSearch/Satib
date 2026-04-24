/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, fireEvent, render, renderHook } from '@testing-library/react-native';

import { MapControlsKit } from '@/components/Organisms/MapControlsKit';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { useRealtyMapController } from '@/screens/RealtyMap/hooks/useRealtyMapController';
import type { RealtyMapAddressOption } from '@/screens/RealtyMap/RealtyMap.types';

import { RealtyMapAddressSearchModal } from '../RealtyMapAddressSearchModal/RealtyMapAddressSearchModal';

const TEST_ADDRESS_OPTIONS: RealtyMapAddressOption[] = [
  { id: '1', label: 'Test Address 1', latitude: 41.3113, longitude: 69.2797 },
];

function renderWithLingui(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('RealtyMap controls and address modal', () => {
  it('triggers control callbacks by testID buttons', () => {
    const onMyLocationPress = jest.fn();
    const onZoomIn = jest.fn();
    const onZoomOut = jest.fn();
    const onOpenAddressSearch = jest.fn();

    const { getByTestId } = renderWithLingui(
      <MapControlsKit
        onMyLocationPress={onMyLocationPress}
        onZoomInPress={onZoomIn}
        onZoomOutPress={onZoomOut}
        onOpenAddressSearchPress={onOpenAddressSearch}
      />,
    );

    fireEvent.press(getByTestId('realty-map-control-my-location'));
    fireEvent.press(getByTestId('realty-map-control-zoom-in'));
    fireEvent.press(getByTestId('realty-map-control-zoom-out'));
    fireEvent.press(getByTestId('realty-map-control-address-search'));

    expect(onMyLocationPress).toHaveBeenCalledTimes(1);
    expect(onZoomIn).toHaveBeenCalledTimes(1);
    expect(onZoomOut).toHaveBeenCalledTimes(1);
    expect(onOpenAddressSearch).toHaveBeenCalledTimes(1);
  });

  it('renders spec-compliant control chrome (stable testIDs)', () => {
    const { getByTestId } = renderWithLingui(
      <MapControlsKit
        onMyLocationPress={jest.fn()}
        onZoomInPress={jest.fn()}
        onZoomOutPress={jest.fn()}
        onOpenAddressSearchPress={jest.fn()}
      />,
    );

    expect(getByTestId('realty-map-control-address-search')).toBeTruthy();
    expect(getByTestId('realty-map-control-my-location')).toBeTruthy();
    expect(getByTestId('realty-map-control-zoom-in')).toBeTruthy();
    expect(getByTestId('realty-map-control-zoom-out')).toBeTruthy();
  });

  it('selects address in modal and closes in controller when map is ready', () => {
    const selectedFromAction = jest.fn();
    const { result } = renderHookWithLingui(() =>
      useRealtyMapController({
        actions: { onAddressSelect: selectedFromAction },
      }),
    );

    act(() => {
      result.current.onMapReady();
      result.current.onOpenAddressSearch?.();
    });

    const { getByTestId, rerender } = renderWithLingui(
      <RealtyMapAddressSearchModal
        visible={Boolean(result.current.isAddressSearchVisible)}
        onClose={() => result.current.onCloseAddressSearch?.()}
        onSelectAddress={(address) => result.current.onSelectAddress?.(address)}
        options={TEST_ADDRESS_OPTIONS}
      />,
    );

    fireEvent.press(getByTestId('realty-map-address-result-0'));

    expect(result.current.selectedAddress).not.toBeNull();
    expect(result.current.isAddressSearchVisible).toBe(false);
    expect(selectedFromAction).toHaveBeenCalledTimes(1);

    act(() => {
      result.current.onOpenAddressSearch?.();
    });

    rerender(
      <LinguiProvider>
        <RealtyMapAddressSearchModal
          visible={Boolean(result.current.isAddressSearchVisible)}
          onClose={() => result.current.onCloseAddressSearch?.()}
          onSelectAddress={(address) => result.current.onSelectAddress?.(address)}
          options={TEST_ADDRESS_OPTIONS}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('realty-map-address-close'));
    expect(result.current.isAddressSearchVisible).toBe(false);
  });

  it('renders empty state in address modal when options list is empty', () => {
    const { getByTestId, queryByTestId } = renderWithLingui(
      <RealtyMapAddressSearchModal visible onClose={jest.fn()} onSelectAddress={jest.fn()} options={[]} />,
    );

    expect(getByTestId('realty-map-address-empty-state')).toBeTruthy();
    expect(queryByTestId('realty-map-address-result-0')).toBeNull();
  });

  it('guards map commands and address selection while map is not ready', () => {
    const onMyLocation = jest.fn();
    const onZoomIn = jest.fn();
    const onZoomOut = jest.fn();
    const onAddressSelect = jest.fn();
    const testAddress: RealtyMapAddressOption = {
      id: 'x',
      label: 'Test',
      latitude: 41.3,
      longitude: 69.2,
    };

    const { result } = renderHookWithLingui(() =>
      useRealtyMapController({
        actions: { onMyLocation, onZoomIn, onZoomOut, onAddressSelect },
      }),
    );

    act(() => {
      result.current.onMyLocationPress?.();
      result.current.onZoomInPress?.();
      result.current.onZoomOutPress?.();
      result.current.onSelectAddress?.(testAddress);
    });

    expect(onMyLocation).not.toHaveBeenCalled();
    expect(onZoomIn).not.toHaveBeenCalled();
    expect(onZoomOut).not.toHaveBeenCalled();
    expect(onAddressSelect).not.toHaveBeenCalled();
    expect(result.current.selectedAddress).toBeNull();
  });
});

function renderHookWithLingui<T>(callback: () => T) {
  return renderHook(callback, {
    wrapper: ({ children }: { children: React.ReactNode }) => <LinguiProvider>{children}</LinguiProvider>,
  });
}
