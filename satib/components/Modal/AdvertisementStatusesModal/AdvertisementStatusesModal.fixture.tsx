import React from 'react';
import { AdvertisementStatusesModal } from './AdvertisementStatusesModal';

export default {
  Default: () => (
    <AdvertisementStatusesModal
      visible
      items={[
        { id: 'all', label: 'Все объявления', count: 2 },
        { id: 'active', label: 'Активные', count: 1 },
        { id: 'unpublished', label: 'Неопубликованные', count: 0 },
        { id: 'moderation', label: 'На модерации', count: 1 },
        { id: 'archive', label: 'Архив', count: 0 },
      ]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
  Empty: () => (
    <AdvertisementStatusesModal
      visible
      items={[]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
  LargeCounts: () => (
    <AdvertisementStatusesModal
      visible
      items={[
        { id: 'all', label: 'Все объявления', count: 128 },
        { id: 'active', label: 'Активные', count: 64 },
        { id: 'unpublished', label: 'Неопубликованные', count: 21 },
        { id: 'moderation', label: 'На модерации', count: 18 },
        { id: 'archive', label: 'Архив', count: 25 },
      ]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
  AllZeroWithReset: () => (
    <AdvertisementStatusesModal
      visible
      items={[
        { id: 'all', label: 'Все объявления', count: 0 },
        { id: 'active', label: 'Активные', count: 0 },
        { id: 'unpublished', label: 'Неопубликованные', count: 0 },
        { id: 'moderation', label: 'На модерации', count: 0 },
        { id: 'archive', label: 'Архив', count: 0 },
        { id: 'reset-my-ads-filters', label: 'Сбросить', count: 0, showCount: false },
      ]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
};
