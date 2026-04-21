/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingModerationActionsRow } from './ListingModerationActionsRow';

const noop = () => undefined;

export default {
  Default: () => (
    <ListingModerationActionsRow
      editLabel='Редактировать'
      deleteAccessibilityLabel='Удалить объявление'
      editTestID='cosmos-listing-edit'
      deleteTestID='cosmos-listing-delete'
      onPressEdit={noop}
      onPressDelete={noop}
    />
  ),
  ShortLabels: () => (
    <ListingModerationActionsRow
      editLabel='Edit'
      deleteAccessibilityLabel='Delete listing'
      editTestID='cosmos-listing-edit-en'
      deleteTestID='cosmos-listing-del-en'
      onPressEdit={noop}
      onPressDelete={noop}
    />
  ),
  LongEdit: () => (
    <ListingModerationActionsRow
      editLabel='Изменить текст и фото'
      deleteAccessibilityLabel='Удалить объявление'
      editTestID='cosmos-listing-edit-long'
      deleteTestID='cosmos-listing-delete-long'
      onPressEdit={noop}
      onPressDelete={noop}
    />
  ),
  DraftStyle: () => (
    <ListingModerationActionsRow
      editLabel='Доработать черновик'
      deleteAccessibilityLabel='Удалить объявление'
      editTestID='cosmos-listing-edit-draft'
      deleteTestID='cosmos-listing-delete-draft'
      onPressEdit={noop}
      onPressDelete={noop}
    />
  ),
  Resubmit: () => (
    <ListingModerationActionsRow
      editLabel='Отправить повторно'
      deleteAccessibilityLabel='Удалить объявление'
      editTestID='cosmos-listing-edit-resubmit'
      deleteTestID='cosmos-listing-delete-resubmit'
      onPressEdit={noop}
      onPressDelete={noop}
    />
  ),
};
