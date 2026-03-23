import React from 'react';
import { ReviewReplyModal } from './ReviewReplyModal';

export default {
  Empty: () => (
    <ReviewReplyModal
      visible
      value=''
      onClose={() => {}}
      onChangeValue={() => {}}
      onSubmit={() => {}}
    />
  ),
  WithText: () => (
    <ReviewReplyModal
      visible
      value='Спасибо за отзыв! Мы всегда на связи.'
      onClose={() => {}}
      onChangeValue={() => {}}
      onSubmit={() => {}}
    />
  ),
};
