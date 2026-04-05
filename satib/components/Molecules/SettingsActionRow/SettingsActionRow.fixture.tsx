/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsActionRow } from './SettingsActionRow';
import type { SettingsActionRowModel } from './SettingsActionRow.types';

const iconColor = 'hsla(0, 0%, 0%, 0.75)';
const chevronColor = 'hsla(0, 0%, 0%, 0.35)';
const separatorColor = 'hsla(0, 0%, 0%, 0.08)';

const buildRow = (partial: Partial<SettingsActionRowModel> & { id: string; label: string }): SettingsActionRowModel => ({
  id: partial.id,
  label: partial.label,
  onPress: partial.onPress,
  value: partial.value,
  badgeCount: partial.badgeCount,
  leftIcon: partial.leftIcon,
  kind: partial.kind,
});

export default {
  Default: () => (
    <SettingsActionRow
      row={buildRow({
        id: 'profile',
        label: 'Настройки профиля',
        leftIcon: 'person.crop.circle',
        value: '—',
        onPress: () => undefined,
      })}
      separatorColor={separatorColor}
      showSeparator
      iconColor={iconColor}
      chevronColor={chevronColor}
    />
  ),
  Disabled: () => (
    <SettingsActionRow
      row={buildRow({
        id: 'disabled',
        label: 'Отключено',
        onPress: undefined,
      })}
      separatorColor={separatorColor}
      showSeparator={false}
      iconColor={iconColor}
      chevronColor={chevronColor}
    />
  ),
  WithBadge: () => (
    <SettingsActionRow
      row={buildRow({
        id: 'messages',
        label: 'Сообщения',
        leftIcon: 'bubble.left.and.bubble.right.fill',
        badgeCount: 5,
        onPress: () => undefined,
      })}
      separatorColor={separatorColor}
      showSeparator={false}
      iconColor={iconColor}
      chevronColor={chevronColor}
    />
  ),
  BadgeZero: () => (
    <SettingsActionRow
      row={buildRow({
        id: 'badge-zero',
        label: 'Ноль',
        badgeCount: 0,
        onPress: () => undefined,
      })}
      separatorColor={separatorColor}
      showSeparator={false}
      iconColor={iconColor}
      chevronColor={chevronColor}
    />
  ),
};

