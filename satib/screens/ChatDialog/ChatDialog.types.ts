export type ChatDialogMessageModel = {
  id: string;
  text: string;
  timeText: string;
  isMine: boolean;
};

export type ChatDialogCopy = {
  menuA11yLabel: string;
  loadMore: string;
  loadMoreLoading: string;
  dayChipToday: string;
  messagePlaceholder: string;
};

export type ChatDialogViewProps = {
  screenBg: string;
  title: string;
  copy: ChatDialogCopy;
  messages: ChatDialogMessageModel[];
  /** Id последнего сообщения (хвост списка asc). Смена → scrollToEnd; при «Загрузить ещё» хвост не меняется. */
  tailMessageId?: string;
  messagesSearchQuery?: string;
  canLoadMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  draftMessage: string;
  /** Вкл. после контракта upload вложений (CH-M13). */
  attachmentActionsEnabled?: boolean;
  /** Переход к объявлению по нажатию на заголовок (если известен listingId в connected). */
  onPressTitle?: () => void;
  titlePressAccessibilityLabel?: string;
  titlePressTestID?: string;
  onPressBack: () => void;
  onPressMenu: () => void;
  onChangeDraftMessage: (text: string) => void;
  onPressSend: () => void;
  onPressAttachImage?: () => void;
  onPressAttachFile?: () => void;
};

