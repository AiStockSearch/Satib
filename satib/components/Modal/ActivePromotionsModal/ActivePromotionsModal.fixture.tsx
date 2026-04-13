import React from 'react';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { ActivePromotionsModal } from './ActivePromotionsModal';
import type { PromotionItem } from './ActivePromotionsModal';

const C = appRestyleThemeLight.colors;

const fullList: PromotionItem[] = [
  {
    id: 'top',
    title: 'Поднятие в топ',
    statusText: 'Осталось: 30 дней',
    iconName: 'chart.bar.fill',
    iconColor: C.foregroundSuccess,
    iconBg: C.paymentRowBgSelected,
  },
  {
    id: 'price',
    title: 'Выделение цены',
    statusText: 'Осталось: 1 день',
    statusColor: C.errorPrimary,
    iconName: 'promotionPriceGlyph',
    iconColor: C.notificationFeedWarningIcon,
    iconBg: C.notificationFeedWarningWash,
  },
  {
    id: 'color',
    title: 'Выделение цветом',
    statusText: 'Осталось: 3 дня',
    statusColor: C.notificationFeedWarningIcon,
    iconName: 'promotionColorGlyph',
    iconColor: C.highlightPrimary,
    iconBg: C.notificationFeedInfoWash,
  },
  {
    id: 'urgent',
    title: 'Срочное',
    statusText: 'Осталось: 30 дней',
    iconName: 'promotionUrgentGlyph',
    iconColor: C.notificationFeedWarningIcon,
    iconBg: C.walletTopUpBonusHintBg,
  },
  {
    id: 'reels',
    title: 'Reels',
    statusText: 'Срок истек',
    statusColor: C.errorPrimary,
    iconName: 'promotionReelsGlyph',
    iconColor: C.notificationFeedHeartIcon,
    iconBg: C.notificationFeedBadgeBg,
  },
  {
    id: 'autorenew',
    title: 'Автопродление',
    statusText: 'Включено',
    statusColor: C.foregroundSubdued,
    iconName: 'promotionAutorenewGlyph',
    iconColor: C.highlightPrimary,
    iconBg: C.tabActiveWash,
  },
];

export default {
  FullList: () => (
    <ActivePromotionsModal
      visible
      title='Активные продвижения'
      closeLabel='Закрыть'
      items={fullList}
      onClose={() => {}}
    />
  ),
  ShortList: () => (
    <ActivePromotionsModal
      visible
      title='Активные продвижения'
      closeLabel='Закрыть'
      items={fullList.slice(0, 2)}
      onClose={() => {}}
    />
  ),
  EmptyList: () => (
    <ActivePromotionsModal
      visible
      title='Активные продвижения'
      closeLabel='Закрыть'
      items={[]}
      onClose={() => {}}
    />
  ),
  ExpiredOnly: () => (
    <ActivePromotionsModal
      visible
      title='Активные продвижения'
      closeLabel='Закрыть'
      items={[
        {
          id: 'reels-expired',
          title: 'Reels',
          statusText: 'Срок истек',
          statusColor: C.errorPrimary,
          iconName: 'promotionReelsGlyph',
          iconColor: C.notificationFeedHeartIcon,
          iconBg: C.notificationFeedBadgeBg,
        },
      ]}
      onClose={() => {}}
    />
  ),
};
