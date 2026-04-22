import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger, redactFields } from '@/core/logger';
import {
  getVehicleMakesPath,
  getVehicleModelsPath,
  getVehicleYearsPath,
} from '@/api/ads/adsEndpoints';

import type { VehicleKind, VehicleOptionsResponseDto, VehicleYearsResponseDto } from './vehicleAttributes.types';

type VehicleAttributesApiDeps = {
  baseUrl?: string | null;
};

export function createVehicleAttributesApi(deps: VehicleAttributesApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[vehicleAttributesApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function getYears(params: { kind: VehicleKind }): Promise<VehicleYearsResponseDto> {
    if (shouldLog) logger.info('vehicle.years.request', redactFields({ kind: params.kind }));
    const resp = await http.get<VehicleYearsResponseDto>(getVehicleYearsPath(), { params: { kind: params.kind } });
    if (shouldLog) logger.info('vehicle.years.response', { status: resp.status, count: resp.data?.items?.length });
    return resp.data;
  }

  async function getMakes(params: { kind: VehicleKind; year?: number }): Promise<VehicleOptionsResponseDto> {
    const query: { kind: VehicleKind; year?: number } = { kind: params.kind };
    if (params.year != null && Number.isFinite(params.year)) query.year = params.year;
    if (shouldLog) logger.info('vehicle.makes.request', redactFields({ kind: params.kind, year: params.year }));
    const resp = await http.get<VehicleOptionsResponseDto>(getVehicleMakesPath(), { params: query });
    if (shouldLog) logger.info('vehicle.makes.response', { status: resp.status, count: resp.data?.items?.length });
    return resp.data;
  }

  async function getModels(params: {
    kind: VehicleKind;
    makeName: string;
    year?: number;
  }): Promise<VehicleOptionsResponseDto> {
    const query: { kind: VehicleKind; makeName: string; year?: number } = {
      kind: params.kind,
      makeName: params.makeName.trim(),
    };
    if (params.year != null && Number.isFinite(params.year)) query.year = params.year;
    if (shouldLog) logger.info('vehicle.models.request', redactFields({ kind: params.kind, makeName: query.makeName }));
    const resp = await http.get<VehicleOptionsResponseDto>(getVehicleModelsPath(), { params: query });
    if (shouldLog) logger.info('vehicle.models.response', { status: resp.status, count: resp.data?.items?.length });
    return resp.data;
  }

  return { getYears, getMakes, getModels };
}

export const vehicleAttributesApi = createVehicleAttributesApi();
