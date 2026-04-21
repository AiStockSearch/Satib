import type { ChatListItemDto } from '@/api/chats';

import type { ChatItemModel } from '../Chats.types';

export type ChatListVmLabels = {
  fallbackChat: string;
  fallbackAdTitle: string;
};

export function formatTimeHHmm(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

/**
 * Презентационный маппер DTO → VM для списка чатов.
 *
 * Важно:
 * - `labels` уже локализованы и приходят из слоя composition (connected/copy hook).
 * - Функция не делает сетевых вызовов и детерминирована относительно входных данных.
 */
export function mapChatToVm(dto: ChatListItemDto, rowTitle: string, labels: ChatListVmLabels): ChatItemModel {
  const peerName = String(dto.peer?.name ?? '').trim();
  const peerSurname = String(dto.peer?.surname ?? '').trim();
  const peerDisplay = [peerName, peerSurname].filter(Boolean).join(' ').trim();
  const resolvedTitle = peerDisplay || rowTitle.trim();
  const letterSource = resolvedTitle || '?';
  const adTitle = dto.ad?.title ?? labels.fallbackAdTitle;
  const priceText =
    dto.ad?.price?.value != null && dto.ad?.price?.currency ? `${dto.ad.price.value} ${dto.ad.price.currency}` : '';
  const productText = priceText ? `${adTitle} · ${priceText}` : adTitle;
  const adPrice = dto.ad?.price?.value != null && dto.ad?.price?.currency ? `${dto.ad.price.value} ${dto.ad.price.currency}` : '';
  const adHeadline = (dto.ad?.title ?? '').trim();
  const dialogHeaderTitle = adHeadline || rowTitle.trim() || letterSource;
  const listingRaw = dto.ad?.id != null ? String(dto.ad.id).trim() : '';
  const listingId = listingRaw.length > 0 ? listingRaw : undefined;
  const thumbRaw =
    dto.ad?.photoUrl != null
      ? String(dto.ad.photoUrl).trim()
      : dto.ad?.imageUrl != null
        ? String(dto.ad.imageUrl).trim()
        : '';
  const productThumbUri = thumbRaw.length > 0 ? thumbRaw : undefined;

  return {
    id: dto.chatId,
    avatarLetter: letterSource.slice(0, 1).toUpperCase(),
    avatarVariant: 'default',
    title: resolvedTitle || labels.fallbackChat,
    dialogHeaderTitle,
    listingId,
    productThumbUri,
    adPrice,
    productText,
    previewText: dto.lastMessagePreview ?? '',
    timeText: formatTimeHHmm(dto.lastMessageAt ?? dto.lastActivityAt),
    unreadCount: dto.unreadCount ?? (dto.isUnread ? 1 : 0),
    isPinned: Boolean(dto.pinnedAt),
    isRead: !dto.isUnread,
    hasProductThumb: Boolean(dto.ad?.id),
    blockedByMe: dto.blockedByMe ?? dto.isPeerBlockedByMe,
  };
}

