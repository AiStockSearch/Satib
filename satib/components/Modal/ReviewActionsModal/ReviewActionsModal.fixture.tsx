import React from 'react';
import { ReviewActionsModal } from './ReviewActionsModal';

export default {
  Default: () => (
    <ReviewActionsModal
      visible
      onClose={() => {}}
      onSelectAction={() => {}}
    />
  ),
  CustomActionLabel: () => (
    <ReviewActionsModal
      visible
      actions={[{ id: 'report', label: 'Пожаловаться на отзыв', iconName: 'exclamationmark.shield' }]}
      onClose={() => {}}
      onSelectAction={() => {}}
    />
  ),
};
