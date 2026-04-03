import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import {
  getNotificationDismissLogPath,
  getNotificationDismissPath,
  getNotificationFeedPath,
  getNotificationPushTokenPath,
  getNotificationReadAllPath,
  getNotificationReadLogPath,
  getNotificationReadPath,
  getNotificationSettingsPath,
  getNotificationUnreadCountPath,
} from '@/api/notification/notificationEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';

import {
  isEmptySettingsResponseBody,
  normalizeNotificationChannelSettingsDto,
} from './notificationChannelSettingsNormalize';
import type {
  MutationResultDto,
  NotificationChannelSettingsDto,
  NotificationChannelSettingsPatchDto,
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

    logger.info('notification.feed.request', redactFields({ endpoint: getNotificationFeedPath(), params: { ...params, cursor: params.cursor ? '<cursor>' : null } }));
    const resp = await http.get<NotificationFeedResponseDto>(getNotificationFeedPath(), { params });
    logger.info('notification.feed.response', redactFields({ endpoint: getNotificationFeedPath(), status: resp.status, itemsCount: Array.isArray(resp.data?.items) ? resp.data.items.length : null, hasNextCursor: Boolean(resp.data?.nextCursor) }));
    return resp.data;
  }

  async function getUnreadCount(): Promise<UnreadCountDto> {
    logger.info('notification.unread_count.request', redactFields({ endpoint: getNotificationUnreadCountPath() }));
    const resp = await http.get<UnreadCountDto>(getNotificationUnreadCountPath());
    logger.info('notification.unread_count.response', redactFields({ endpoint: getNotificationUnreadCountPath(), status: resp.status, count: (resp.data as any)?.count }));
    return resp.data;
  }

  async function markRead(id: string): Promise<MutationResultDto> {
    logger.info('notification.read.request', redactFields({ endpoint: getNotificationReadLogPath() }));
    const resp = await http.post<MutationResultDto>(getNotificationReadPath(id));
    logger.info(
      'notification.read.response',
      redactFields({
        endpoint: getNotificationReadLogPath(),
        status: resp.status,
        success: resp.data?.success,
        unreadCount: resp.data?.unreadCount,
      })
    );
    return resp.data;
  }

  async function dismiss(id: string): Promise<MutationResultDto> {
    logger.info('notification.dismiss.request', redactFields({ endpoint: getNotificationDismissLogPath() }));
    const resp = await http.post<MutationResultDto>(getNotificationDismissPath(id));
    logger.info(
      'notification.dismiss.response',
      redactFields({
        endpoint: getNotificationDismissLogPath(),
        status: resp.status,
        success: resp.data?.success,
        unreadCount: resp.data?.unreadCount,
      })
    );
    return resp.data;
  }

  async function readAll(): Promise<MutationResultDto> {
    logger.info('notification.read_all.request', redactFields({ endpoint: getNotificationReadAllPath() }));
    const resp = await http.post<MutationResultDto>(getNotificationReadAllPath());
    logger.info('notification.read_all.response', redactFields({ endpoint: getNotificationReadAllPath(), status: resp.status, success: resp.data?.success, unreadCount: resp.data?.unreadCount }));
    return resp.data;
  }

  async function getSettings(): Promise<NotificationChannelSettingsDto> {
    const path = getNotificationSettingsPath();
    logger.info('notification.settings.get.request', redactFields({ endpoint: path }));
    const resp = await http.get<unknown>(path);
    const normalized = normalizeNotificationChannelSettingsDto(resp.data);
    logger.info(
      'notification.settings.get.response',
      redactFields({
        endpoint: path,
        status: resp.status,
        keys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as object) : [],
      }),
    );
    return normalized;
  }

  async function patchSettings(patch: NotificationChannelSettingsPatchDto): Promise<NotificationChannelSettingsDto> {
    const path = getNotificationSettingsPath();
    logger.info(
      'notification.settings.patch.request',
      redactFields({ endpoint: path, patchKeys: Object.keys(patch) }),
    );
    const resp = await http.patch<unknown>(path, patch);
    logger.info(
      'notification.settings.patch.response',
      redactFields({
        endpoint: path,
        status: resp.status,
        keys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as object) : [],
      }),
    );
    if (isEmptySettingsResponseBody(resp.data)) {
      return getSettings();
    }
    return normalizeNotificationChannelSettingsDto(resp.data);
  }

  async function registerPushToken(input: RegisterPushTokenDto): Promise<RegisterPushTokenResultDto> {
    logger.info(
      'notification.push_token.register.request',
      redactFields({ endpoint: getNotificationPushTokenPath(), platform: input.platform }),
    );

    const resp = await http.post<RegisterPushTokenResultDto>(getNotificationPushTokenPath(), input);
    logger.info(
      'notification.push_token.register.response',
      redactFields({ endpoint: getNotificationPushTokenPath(), status: resp.status, success: resp.data?.success }),
    );
    return resp.data;
  }

  return {
    getFeed,
    getUnreadCount,
    getSettings,
    patchSettings,
    markRead,
    dismiss,
    readAll,
    registerPushToken,
  };
}

export const notificationApi = createNotificationApi();

