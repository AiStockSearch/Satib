/// <reference types="jest" />

import React, { act } from 'react';
import { render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AuthProvider, useAuth } from '@/navigation/auth/AuthContext';

import { NOTIFICATION_QUERY_ROOT } from '@/api/notification/notificationQueryKeys';

import {
  __resetPushNotificationStagingStorageForTests,
  getPushNotificationStagingStorage,
  PUSH_NOTIFICATION_STAGING_JSON_KEY,
} from './pushNotificationStaging';
import { NotificationSessionCleanup } from './NotificationSessionCleanup';

const authCtl = {
  signIn: () => {},
  signOut: () => {},
};

function AuthBridge() {
  const a = useAuth();
  authCtl.signIn = a.signIn;
  authCtl.signOut = a.signOut;
  return null;
}

describe('NotificationSessionCleanup', () => {
  beforeEach(() => {
    __resetPushNotificationStagingStorageForTests();
  });

  it('removeQueries notification prefix and clears staging on sign-out', async () => {
    const qc = new QueryClient();
    const removeQueries = jest.spyOn(qc, 'removeQueries');

    const storage = getPushNotificationStagingStorage();
    storage.setJson(PUSH_NOTIFICATION_STAGING_JSON_KEY, {
      schemaVersion: 1,
      items: [{ id: 'x', receivedAt: '2026-01-01T00:00:00.000Z', logicalType: 'notification' }],
      promptPending: true,
    });

    render(
      <QueryClientProvider client={qc}>
        <AuthProvider>
          <NotificationSessionCleanup />
          <AuthBridge />
        </AuthProvider>
      </QueryClientProvider>
    );

    await act(async () => {
      authCtl.signIn();
    });
    await act(async () => {
      authCtl.signOut();
    });

    expect(removeQueries).toHaveBeenCalledWith({ queryKey: NOTIFICATION_QUERY_ROOT });
    expect(storage.getJson(PUSH_NOTIFICATION_STAGING_JSON_KEY)).toBeNull();
  });
});
