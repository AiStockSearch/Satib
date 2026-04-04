export function getChatsPath(): string {
  return '/chats';
}

export function getCreateChatPath(): string {
  return '/chats';
}

export function getChatMessagesPath(chatId: string): string {
  return `/chats/${encodeURIComponent(chatId)}/messages`;
}

export function getSendChatMessagePath(chatId: string): string {
  return `/chats/${encodeURIComponent(chatId)}/messages`;
}

export function getChatMessageReadPath(messageId: string): string {
  return `/messages/${encodeURIComponent(messageId)}/read`;
}

export function getChatMessageDeletePath(messageId: string): string {
  return `/messages/${encodeURIComponent(messageId)}`;
}

export function getChatMessageEditPath(messageId: string): string {
  return `/messages/${encodeURIComponent(messageId)}`;
}

export function getChatStatePath(chatId: string): string {
  return `/chats/${encodeURIComponent(chatId)}/state`;
}

export function getChatsBulkStatePath(): string {
  return '/chats/bulk/state';
}

export function getChatBlockPath(chatId: string): string {
  return `/chats/${encodeURIComponent(chatId)}/block`;
}

