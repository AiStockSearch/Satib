import React from 'react';

import { ActivePromotionsModal } from './ActivePromotionsModal';
import type { PromotionItem } from './ActivePromotionsModal';

const fullList: PromotionItem[] = [
  {
    id: 'top',
    title: 'Поднятие в топ',
    statusText: 'Осталось: 30 дней',
    iconName: 'chart.bar.fill',
    iconColor: 'rgb(110,198,132)',
    iconBg: 'hsla(133, 44%, 60%, 0.18)',
  },
  {
    id: 'price',
    title: 'Выделение цены',
    statusText: 'Осталось: 1 день',
    statusColor: 'rgb(218,53,77)',
    iconName: 'tag.fill',
    iconColor: 'rgb(240,168,94)',
    iconBg: 'hsla(30, 83%, 65%, 0.18)',
  },
  {
    id: 'color',
    title: 'Выделение цветом',
    statusText: 'Осталось: 3 дня',
    statusColor: 'rgb(255,155,33)',
    iconName: 'pencil.and.outline',
    iconColor: 'rgb(104,181,234)',
    iconBg: 'hsla(204, 76%, 66%, 0.18)',
  },
  {
    id: 'urgent',
    title: 'Срочное',
    statusText: 'Осталось: 30 дней',
    iconName: 'bolt.fill',
    iconColor: 'rgb(244,201,79)',
    iconBg: 'hsla(44, 88%, 63%, 0.18)',
  },
  {
    id: 'reels',
    title: 'Reels',
    statusText: 'Срок истек',
    statusColor: 'rgb(218,53,77)',
    iconName: 'play.rectangle.fill',
    iconColor: 'rgb(220,129,149)',
    iconBg: 'hsla(347, 56%, 68%, 0.18)',
  },
  {
    id: 'autorenew',
    title: 'Автопродление',
    statusText: 'Включено',
    statusColor: 'rgb(148,157,165)',
    iconName: 'arrow.triangle.2.circlepath',
    iconColor: 'rgb(177,141,223)',
    iconBg: 'hsla(266, 56%, 71%, 0.18)',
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
          statusColor: 'rgb(218,53,77)',
          iconName: 'play.rectangle.fill',
          iconColor: 'rgb(220,129,149)',
          iconBg: 'hsla(347, 56%, 68%, 0.18)',
        },
      ]}
      onClose={() => {}}
    />
  ),
};
