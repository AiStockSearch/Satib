import type { ReactNode } from 'react';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '@/navigation/types';
import { SvgXml } from 'react-native-svg';

import { AdvertisementListingCountsRow } from '@/components/Molecules/AdvertisementListingCountsRow';
import { ImageCornerBadge } from '@/components/Molecules/ImageCornerBadge';
import { ListingActiveActionsRow } from '@/components/Molecules/ListingActiveActionsRow';
import { ListingModerationActionsRow } from '@/components/Molecules/ListingModerationActionsRow';
import { RoundedThumbnail } from '@/components/Molecules/RoundedThumbnail';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { AdvertisementScreenListItemProps } from './AdvertisementScreenListItem.types';

const IMAGE = require('@/assets/images/downloadImage.png');

const GLYPH = '{{GLYPH}}';

const SVG_TEMPLATE_A = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.5625 9.9375C15.5625 13.56 12.6225 16.5 9 16.5C5.3775 16.5 2.4375 13.56 2.4375 9.9375C2.4375 6.315 5.3775 3.375 9 3.375C12.6225 3.375 15.5625 6.315 15.5625 9.9375Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 6V9.75" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.75 1.5H11.25" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const SVG_TEMPLATE_B = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 1.5V3.75" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12 1.5V3.75" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.625 6.81641H15.375" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.75 6.375V12.75C15.75 15 14.625 16.5 12 16.5H6C3.375 16.5 2.25 15 2.25 12.75V6.375C2.25 4.125 3.375 2.625 6 2.625H12C14.625 2.625 15.75 4.125 15.75 6.375Z" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11.7703 10.2734H11.777" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11.7703 12.5234H11.777" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.99588 10.2734H9.00262" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.99588 12.5234H9.00262" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.22147 10.2734H6.2282" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.22147 12.5234H6.2282" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

function createListItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: 12,
      paddingBottom: vs(15),
      backgroundColor: colors.advertisementCardSurface,
      borderBottomWidth: 1,
      borderColor: colors.figmaBgTertiary,
      marginTop: vs(4),
      marginBottom: vs(6),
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
    statusHint: { marginTop: vs(2), color: colors.advertisementListItemStatusCopy, fontSize: s(12), lineHeight: vs(14) },
    statusHintBox: {
      marginTop: vs(12),
      paddingVertical: vs(4),
      paddingHorizontal: vs(8),
      borderRadius: vs(4),
      borderLeftWidth: 2,
      borderLeftColor: colors.advertisementStatusHintLeftBorder,
    },
    statusHintBoxActive: {
      borderLeftWidth: 2,
      borderLeftColor: colors.advertisementStatusHintLeftBorder,
      marginTop: vs(12),
      paddingVertical: vs(4),
      paddingHorizontal: vs(8),
      borderRadius: vs(4),
    },
    statusHintRow: { flexDirection: 'row', alignItems: 'center', gap: s(4) },
    metaColumn: { flexDirection: 'column', gap: vs(3) },
  });
}

export const AdvertisementScreenListItem = memo(function AdvertisementScreenListItem({
  item,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementScreenListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const { colors } = theme;
  const styles = useMemo(() => createListItemStyles(colors), [colors]);
  const statusSvgStroke = colors.advertisementListStatusIconStroke;
  const svgs = useMemo(
    () => [SVG_TEMPLATE_A, SVG_TEMPLATE_B].map((t) => t.split(GLYPH).join(statusSvgStroke)),
    [statusSvgStroke],
  );

  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const ComponentGenerative = {
    active: (
      <ListingActiveActionsRow
        advertiseLabel='Рекламировать'
        onPressAdvertise={() => onPressAdvertise(item.id)}
        onPressMore={() => onPressMore(item.id)}
        advertiseTestID={`advertisement-advertise-${item.id}`}
      />
    ),
    moderation: (
      <ListingModerationActionsRow
        editLabel='Редактировать'
        onPressEdit={() => onPressEdit(item.id)}
        onPressDelete={() => onPressDelete(item.id)}
        editTestID={`advertisement-edit-${item.id}`}
        deleteTestID={`advertisement-delete-${item.id}`}
      />
    ),
    archive: <View />,
    unpublished: <View />,
    default: <View />,
  } as const;

  const thumbnailSource =
    item.thumbnailUrl && typeof item.thumbnailUrl === 'string'
      ? ({ uri: item.thumbnailUrl } as const)
      : IMAGE;

  const statusCornerByStatus: Record<string, ReactNode | null> = {
    moderation: <ImageCornerBadge label='На модерации' color={colors.figmaBasePrimary} />,
    active: <ImageCornerBadge label='Активный' color={colors.figmaSystemSuccess} />,
    unpublished: <ImageCornerBadge label='Неопубликованный' color={colors.promotionStatusMuted} />,
    archive: <ImageCornerBadge label='Архивный' color={colors.figmaSystemDangerPressedBg} />,

  };

  const itemStatusHint: Record<string, ReactNode | null> = {
    moderation: (
      <View style={styles.statusHintBox}>
        <View style={styles.statusHintRow}>
          <SvgXml xml={svgs[0]} width={18} height={18} />
          <Typography numberOfLines={2} weight='medium' family='inter' style={styles.statusHint}>
            {item.statusText}
          </Typography>
        </View>
        {item.statusHint ? (
          <Typography numberOfLines={2} weight='light' family='inter' style={styles.statusHint}>
            {item.statusHint}
          </Typography>
        ) : null}
      </View>
    ),
    active: (
      <View style={styles.statusHintBoxActive}>
        <View style={styles.statusHintRow}>
          <SvgXml xml={svgs[1]} width={18} height={18} />
          <Typography numberOfLines={2} weight='medium' family='inter' style={styles.statusHint}>
            {item.statusText}
          </Typography>
        </View>
      </View>
    ),
  };

  const handleOnPressProduct = () => {
    navigation.navigate('Details', { itemId: item.id });
  };

  const actionsNode =
    // `AdvertisementStatus` шире чем ключи в `ComponentGenerative`, поэтому приводим к ключу безопасно.
    (ComponentGenerative as Record<string, ReactNode | undefined>)[item?.status ?? 'default'] ??
    ComponentGenerative.default;

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.row}>
        <RoundedThumbnail source={thumbnailSource} width={s(98)} height={s(98)} borderRadius={10}>
          {item.status ? statusCornerByStatus[item.status] ?? null : null}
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
            <AdvertisementListingCountsRow counts={item.counts} />
          </View>
        </View>
      </View>
      {item.status ? itemStatusHint[item.status] ?? null : null}
      {actionsNode}
    </View>
  );
});
