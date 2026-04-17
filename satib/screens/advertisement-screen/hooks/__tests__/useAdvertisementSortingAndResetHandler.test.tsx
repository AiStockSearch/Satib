/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { useAdvertisementSortingAndResetHandler } from '../useAdvertisementSortingAndResetHandler';

function setup() {
  const setSelectedSortKey = jest.fn();
  const setTitleSearchValue = jest.fn();
  const setSelectedStatusId = jest.fn();
  const setTitleSearchModalVisible = jest.fn();
  const setSortModalVisible = jest.fn();
  const reload = jest.fn();

  const { result } = renderHook(() =>
    useAdvertisementSortingAndResetHandler({
      setSelectedSortKey,
      setTitleSearchValue,
      setSelectedStatusId,
      setTitleSearchModalVisible,
      setSortModalVisible,
      reload,
    }),
  );

  return {
    handler: result.current,
    setSelectedSortKey,
    setTitleSearchValue,
    setSelectedStatusId,
    setTitleSearchModalVisible,
    setSortModalVisible,
    reload,
  };
}

describe('useAdvertisementSortingAndResetHandler', () => {
  it('on reset: default sort, empty search, active status, close modals, reload', () => {
    const h = setup();
    act(() => {
      h.handler('reset');
    });
    expect(h.setSelectedSortKey).toHaveBeenCalledWith('default');
    expect(h.setTitleSearchValue).toHaveBeenCalledWith('');
    expect(h.setSelectedStatusId).toHaveBeenCalledWith('active');
    expect(h.setTitleSearchModalVisible).toHaveBeenCalledWith(false);
    expect(h.setSortModalVisible).toHaveBeenCalledWith(false);
    expect(h.reload).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['new', 'new'],
    ['old', 'old'],
    ['with-photo', 'with-photo'],
    ['positive', 'positive'],
    ['negative', 'negative'],
  ] as const)('maps modal option %s to sort key %s and closes sort modal', (optionId, sortKey) => {
    const h = setup();
    act(() => {
      h.handler(optionId);
    });
    expect(h.setSelectedSortKey).toHaveBeenCalledWith(sortKey);
    expect(h.setSortModalVisible).toHaveBeenCalledWith(false);
    expect(h.reload).not.toHaveBeenCalled();
  });

  it('ignores unknown option id (no sort change, no reload)', () => {
    const h = setup();
    act(() => {
      h.handler('unknown-option');
    });
    expect(h.setSelectedSortKey).not.toHaveBeenCalled();
    expect(h.reload).not.toHaveBeenCalled();
  });
});
