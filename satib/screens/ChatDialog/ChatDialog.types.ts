export type ChatDialogMessageModel = {
  id: string;
  text: string;
  timeText: string;
  isMine: boolean;
};

export type ChatDialogViewProps = {
  screenBg: string;
  title: string;
  messages: ChatDialogMessageModel[];
  messagesSearchQuery?: string;
  canLoadMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  draftMessage: string;
  onPressBack: () => void;
  onPressMenu: () => void;
  onChangeDraftMessage: (text: string) => void;
  onPressSend: () => void;
};

