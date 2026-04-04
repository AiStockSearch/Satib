import type {
  ListingAskChatPreviewLabels,
  ListingDetailsAskExistingChatPreview,
} from '../../ListingDetailsContent.types';

export const askFixtureChatLabels: ListingAskChatPreviewLabels = {
  youShortLabel: 'Вы',
  sellerShortLabel: 'Продавец',
  buyerShortLabel: 'Покупатель',
  outgoingReadStatus: 'Прочитано',
  outgoingSentStatus: 'Доставлено',
  incomingUnreadStatus: 'Не прочитано',
  incomingReadStatus: 'Прочитано',
};

export const askFixturePreviewWithMessages: ListingDetailsAskExistingChatPreview = {
  chatId: 'cosmos-chat-1',
  viewerIsSeller: false,
  lines: [
    {
      id: 'm1',
      timeText: '10:12',
      text: 'Здравствуйте! Актуально?',
      isMine: true,
      outgoingReadByPeer: true,
      incomingUnreadForMe: false,
    },
    {
      id: 'm2',
      timeText: '10:15',
      text: 'Да, заходите.',
      isMine: false,
      outgoingReadByPeer: false,
      incomingUnreadForMe: true,
    },
  ],
};
