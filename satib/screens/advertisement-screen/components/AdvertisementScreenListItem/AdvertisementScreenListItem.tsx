import type { ReactNode } from 'react';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { buildDetailsParamsFromCard } from '@/navigation/buildDetailsParams';

import { AdvertisementListingCountsRow } from '@/components/Molecules/AdvertisementListingCountsRow';
import { ImageCornerBadge } from '@/components/Molecules/ImageCornerBadge';
import { ListingActiveActionsRow } from '@/components/Molecules/ListingActiveActionsRow';
import { ListingModerationActionsRow } from '@/components/Molecules/ListingModerationActionsRow';
import { ListingRepublishActionsRow } from '@/components/Molecules/ListingRepublishActionsRow';
import { RoundedThumbnail } from '@/components/Molecules/RoundedThumbnail';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { ADVERTISEMENT_STATUS_BADGE_LABEL } from '../../advertisementCardStatusSpec';
import { AdvertisementCardStatusSection } from './AdvertisementCardStatusSection';
import type { AdvertisementScreenListItemProps } from './AdvertisementScreenListItem.types';

const IMAGE = require('@/assets/images/playstore-icon.png');

function createListItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: 12,
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      backgroundColor: colors.advertisementCardSurface,
      marginBottom: vs(8),
    },
    row: { flexDirection: 'row', gap: s(10) },
    meta: { flex: 1, paddingRight: s(5), justifyContent: 'space-between' },
    title: {
      color: colors.advertisementListItemTitleAccent,
      letterSpacing: -0.4,
      lineHeight: vs(14),
      fontWeight: 'semibold',
      fontSize: ms(14),
    },
    price: { marginVertical: vs(4), color: colors.advertisementListItemPrice, lineHeight: vs(16) },
    secondary: { marginTop: vs(2), color: colors.advertisementListItemSecondary, lineHeight: vs(10) },
    metaColumn: { flexDirection: 'column', gap: vs(3) },
  });
}

function badgeForStatus(colors: AppRestyleTheme['colors'], status: string): ReactNode {
  const label = ADVERTISEMENT_STATUS_BADGE_LABEL[status as keyof typeof ADVERTISEMENT_STATUS_BADGE_LABEL];
  if (!label) return null;
  if (status === 'advertised') {
    return <ImageCornerBadge label={label} color={colors.figmaNeutralSolidDisabledBg} />;
  }
  return <ImageCornerBadge label={label} color={colors.figmaNeutralSolidDisabledBg} />;
}

export const AdvertisementScreenListItem = memo(function AdvertisementScreenListItem({
  item,
  listItemActionsCopy,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressRepublish,
}: AdvertisementScreenListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const { colors } = theme;
  const styles = useMemo(() => createListItemStyles(colors), [colors]);

  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const thumbnailSource =
    item.thumbnailUrl && typeof item.thumbnailUrl === 'string'
      ? ({ uri: item.thumbnailUrl } as const)
      : IMAGE;

  const actionsByStatus: Record<string, ReactNode> = {
    active: (
      <ListingActiveActionsRow
        advertiseLabel={listItemActionsCopy.advertiseActive}
        onPressAdvertise={() => onPressAdvertise(item.id)}
        onPressMore={() => onPressMore(item.id)}
        advertiseTestID={`advertisement-advertise-${item.id}`}
      />
    ),
    advertised: (
      <ListingActiveActionsRow
        advertiseLabel={listItemActionsCopy.advertiseAdvertised}
        onPressAdvertise={() => onPressAdvertise(item.id)}
        onPressMore={() => onPressMore(item.id)}
        advertiseTestID={`advertisement-extend-promo-${item.id}`}
      />
    ),
    moderation: (
      <ListingModerationActionsRow
        editLabel={listItemActionsCopy.editModeration}
        onPressEdit={() => onPressEdit(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        editTestID={`advertisement-edit-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
    inactive: (
      <ListingRepublishActionsRow
        republishLabel={listItemActionsCopy.republish}
        onPressRepublish={() => (onPressRepublish ?? onPressAdvertise)(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        republishTestID={`advertisement-republish-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
    withdrawn: (
      <ListingRepublishActionsRow
        republishLabel={listItemActionsCopy.republish}
        onPressRepublish={() => (onPressRepublish ?? onPressAdvertise)(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        republishTestID={`advertisement-republish-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
  };

  const actionsNode = actionsByStatus[item.status] ?? null;

  const countsLayout = item.status === 'inactive' ? 'inactiveNoCalls' : 'default';

  const handleOnPressProduct = () => {
    navigation.navigate(
      APP_ROUTER.Details,
      buildDetailsParamsFromCard({ itemId: item.id, title: item.title, price: { priceText: item.priceText } })
    );
  };

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.row}>
        <RoundedThumbnail source={thumbnailSource} width={s(98)} height={s(98)} borderRadius={10}>
          {badgeForStatus(colors, item.status)}
        </RoundedThumbnail>

        <View style={styles.meta}>
          <Typography
            onPress={handleOnPressProduct}
            variant='caption'
            numberOfLines={2}
            weight='regular'
            style={styles.title}
          >
            {item.title}
          </Typography>
          <Typography variant='body' weight='bold' style={styles.price}>
            {item.priceText}
          </Typography>
          <View style={styles.metaColumn}>
            <Typography variant='caption' weight='regular' style={styles.secondary}>
              {item.locationText}
            </Typography>
            <AdvertisementListingCountsRow counts={item.counts} layout={countsLayout} />
          </View>
        </View>
      </View>
      <AdvertisementCardStatusSection item={item} />
      {actionsNode}
    </View>
  );
});
