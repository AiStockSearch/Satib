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
};
