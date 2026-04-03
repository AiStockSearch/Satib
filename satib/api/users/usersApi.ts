import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import {
  getUserByIdPath,
  getUserMeBalancePath,
  getUserMePath,
  getUserRequisitesPath,
} from '@/api/users/usersEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';
import axios from 'axios';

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
    logger.info('users.me.request', redactFields({ endpoint: getUserMePath() }));
    const resp = await http.get<UserMeFullResponseDto>(getUserMePath());
    logger.info(
      'users.me.response',
      redactFields({ endpoint: getUserMePath(), status: resp.status, hasId: Boolean(resp.data?.id) })
    );
    return resp.data;
  }

  async function updateMe(payload: UpdateUserPayload): Promise<void> {
    logger.info('users.me.update.request', redactFields({ endpoint: getUserMePath(), keys: Object.keys(payload) }));
    await http.put(getUserMePath(), payload);
    logger.info('users.me.update.response', redactFields({ endpoint: getUserMePath() }));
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
    logger.info('users.balance.request', redactFields({ endpoint: getUserMeBalancePath(), select: q.select }));
    const resp = await http.get<UserMeBalanceResponseDto>(getUserMeBalancePath(), { params: q });
    logger.info(
      'users.balance.response',
      redactFields({ endpoint: getUserMeBalancePath(), status: resp.status })
    );
    return resp.data;
  }

  /** GET /users/requisites — при отсутствии строки бэкенд отдаёт 404 + message "Requisites not found" (как в live API). */
  async function getRequisites(): Promise<UserRequisitesResponseDto | null> {
    logger.info('users.requisites.request', redactFields({ endpoint: getUserRequisitesPath() }));
    try {
      const resp = await http.get<UserRequisitesResponseDto>(getUserRequisitesPath());
      logger.info(
        'users.requisites.response',
        redactFields({ endpoint: getUserRequisitesPath(), status: resp.status })
      );
      return resp.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        logger.info(
          'users.requisites.empty',
          redactFields({ endpoint: getUserRequisitesPath(), status: 404 })
        );
        return null;
      }
      throw err;
    }
  }

  async function upsertRequisites(body: UpsertUserRequisitesDto): Promise<UserRequisitesResponseDto> {
    logger.info(
      'users.requisites.upsert.request',
      redactFields({ endpoint: getUserRequisitesPath(), keys: Object.keys(body) })
    );
    const resp = await http.post<UserRequisitesResponseDto>(getUserRequisitesPath(), body);
    logger.info(
      'users.requisites.upsert.response',
      redactFields({ endpoint: getUserRequisitesPath(), status: resp.status })
    );
    return resp.data;
  }

  async function deleteUser(id: string): Promise<void> {
    logger.info('users.delete.request', redactFields({ endpoint: getUserByIdPath(id), hasId: Boolean(id) }));
    await http.delete(getUserByIdPath(id));
    logger.info('users.delete.response', redactFields({ endpoint: getUserByIdPath(id) }));
  }

  /** GET /users/:id — публичный профиль (тот же DTO, что /me; нужен Bearer по спеке). */
  async function getUserById(id: string): Promise<UserMeFullResponseDto> {
    logger.info('users.byId.request', redactFields({ userId: id }));
    const resp = await http.get<UserMeFullResponseDto>(getUserByIdPath(id));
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
