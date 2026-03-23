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
};
