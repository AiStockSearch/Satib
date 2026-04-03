import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { getComplaintsCreatePath } from '@/api/complaints/complaintsEndpoints';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

export type ComplaintTypeDto = 'AD' | 'USER' | 'REVIEW';

export type CreateComplaintDto = {
  type: ComplaintTypeDto;
  objectId: string;
  reason?: string;
  text?: string;
};

export type ComplaintDto = {
  id: string;
  type: ComplaintTypeDto;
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
      logger.info('complaints.create.request', redactFields({ type: body.type, objectId: body.objectId, reasonLen: body.reason?.length, textLen: body.text?.length }));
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
