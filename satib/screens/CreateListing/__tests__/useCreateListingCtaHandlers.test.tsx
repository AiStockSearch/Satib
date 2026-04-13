/* eslint-disable lingui/no-unlocalized-strings */
import { renderHook } from '@testing-library/react-native';

import { useCreateListingCtaHandlers } from '../hooks/useCreateListingCtaHandlers';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

describe('useCreateListingCtaHandlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('on primary CTA (step>=6) jumps to blocked step and shows toast', () => {
    const dispatch = jest.fn();
    const requestPublish = jest.fn();

    const toasts = {
      geolocationFailed: 'geo',
      hydrationMissingListItem: 'hydrate',
      needCategory: 'need_cat',
      needFullCategoryPath: 'need_depth',
      fillTitleAndCategory: 't0',
      pickAddressOnMap: 't1',
      waitCharacteristicsLoading: 't2l',
      characteristicsLoadError: 't2e',
      fillRequiredCharacteristics: 't2i',
      addMinPhotos: 't3',
      enterMinDescriptionLen: 't4',
      fillPrice: 't5',
      fillContactDetails: 't6',
    };

    const { result } = renderHook(() =>
      useCreateListingCtaHandlers({
        stepIndex: 6,
        dispatch,
        requestPublish,
        nextDecision: { allowed: true },
        previewDecision: { allowed: false, blockedStep: 4, reason: 'step4_invalid' },
        toasts,
      }),
    );

    result.current.onPressPrimaryCta();

    expect(dispatch).toHaveBeenCalledWith({ type: 'WIZARD_GO_STEP', index: 4 });
    expect(jest.mocked(showBriefHintToast)).toHaveBeenCalledWith('t4');
    expect(requestPublish).not.toHaveBeenCalled();
  });

  it('on primary CTA (step>=6) when preview allowed calls requestPublish', () => {
    const dispatch = jest.fn();
    const requestPublish = jest.fn();

    const toasts = {
      geolocationFailed: 'geo',
      hydrationMissingListItem: 'hydrate',
      needCategory: 'need_cat',
      needFullCategoryPath: 'need_depth',
      fillTitleAndCategory: 't0',
      pickAddressOnMap: 't1',
      waitCharacteristicsLoading: 't2l',
      characteristicsLoadError: 't2e',
      fillRequiredCharacteristics: 't2i',
      addMinPhotos: 't3',
      enterMinDescriptionLen: 't4',
      fillPrice: 't5',
      fillContactDetails: 't6',
    };

    const { result } = renderHook(() =>
      useCreateListingCtaHandlers({
        stepIndex: 7,
        dispatch,
        requestPublish,
        nextDecision: { allowed: true },
        previewDecision: { allowed: true },
        toasts,
      }),
    );

    result.current.onPressPrimaryCta();

    expect(requestPublish).toHaveBeenCalledTimes(1);
    expect(dispatch).not.toHaveBeenCalled();
  });
});

