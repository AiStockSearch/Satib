import React from 'react';

import { ChatContextActionsModal } from './ChatContextActionsModal';

export default {
  Default: () => (
    <ChatContextActionsModal
      visible
      onClose={() => { }}
      onSelect={() => { }}
      items={[
        {
          id: 'go-profile', label: 'Перейти в профиль', leadingType: 'avatar', leadingAvatarText: 'A',
          leadingImageSource: { uri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=48&h=48&fit=crop' },

        },
        {
          id: 'listing',
          label: 'Dell Latitude 7490/FULL Haksdmcjkasdcjnasjcasdcnjasncdjiansdcijnasijcdnasijd ',
          trailingText: '250 000 сум',
          leadingType: 'avatar',
          leadingImageSource: { uri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=48&h=48&fit=crop' },
        },
        { id: 'leave-review', label: 'Оставить отзыв', leadingType: 'icon', iconName: 'text.bubble' },
        { id: 'block-user', label: 'Заблокировать', leadingType: 'icon', iconName: 'person.crop.circle.badge.xmark' },
        { id: 'mark-unread', label: 'Отметить чат непрочитанным', leadingType: 'icon', iconName: 'ellipsis.message' },
        { id: 'mark-important', label: 'Отметить чат важным', leadingType: 'icon', iconName: 'bookmark' },
        { id: 'pin-chat', label: 'Закрепить', leadingType: 'icon', iconName: 'pin' },
        { id: 'delete-chat', label: 'Удалить чат', leadingType: 'icon', iconName: 'trash' },
      ]}
    />
  ),
  AvatarFallbackWithoutImage: () => (
    <ChatContextActionsModal
      visible
      onClose={() => {}}
      onSelect={() => {}}
      items={[
        { id: 'go-profile', label: 'Перейти в профиль', leadingType: 'avatar', leadingAvatarText: 'V' },
        { id: 'delete-chat', label: 'Удалить чат', leadingType: 'icon', iconName: 'trash' },
      ]}
    />
  ),
  ListingWithoutImage: () => (
    <ChatContextActionsModal
      visible
      onClose={() => {}}
      onSelect={() => {}}
      items={[
        { id: 'listing', label: 'Dell Latitude 7490', trailingText: '250 000 сум', leadingType: 'listing' },
        { id: 'mark-unread', label: 'Отметить чат непрочитанным', leadingType: 'icon', iconName: 'ellipsis.message' },
      ]}
    />
  ),
};
