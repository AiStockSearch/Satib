import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { getComplaintsCreatePath } from '@/api/complaints/complaintsEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';

export type ComplaintTypeDto = 'AD' | 'USER' | 'REVIEW';

export type CreateComplaintDto = {
  objectType: ComplaintTypeDto;
  objectId: string;
  reason: string;
};

export type ComplaintDto = {
  id: string;
  objectType: ComplaintTypeDto;
  objectId: string;
  status?: string;
  complainantId?: string | null;
  assignedToAdminId?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

type ComplaintsApiDeps = {
  baseUrl?: string | null;
};

export function createComplaintsApi(deps: ComplaintsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[complaintsApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function createComplaint(body: CreateComplaintDto): Promise<ComplaintDto> {
    if (shouldLog) {
      logger.info(
        'complaints.create.request',
        redactFields({ objectType: body.objectType, objectId: body.objectId, reasonLen: body.reason.length })
      );
    }
    const resp = await http.post<ComplaintDto>(getComplaintsCreatePath(), body);
    if (shouldLog) {
      logger.info('complaints.create.response', redactFields({ status: resp.status, id: resp.data?.id }));
    }
    return resp.data;
  }

  return { createComplaint };
}

export const complaintsApi = createComplaintsApi();
