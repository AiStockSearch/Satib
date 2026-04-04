import React from 'react';

import { StatusModal } from './StatusModal';

export default {
  ConfirmEmail: () => (
    <StatusModal
      visible
      iconType='mail'
      title='Подтвердите свою почту!'
      description='На ваш электронный адрес johnsmith@gmail.com отправлена инструкция для подтверждения почты. Перейдите по указанной ссылке'
      buttonLabel='Готово'
      onClose={() => {}}
      testIDPrefix='fixture-status-confirm-email'
    />
  ),
  RequisitesUpdated: () => (
    <StatusModal
      visible
      iconType='success'
      title='Реквизиты обновлены'
      description='Изменения сохранены и применены к вашему профилю'
      buttonLabel='Готово'
      onClose={() => {}}
      testIDPrefix='fixture-status-requisites-updated'
    />
  ),
  NotificationsEnabled: () => (
    <StatusModal
      visible
      iconType='success'
      title='Уведомления включены'
      description='Мы сообщим вам о новых возможностях продвижения ваших объявлений'
      buttonLabel='Понятно'
      onClose={() => {}}
      testIDPrefix='fixture-status-notifications-enabled'
    />
  ),
  UserBlocked: () => (
    <StatusModal
      visible
      iconType='success'
      title='Пользователь заблокирован'
      description='Вы всегда можете разблокировать его в настройках чата'
      buttonLabel='Готово'
      onClose={() => {}}
      testIDPrefix='fixture-status-user-blocked'
    />
  ),
  ConfirmEmailWithHighlighted: () => (
    <StatusModal
      visible
      iconType='mail'
      title='Подтвердите свою почту!'
      description='На ваш электронный адрес отправлено письмо. Если не пришло, напишите нам на '
      highlightedText='support@satib.uz'
      buttonLabel='Готово'
      onClose={() => {}}
      testIDPrefix='fixture-status-confirm-email-highlighted'
    />
  ),
  SuccessWithHighlightedText: () => (
    <StatusModal
      visible
      iconType='success'
      title='Проверка завершена'
      description='Если у вас остались вопросы, свяжитесь с нами: '
      highlightedText='hello@satib.uz'
      buttonLabel='Понятно'
      onClose={() => {}}
      testIDPrefix='fixture-status-success-highlighted'
    />
  ),
  ErrorDuplicateReview: () => (
    <StatusModal
      visible
      iconType='info'
      title='Уже есть отзыв'
      description='Вы уже оставляли отзыв к этому объявлению.'
      buttonLabel='Понятно'
      onClose={() => {}}
      testIDPrefix='fixture-status-review-dup'
    />
  ),
  CautionModeration: () => (
    <StatusModal
      visible
      iconType='caution'
      title='Отзыв на модерации'
      description='Мы проверим текст и опубликуем отзыв после проверки.'
      buttonLabel='Понятно'
      onClose={() => {}}
      testIDPrefix='fixture-status-review-moderation'
    />
  ),
};
