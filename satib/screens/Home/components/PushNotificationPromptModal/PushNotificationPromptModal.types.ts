export type PushNotificationPromptModalProps = {
  visible: boolean;
  /** Заголовок (из feed или payload; без дублирования «N из M»). */
  title: string;
  /** Текст без строки прогресса — счётчик в пейджере. */
  body: string;
  /** Очередь: 1-based текущий и всего (по текущему снимку staging). */
  queueCurrent: number;
  queueTotal: number;
  onQueuePrev: () => void;
  onQueueNext: () => void;
  primaryLabel: string;
  onPrimaryPress: () => void;
  secondaryLabel: string;
  onSecondaryPress: () => void;
  primaryLoading?: boolean;
  testIDPrefix: string;
};
