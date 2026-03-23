import React from 'react';
import { ReviewReportModal } from './ReviewReportModal';

const reasons = [
  { id: 'offensive', label: 'Отзыв содержит оскорбления или грубость' },
  { id: 'false', label: 'Ложная информация' },
  { id: 'spam', label: 'Спам или реклама' },
  { id: 'rules', label: 'Нарушает правила платформы' },
  { id: 'other', label: 'Другое' },
];

export default {
  Empty: () => (
    <ReviewReportModal
      visible
      reasons={reasons}
      selectedReasonIds={[]}
      comment=''
      onClose={() => {}}
      onToggleReason={() => {}}
      onChangeComment={() => {}}
      onSubmit={() => {}}
      onCancel={() => {}}
    />
  ),
  WithSelectedReason: () => (
    <ReviewReportModal
      visible
      reasons={reasons}
      selectedReasonIds={['spam']}
      comment='Текст не относится к товару и повторяется.'
      onClose={() => {}}
      onToggleReason={() => {}}
      onChangeComment={() => {}}
      onSubmit={() => {}}
      onCancel={() => {}}
    />
  ),
  MultipleReasonsAndLongComment: () => (
    <ReviewReportModal
      visible
      reasons={reasons}
      selectedReasonIds={['offensive', 'spam', 'other']}
      comment='Очень длинный комментарий для проверки поведения text-area в модалке и счётчика символов при большом объеме введенного текста.'
      onClose={() => {}}
      onToggleReason={() => {}}
      onChangeComment={() => {}}
      onSubmit={() => {}}
      onCancel={() => {}}
    />
  ),
};
