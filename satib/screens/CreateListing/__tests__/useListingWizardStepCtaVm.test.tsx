import React from 'react';
import { renderHook } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { useListingWizardStepCtaVm } from '../hooks/useListingWizardStepCtaVm';

function wrapper({ children }: { children: React.ReactNode }) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

describe('useListingWizardStepCtaVm', () => {
  const valid = true;

  it('uses default publish label on last steps when patchPublishCta is none', () => {
    const { result } = renderHook(
      () =>
        useListingWizardStepCtaVm(6, valid, valid, valid, valid, valid, true, 'none'),
      { wrapper },
    );
    expect(result.current.primaryLabel).toBe('Опубликовать');
  });

  it('uses republish label when patchPublishCta is republish', () => {
    const { result } = renderHook(
      () =>
        useListingWizardStepCtaVm(6, valid, valid, valid, valid, valid, true, 'republish'),
      { wrapper },
    );
    expect(result.current.primaryLabel).toBe('Опубликовать повторно');
  });

  it('uses edit label when patchPublishCta is edit', () => {
    const { result } = renderHook(
      () =>
        useListingWizardStepCtaVm(6, valid, valid, valid, valid, valid, true, 'edit'),
      { wrapper },
    );
    expect(result.current.primaryLabel).toBe('Сохранить изменения');
  });
});
