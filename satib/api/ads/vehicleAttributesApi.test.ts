import type { AxiosInstance } from 'axios';

import { createVehicleAttributesApi } from './vehicleAttributesApi';

jest.mock('@/api/http/axiosClient', () => {
  const mockGet = jest.fn();
  return {
    createAuthenticatedAxiosClient: jest.fn(() => {
      const http: Partial<AxiosInstance> = {
        get: mockGet as unknown as AxiosInstance['get'],
      };
      return http as AxiosInstance;
    }),
    __mockHttpGet: mockGet,
  };
});

const getMockHttpGet = () =>
  (jest.requireMock('@/api/http/axiosClient') as { __mockHttpGet: jest.Mock }).__mockHttpGet;

describe('createVehicleAttributesApi', () => {
  beforeEach(() => {
    const g = getMockHttpGet();
    g.mockReset();
    g.mockResolvedValue({
      status: 200,
      data: { items: [] },
    });
  });

  it('getMakes passes kind and year as query params', async () => {
    const api = createVehicleAttributesApi();
    await api.getMakes({ kind: 'AUTO', year: 2020 });
    const mockHttpGet = getMockHttpGet();
    expect(mockHttpGet).toHaveBeenCalledTimes(1);
    const [path, config] = mockHttpGet.mock.calls[0] as [string, { params: Record<string, unknown> }];
    expect(path).toBe('/ads/attributes/vehicle-makes');
    expect(config.params).toEqual({ kind: 'AUTO', year: 2020 });
  });

  it('getModels passes makeName and optional year', async () => {
    const api = createVehicleAttributesApi();
    await api.getModels({ kind: 'AUTO', makeName: 'BMW', year: 2019 });
    const mockHttpGet = getMockHttpGet();
    expect(mockHttpGet).toHaveBeenCalledTimes(1);
    const [, config] = mockHttpGet.mock.calls[0] as [string, { params: Record<string, unknown> }];
    expect(config.params).toEqual({ kind: 'AUTO', makeName: 'BMW', year: 2019 });
  });

  it('getYears passes kind', async () => {
    const api = createVehicleAttributesApi();
    await api.getYears({ kind: 'MOTORCYCLE' });
    const mockHttpGet = getMockHttpGet();
    const [path, config] = mockHttpGet.mock.calls[0] as [string, { params: Record<string, unknown> }];
    expect(path).toBe('/ads/attributes/vehicle-years');
    expect(config.params).toEqual({ kind: 'MOTORCYCLE' });
  });
});
