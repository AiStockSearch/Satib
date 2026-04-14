import React from 'react';

import { ActionModal } from '../ActionModal';

export default {
  DeleteAccount: () => (
    <ActionModal
      visible
      title='Удалить аккаунт?'
      description='После удаления все ваши данные, объявления и сообщения будут безвозвратно удалены'
      primaryLabel='Удалить навсегда'
      secondaryLabel='Отмена'
      onPrimaryPress={() => {}}
      onSecondaryPress={() => {}}
      testIDPrefix='fixture-action-delete-account'
    />
  ),
  DeleteChat: () => (
    <ActionModal
      visible
      title='Удалить чат?'
      description='После удаления вы не сможете восстановить переписку'
      primaryLabel='Удалить'
      secondaryLabel='Отмена'
      onPrimaryPress={() => {}}
      onSecondaryPress={() => {}}
      testIDPrefix='fixture-action-delete-chat'
    />
  ),
  BlockUser: () => (
    <ActionModal
      visible
      title='Заблокировать пользователя?'
      description='После блокировки вы больше не сможете получать сообщения от этого пользователя'
      primaryLabel='Заблокировать'
      secondaryLabel='Отмена'
      onPrimaryPress={() => {}}
      onSecondaryPress={() => {}}
      testIDPrefix='fixture-action-block-user'
    />
  ),
  DeactivateAdvertisement: () => (
    <ActionModal
      visible
      title='Деактивировать объявление?'
      description='Оно перестанет отображаться в поиске и ленте'
      primaryLabel='Деактивировать'
      secondaryLabel='Отмена'
      onPrimaryPress={() => {}}
      onSecondaryPress={() => {}}
      testIDPrefix='fixture-action-deactivate-advertisement'
    />
  ),
  LongDescription: () => (
    <ActionModal
      visible
      title='Подтвердите действие'
      description='Длинный текст для визуальной проверки переноса строк в модалке. Этот сценарий нужен для smoke-check в Cosmos, когда описание занимает 2-4 строки.'
      primaryLabel='Подтвердить'
      secondaryLabel='Отмена'
      onPrimaryPress={() => {}}
      onSecondaryPress={() => {}}
      testIDPrefix='fixture-action-long-description'
    />
  ),
};
