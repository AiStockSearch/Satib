/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingActiveActionsRow } from './ListingActiveActionsRow';

const noop = () => undefined;

export default {
  Default: () => (
    <ListingActiveActionsRow
      advertiseLabel='Рекламировать'
      advertiseTestID='cosmos-listing-advertise'
      moreTestID='cosmos-listing-more'
      onPressAdvertise={noop}
      onPressMore={noop}
    />
  ),
  ShortCta: () => (
    <ListingActiveActionsRow
      advertiseLabel='Boost'
      advertiseTestID='cosmos-listing-ad-short'
      moreTestID='cosmos-listing-more-2'
      onPressAdvertise={noop}
      onPressMore={noop}
    />
  ),
  LongLabel: () => (
    <ListingActiveActionsRow
      advertiseLabel='Поднять в поиске и закрепить'
      advertiseTestID='cosmos-listing-ad-long'
      moreTestID='cosmos-listing-more-3'
      onPressAdvertise={noop}
      onPressMore={noop}
    />
  ),
  PromoteRu: () => (
    <ListingActiveActionsRow
      advertiseLabel='Продвинуть объявление'
      advertiseTestID='cosmos-listing-ad-ru'
      moreTestID='cosmos-listing-more-4'
      onPressAdvertise={noop}
      onPressMore={noop}
    />
  ),
  RepeatLayout: () => (
    <ListingActiveActionsRow
      advertiseLabel='Рекламировать снова'
      advertiseTestID='cosmos-listing-ad-repeat'
      moreTestID='cosmos-listing-more-5'
      onPressAdvertise={noop}
      onPressMore={noop}
    />
  ),
};
