import type { UserMeFullResponseDto } from '@/api/users/users.types';
import { buildProfileDisplayName } from '@/api/users/profileDisplay';
import type { UseQueryResult } from '@tanstack/react-query';

/** UUID v1–v5 shape (loose) — enough to avoid treating short legacy ids as UUID. */
const LIKELY_UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isLikelyUuid(id: string): boolean {
  return LIKELY_UUID_RE.test(id.trim());
}

/** Короткая подпись вместо полного UUID в списке и при ожидании профиля. */
export function truncateCompanionIdForDisplay(companionId: string): string {
  const t = companionId.trim();
  if (t.length <= 12) return t;
  return `${t.slice(0, 8)}…`;
}

export type ChatListTitleLabels = {
  fallbackUser: string;
  fallbackChat: string;
};

/**
 * Заголовок строки чата: имя из профиля → иначе усечённый id (UUID) → метка «Пользователь» при ошибке загрузки UUID.
 */
export function resolveChatListRowTitle(
  companionId: string,
  query: Pick<UseQueryResult<UserMeFullResponseDto>, 'data' | 'isError'>,
  labels: ChatListTitleLabels
): string {
  const id = companionId.trim();
  if (!id) return labels.fallbackChat;

  const profileDisplay = query.data ? buildProfileDisplayName(query.data).trim() : '';
  const raw = query.data as Record<string, unknown> | undefined;
  const altDisplay =
    typeof raw?.fullName === 'string'
      ? raw.fullName.trim()
      : typeof raw?.displayName === 'string'
        ? raw.displayName.trim()
        : typeof raw?.username === 'string'
          ? raw.username.trim()
          : '';
  const display = profileDisplay || altDisplay;
  if (display) return display;

  const uuid = isLikelyUuid(id);
  if (query.isError && uuid) return labels.fallbackUser;
  if (uuid) return truncateCompanionIdForDisplay(id);

  return truncateCompanionIdForDisplay(id) || labels.fallbackUser;
}
