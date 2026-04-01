import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

import type {
  UpdateUserPayload,
  UserMeBalanceQueryParams,
  UserMeBalanceResponseDto,
  UserMeFullResponseDto,
  UpsertUserRequisitesDto,
  UserRequisitesResponseDto,
} from './users.types';

type UsersApiDeps = {
  baseUrl?: string | null;
};

export function createUsersApi(deps: UsersApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[usersApi]' });

  async function getMe(): Promise<UserMeFullResponseDto> {
    logger.info('users.me.request', redactFields({ endpoint: '/users/me' }));
    const resp = await http.get<UserMeFullResponseDto>('/users/me');
    logger.info(
      'users.me.response',
      redactFields({ endpoint: '/users/me', status: resp.status, hasId: Boolean(resp.data?.id) })
    );
    return resp.data;
  }

  async function updateMe(payload: UpdateUserPayload): Promise<void> {
    logger.info('users.me.update.request', redactFields({ endpoint: '/users/me', keys: Object.keys(payload) }));
    await http.put('/users/me', payload);
    logger.info('users.me.update.response', redactFields({ endpoint: '/users/me' }));
  }

  async function getMyBalance(params: UserMeBalanceQueryParams = {}): Promise<UserMeBalanceResponseDto> {
    const q = {
      select: params.select ?? 'all',
      cursor: params.cursor,
      limit: params.limit,
      direction: params.direction,
      types: params.types,
      order: params.order,
    };
    logger.info('users.balance.request', redactFields({ endpoint: '/users/me/balance', select: q.select }));
    const resp = await http.get<UserMeBalanceResponseDto>('/users/me/balance', { params: q });
    logger.info(
      'users.balance.response',
      redactFields({ endpoint: '/users/me/balance', status: resp.status })
    );
    return resp.data;
  }

  async function getRequisites(): Promise<UserRequisitesResponseDto> {
    logger.info('users.requisites.request', redactFields({ endpoint: '/users/requisites' }));
    const resp = await http.get<UserRequisitesResponseDto>('/users/requisites');
    logger.info(
      'users.requisites.response',
      redactFields({ endpoint: '/users/requisites', status: resp.status })
    );
    return resp.data;
  }

  async function upsertRequisites(body: UpsertUserRequisitesDto): Promise<UserRequisitesResponseDto> {
    logger.info(
      'users.requisites.upsert.request',
      redactFields({ endpoint: '/users/requisites', keys: Object.keys(body) })
    );
    const resp = await http.post<UserRequisitesResponseDto>('/users/requisites', body);
    logger.info(
      'users.requisites.upsert.response',
      redactFields({ endpoint: '/users/requisites', status: resp.status })
    );
    return resp.data;
  }

  async function deleteUser(id: string): Promise<void> {
    logger.info('users.delete.request', redactFields({ endpoint: '/users/:id', hasId: Boolean(id) }));
    await http.delete(`/users/${encodeURIComponent(id)}`);
    logger.info('users.delete.response', redactFields({ endpoint: '/users/:id' }));
  }

  /** GET /users/:id — публичный профиль (тот же DTO, что /me; нужен Bearer по спеке). */
  async function getUserById(id: string): Promise<UserMeFullResponseDto> {
    logger.info('users.byId.request', redactFields({ userId: id }));
    const resp = await http.get<UserMeFullResponseDto>(`/users/${encodeURIComponent(id)}`);
    logger.info('users.byId.response', redactFields({ userId: id, status: resp.status, hasId: Boolean(resp.data?.id) }));
    return resp.data;
  }

  return {
    getMe,
    getUserById,
    updateMe,
    getMyBalance,
    getRequisites,
    upsertRequisites,
    deleteUser,
  };
}

export const usersApi = createUsersApi();
