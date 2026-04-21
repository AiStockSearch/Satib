import { useTheme } from '@shopify/restyle';
import type { ReactNode } from 'react';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AdvertisementListingCountsRow } from '@/components/Molecules/AdvertisementListingCountsRow';
import { ImageCornerBadge } from '@/components/Molecules/ImageCornerBadge';
import { ListingActiveActionsRow } from '@/components/Molecules/ListingActiveActionsRow';
import { ListingModerationActionsRow } from '@/components/Molecules/ListingModerationActionsRow';
import { ListingRepublishActionsRow } from '@/components/Molecules/ListingRepublishActionsRow';
import { RoundedThumbnail } from '@/components/Molecules/RoundedThumbnail';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { colors as colorsConstants } from '@/constants/Colors';
import { FALLBACK_IMAGE } from '@/constants/favorites';
import { ADVERTISEMENT_STATUS_BADGE_LABEL } from '../../advertisementCardStatusSpec';
import { AdvertisementCardStatusSection } from './AdvertisementCardStatusSection';
import type { AdvertisementScreenListItemProps } from './AdvertisementScreenListItem.types';

function createListItemStyles() {
  return StyleSheet.create({
    card: {
      borderRadius: 12,
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      marginHorizontal: s(10),
      backgroundColor: colorsConstants.footerLink.background,
      marginBottom: vs(8),
    },
    row: { flexDirection: 'row', gap: s(10) },
    meta: { flex: 1, gap: vs(5) },
    title: {
      color: colorsConstants.external.text,
      fontSize: 16,
      lineHeight: 18,
    },
    price: {
      color: colorsConstants.mainColor.text,
      fontSize: 20,
      lineHeight: 20,
      marginVertical: vs(6),
    },
    secondary: {
      color: colorsConstants.footerLink.text,
      fontSize: 14,
      lineHeight: 16,
    },
    metaColumn: { flexDirection: 'column', gap: vs(3) },
  });
}

function badgeForStatus(colors: AppRestyleTheme['colors'], status: string): ReactNode {
  const label = ADVERTISEMENT_STATUS_BADGE_LABEL[status as keyof typeof ADVERTISEMENT_STATUS_BADGE_LABEL];
  if (!label) return null;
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
  onPressListingProduct,
}: AdvertisementScreenListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const { colors } = theme;
  const styles = useMemo(() => createListItemStyles(), []);

  const thumbnailSource =
    item.thumbnailUrl && typeof item.thumbnailUrl === 'string'
      ? ({ uri: item.thumbnailUrl } as const)
      : FALLBACK_IMAGE;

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
        deleteAccessibilityLabel={listItemActionsCopy.deleteListing}
        onPressEdit={() => onPressEdit(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        editTestID={`advertisement-edit-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
    inactive: (
      <ListingRepublishActionsRow
        republishLabel={listItemActionsCopy.republish}
        deleteAccessibilityLabel={listItemActionsCopy.deleteListing}
        onPressRepublish={() => (onPressRepublish ?? onPressAdvertise)(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        republishTestID={`advertisement-republish-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
    withdrawn: (
      <ListingRepublishActionsRow
        republishLabel={listItemActionsCopy.republish}
        deleteAccessibilityLabel={listItemActionsCopy.deleteListing}
        onPressRepublish={() => (onPressRepublish ?? onPressAdvertise)(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        republishTestID={`advertisement-republish-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
  };

  const [smallLayout, setSmallLayout] = React.useState<boolean>(true);

  const actionsNode = actionsByStatus[item.status] ?? null;

  const countsLayout = item.status === 'inactive' ? 'inactiveNoCalls' : 'default';

  const handleOnPressProduct = () => {
    onPressListingProduct(item);
  };

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.row}>
        <RoundedThumbnail source={thumbnailSource} width={s(98)} height={s(98)} borderRadius={10}>
          {badgeForStatus(colors, item.status)}
        </RoundedThumbnail>

        <View style={styles.meta}>
          <View style={{ gap: vs(4) }}>
            <Pressable onPress={handleOnPressProduct}>
              <Typography
                numberOfLines={2}
                weight='bold'
                style={styles.title}
              >
                {item.title}
              </Typography>
            </Pressable>
            <Typography weight='bold' style={styles.price}>
              {item.priceText}
            </Typography>
          </View>
          <Pressable onPress={() => setSmallLayout(!smallLayout)}>
            <Typography numberOfLines={smallLayout ? 2 : undefined} weight='regular' style={styles.secondary}>
              {item.locationText}
            </Typography>
          </Pressable>

          <AdvertisementListingCountsRow counts={item.counts} layout={countsLayout} />
        </View>
      </View>
      <AdvertisementCardStatusSection item={item} />
      {actionsNode}
    </View>
  );
});
