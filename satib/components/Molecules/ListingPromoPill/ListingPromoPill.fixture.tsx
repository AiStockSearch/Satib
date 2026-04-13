import React from 'react';
import { AppRestyleProvider } from '@/theme';
import { ListingPromoPill } from './ListingPromoPill';

const wrap = (node: React.ReactElement) => <AppRestyleProvider forcedScheme="light">{node}</AppRestyleProvider>;

export default {
  Urgent: () =>
    wrap(
      <ListingPromoPill
        label="Срочно"
        iconKind="lightning"
        backgroundColor="#E8F5E9"
        textColor="#2E7D32"
        borderColor="#B2DFDB"
        testID="cosmos-promo-urgent"
      />,
    ),
  Top: () =>
    wrap(
      <ListingPromoPill
        label="Топ"
        iconKind="crown"
        backgroundColor="#E0F7FA"
        textColor="#00695C"
        borderColor="#B2EBF2"
        testID="cosmos-promo-top"
      />,
    ),
  TextOnly: () =>
    wrap(
      <ListingPromoPill
        label="Акция"
        iconKind="none"
        backgroundColor="#F5F5F5"
        textColor="#212121"
        borderColor="#E0E0E0"
        testID="cosmos-promo-none"
      />,
    ),
  Cover: () =>
    wrap(
      <ListingPromoPill
        label="Срочно"
        iconKind="lightning"
        backgroundColor="#E8F5E9"
        textColor="#2E7D32"
        borderColor="#B2DFDB"
        sizePreset="cover"
        testID="cosmos-promo-cover"
      />,
    ),
};
