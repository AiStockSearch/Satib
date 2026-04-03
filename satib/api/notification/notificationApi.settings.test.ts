import type { AxiosInstance } from 'axios';

import { createNotificationApi } from './notificationApi';

const mockGet = jest.fn();
const mockPatch = jest.fn();

jest.mock('@/api/http/axiosClient', () => ({
  createAuthenticatedAxiosClient: jest.fn(() => {
    const http: Partial<AxiosInstance> = {
      get: mockGet,
      patch: mockPatch,
    };
    return http as AxiosInstance;
  }),
}));

describe('notificationApi settings', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('getSettings calls GET /notification/settings', async () => {
    const dto = { emailEnabled: true, smsEnabled: false, pushEnabled: true };
    mockGet.mockResolvedValue({ status: 200, data: dto });
    const api = createNotificationApi({ baseUrl: 'https://example.com' });
    const out = await api.getSettings();
    expect(mockGet).toHaveBeenCalledWith('/notification/settings');
    expect(out).toEqual(dto);
  });

  it('patchSettings calls PATCH /notification/settings with body', async () => {
    const next = { emailEnabled: false, smsEnabled: true, pushEnabled: true };
    mockPatch.mockResolvedValue({ status: 200, data: next });
    const api = createNotificationApi({ baseUrl: 'https://example.com' });
    const out = await api.patchSettings({ emailEnabled: false });
    expect(mockPatch).toHaveBeenCalledWith('/notification/settings', { emailEnabled: false });
    expect(out).toEqual(next);
  });
});
