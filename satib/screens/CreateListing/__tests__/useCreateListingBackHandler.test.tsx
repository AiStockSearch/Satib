/* eslint-disable lingui/no-unlocalized-strings */
import { renderHook } from '@testing-library/react-native';
import { BackHandler } from 'react-native';

import { useCreateListingBackHandler } from '../hooks/useCreateListingBackHandler';

describe('useCreateListingBackHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not re-subscribe BackHandler on rerender when inputs are stable', () => {
    const remove = jest.fn();
    const addSpy = jest.spyOn(BackHandler, 'addEventListener').mockReturnValue({ remove } as any);

    const onGoBack = jest.fn();
    const onWizardBack = jest.fn();

    const { rerender } = renderHook(
      ({ stepIndex }: { stepIndex: number }) =>
        useCreateListingBackHandler({ stepIndex, onGoBack, onWizardBack }),
      { initialProps: { stepIndex: 0 } },
    );

    expect(addSpy).toHaveBeenCalledTimes(1);
    rerender({ stepIndex: 0 });
    expect(addSpy).toHaveBeenCalledTimes(1);
  });
});

