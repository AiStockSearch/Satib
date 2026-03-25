import { createPublicAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

export type HealthOk = {
  ok: true;
  status: number;
};

export function createHealthApi(deps: { baseUrl?: string | null } = {}) {
  const http = createPublicAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[healthApi]' });

  async function getHealth(): Promise<HealthOk> {
    logger.info('health.get.request', redactFields({ endpoint: '/health' }));
    const resp = await http.get('/health');
    logger.info('health.get.response', redactFields({ endpoint: '/health', status: resp.status }));
    return { ok: true, status: resp.status };
  }

  return { getHealth };
}

export const healthApi = createHealthApi();

