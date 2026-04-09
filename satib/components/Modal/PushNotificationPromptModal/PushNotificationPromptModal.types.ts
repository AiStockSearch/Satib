export type PagerDotSlot = 0 | 1 | 2;

export type PushNotificationPromptModalProps = {
  visible: boolean;
  /** Заголовок (из feed или payload; без дублирования «N из M»). */
  title: string;
  /** Текст без строки прогресса — счётчик в пейджере. */
  body: string;
  a11yCopy: {
    prevNotificationLabel: string;
    nextNotificationLabel: string;
  };
  /** Очередь: 1-based текущий и всего (по текущему снимку staging). */
  queueCurrent: number;
  queueTotal: number;
  /**
   * Ровно три точки: активный слот и какие сегменты полностью «просмотрены» в пейджере.
   * Если `queueTotal <= 1` — не передаётся.
   */
  pagerDots?: {
    activeSlot: PagerDotSlot;
    slotFullySeen: [boolean, boolean, boolean];
  };
  /** Зелёная акцентная подсветка текста: id текущего элемента уже открывали в модалке. */
  bodyPreviewSeen: boolean;
  onQueuePrev: () => void;
  onQueueNext: () => void;
  primaryLabel: string;
  onPrimaryPress: () => void;
  secondaryLabel: string;
  onSecondaryPress: () => void;
  primaryLoading?: boolean;
  testIDPrefix: string;
};

