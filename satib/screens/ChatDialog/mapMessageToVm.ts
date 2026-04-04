import type { MessageDto } from '@/api/chats';

import type { ChatDialogMessageModel } from './ChatDialog.types';

function formatTimeHHmm(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

/**
 * Maps API DTO to dialog row VM. When `myUserId` is missing (me not loaded), `isMine` is false (ADR).
 */
export function mapMessageDtoToDialogVm(
  dto: MessageDto,
  myUserId: string | null | undefined
): ChatDialogMessageModel {
  const isMine =
    myUserId != null && myUserId.length > 0 && dto.senderId != null && dto.senderId === myUserId;
  return {
    id: dto.id,
    text: dto.content ?? '',
    timeText: formatTimeHHmm(dto.createdAt),
    isMine,
  };
}
