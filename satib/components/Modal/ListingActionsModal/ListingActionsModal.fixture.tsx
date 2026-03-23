import React from 'react';
import { ListingActionsModal } from './ListingActionsModal';

export default {
  Default: () => (
    <ListingActionsModal
      visible
      items={[
        { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
        { id: 'autorenew', label: 'Включить автопродление', iconName: 'arrow.triangle.2.circlepath' },
        { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
        { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', iconColor: '#DA354D', textColor: '#DA354D' },
      ]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
  WithoutDangerAction: () => (
    <ListingActionsModal
      visible
      items={[
        { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
        { id: 'autorenew', label: 'Включить автопродление', iconName: 'arrow.triangle.2.circlepath' },
        { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      ]}
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
};
