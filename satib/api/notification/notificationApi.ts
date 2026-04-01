import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

import type {
  MutationResultDto,
  NotificationFeedQuery,
  NotificationFeedResponseDto,
  RegisterPushTokenDto,
  RegisterPushTokenResultDto,
  UnreadCountDto,
} from './notification.types';

type NotificationApiDeps = {
  baseUrl?: string | null;
};

const DEFAULT_LIMIT = 20;

export function createNotificationApi(deps: NotificationApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[notificationApi]' });

  async function getFeed(query: NotificationFeedQuery = {}): Promise<NotificationFeedResponseDto> {
    const params = {
      onlyUnread: query.onlyUnread ?? false,
      limit: query.limit ?? DEFAULT_LIMIT,
      cursor: query.cursor,
    };

    logger.info('notification.feed.request', redactFields({ endpoint: '/notification/feed', params: { ...params, cursor: params.cursor ? '<cursor>' : null } }));
    const resp = await http.get<NotificationFeedResponseDto>('/notification/feed', { params });
    logger.info('notification.feed.response', redactFields({ endpoint: '/notification/feed', status: resp.status, itemsCount: Array.isArray(resp.data?.items) ? resp.data.items.length : null, hasNextCursor: Boolean(resp.data?.nextCursor) }));
    return resp.data;
  }

  async function getUnreadCount(): Promise<UnreadCountDto> {
    logger.info('notification.unread_count.request', redactFields({ endpoint: '/notification/unread-count' }));
    const resp = await http.get<UnreadCountDto>('/notification/unread-count');
    logger.info('notification.unread_count.response', redactFields({ endpoint: '/notification/unread-count', status: resp.status, count: (resp.data as any)?.count }));
    return resp.data;
  }

  async function markRead(id: string): Promise<MutationResultDto> {
    logger.info('notification.read.request', redactFields({ endpoint: '/notification/{id}/read' }));
    const resp = await http.post<MutationResultDto>(`/notification/${encodeURIComponent(id)}/read`);
    logger.info('notification.read.response', redactFields({ endpoint: '/notification/{id}/read', status: resp.status, success: resp.data?.success, unreadCount: resp.data?.unreadCount }));
    return resp.data;
  }

  async function dismiss(id: string): Promise<MutationResultDto> {
    logger.info('notification.dismiss.request', redactFields({ endpoint: '/notification/{id}/dismiss' }));
    const resp = await http.post<MutationResultDto>(`/notification/${encodeURIComponent(id)}/dismiss`);
    logger.info('notification.dismiss.response', redactFields({ endpoint: '/notification/{id}/dismiss', status: resp.status, success: resp.data?.success, unreadCount: resp.data?.unreadCount }));
    return resp.data;
  }

  async function readAll(): Promise<MutationResultDto> {
    logger.info('notification.read_all.request', redactFields({ endpoint: '/notification/read-all' }));
    const resp = await http.post<MutationResultDto>('/notification/read-all');
    logger.info('notification.read_all.response', redactFields({ endpoint: '/notification/read-all', status: resp.status, success: resp.data?.success, unreadCount: resp.data?.unreadCount }));
    return resp.data;
  }

  async function registerPushToken(input: RegisterPushTokenDto): Promise<RegisterPushTokenResultDto> {
    logger.info(
      'notification.push_token.register.request',
      redactFields({ endpoint: '/notification/push-token', platform: input.platform }),
    );

    const resp = await http.post<RegisterPushTokenResultDto>('/notification/push-token', input);
    logger.info(
      'notification.push_token.register.response',
      redactFields({ endpoint: '/notification/push-token', status: resp.status, success: resp.data?.success }),
    );
    return resp.data;
  }

  return {
    getFeed,
    getUnreadCount,
    markRead,
    dismiss,
    readAll,
    registerPushToken,
  };
}

export const notificationApi = createNotificationApi();

