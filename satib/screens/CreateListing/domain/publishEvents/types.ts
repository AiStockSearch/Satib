export type PublishLogEntry = {
  id: string;
  ts: number;
  kind: 'info' | 'error' | 'success';
  messageKey: string;
  messageParams?: Record<string, string | number>;
};
