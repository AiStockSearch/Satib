/// <reference types="jest" />

import React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { notificationSettingsQueryKey } from './useNotificationSettingsQuery';
import { usePatchNotificationSettingsMutation } from './usePatchNotificationSettingsMutation';

const mockPatchSettings = jest.fn();

jest.mock('./notificationApi', () => ({
  notificationApi: {
    patchSettings: (...args: unknown[]) => mockPatchSettings(...args),
  },
}));

function createWrapper(qc: QueryClient) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('usePatchNotificationSettingsMutation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('updates settings cache on success', async () => {
    const qc = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
    const next = { emailEnabled: false, smsEnabled: true, pushEnabled: true };
    mockPatchSettings.mockResolvedValue(next);

    const { result } = renderHook(() => usePatchNotificationSettingsMutation(), {
      wrapper: createWrapper(qc),
    });

    await act(async () => {
      await result.current.mutateAsync({ emailEnabled: false });
    });
    await act(async () => {
      await Promise.resolve();
    });

    expect(mockPatchSettings).toHaveBeenCalledWith({ emailEnabled: false });
    expect(qc.getQueryData(notificationSettingsQueryKey())).toEqual(next);
  });
});
