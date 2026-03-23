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
  onPressBack: () => void;
  onPressMenu: () => void;
};

