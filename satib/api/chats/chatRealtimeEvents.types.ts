/** События шины `chatRealtimeBus` (не путать с сырыми именами Socket.IO). */

export type ChatRealtimeTypingPayload = {
  chatId: string;
  typing: boolean;
  userId?: string | null;
};

export type ChatRealtimeMessageReceivedPayload = {
  chatId: string;
  messageId: string;
};

export type ChatRealtimeEventMap = {
  'chat:typing': ChatRealtimeTypingPayload;
  'chat:message:received': ChatRealtimeMessageReceivedPayload;
};
