import React from 'react';

import { ActivePromotionsModal } from './ActivePromotionsModal';
import type { PromotionItem } from './ActivePromotionsModal';

const fullList: PromotionItem[] = [
  {
    id: 'top',
    title: 'Поднятие в топ',
    statusText: 'Осталось: 30 дней',
    iconName: 'chart.bar.fill',
    iconColor: '#6EC684',
    iconBg: 'rgba(110,198,132,0.18)',
  },
  {
    id: 'price',
    title: 'Выделение цены',
    statusText: 'Осталось: 1 день',
    statusColor: '#DA354D',
    iconName: 'tag.fill',
    iconColor: '#F0A85E',
    iconBg: 'rgba(240,168,94,0.18)',
  },
  {
    id: 'color',
    title: 'Выделение цветом',
    statusText: 'Осталось: 3 дня',
    statusColor: '#FF9B21',
    iconName: 'pencil.and.outline',
    iconColor: '#68B5EA',
    iconBg: 'rgba(104,181,234,0.18)',
  },
  {
    id: 'urgent',
    title: 'Срочное',
    statusText: 'Осталось: 30 дней',
    iconName: 'bolt.fill',
    iconColor: '#F4C94F',
    iconBg: 'rgba(244,201,79,0.18)',
  },
  {
    id: 'reels',
    title: 'Reels',
    statusText: 'Срок истек',
    statusColor: '#DA354D',
    iconName: 'play.rectangle.fill',
    iconColor: '#DC8195',
    iconBg: 'rgba(220,129,149,0.18)',
  },
  {
    id: 'autorenew',
    title: 'Автопродление',
    statusText: 'Включено',
    statusColor: '#949DA5',
    iconName: 'arrow.triangle.2.circlepath',
    iconColor: '#B18DDF',
    iconBg: 'rgba(177,141,223,0.18)',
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
          statusColor: '#DA354D',
          iconName: 'play.rectangle.fill',
          iconColor: '#DC8195',
          iconBg: 'rgba(220,129,149,0.18)',
        },
      ]}
      onClose={() => {}}
    />
  ),
};
