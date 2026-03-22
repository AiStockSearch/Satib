import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AdvertisementListingCountsRow } from '@/components/Molecules/AdvertisementListingCountsRow';
import { ImageCornerBadge } from '@/components/Molecules/ImageCornerBadge';
import { ListingActiveActionsRow } from '@/components/Molecules/ListingActiveActionsRow';
import { ListingModerationActionsRow } from '@/components/Molecules/ListingModerationActionsRow';
import { RoundedThumbnail } from '@/components/Molecules/RoundedThumbnail';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { useNavigation } from '@react-navigation/native';
import type { AdvertisementScreenListItemProps } from './AdvertisementScreenListItem.types';

const IMAGE = require('@/assets/images/downloadImage.png');

export const AdvertisementScreenListItem = memo(function AdvertisementScreenListItem({
  item,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementScreenListItemProps) {

  const navigation = useNavigation();

  const ComponentGenerative = {
    'active': <ListingActiveActionsRow
      advertiseLabel='Рекламировать'
      onPressAdvertise={() => onPressAdvertise(item.id)}
      onPressMore={() => onPressMore(item.id)}
      advertiseTestID={`advertisement-advertise-${item.id}`}
    />,
    'moderation': <ListingModerationActionsRow
      editLabel='Редактировать'
      onPressEdit={() => onPressEdit(item.id)}
      onPressDelete={() => onPressDelete(item.id)}
      editTestID={`advertisement-edit-${item.id}`}
      deleteTestID={`advertisement-delete-${item.id}`}
    />,
    default: <View />,
  }

  const statusHintColor = {
    'moderation': <ImageCornerBadge label='На модерации' color='rgba(35, 35, 37, 0.5)' />,
    'active': <ImageCornerBadge label='Активный' color='#6EC684' />,
    'default': null,
  }


  const itemStatusHint = {
    'moderation':
      <View style={{
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.12)',
        marginTop: vs(12),
        paddingVertical: vs(4),
        paddingHorizontal: vs(8),
        borderRadius: vs(4),
      }}>
        <Typography numberOfLines={2} variant='caption' weight='regular' family='inter' style={styles.statusHint}>
          Проверяется модератором
        </Typography>
        <Typography numberOfLines={2} variant='caption' weight='regular' family='inter' style={styles.statusHint}>
          Обычно это занимает до 24 часов
        </Typography>
      </View>,
    'active':
      <View style={{
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.12)',
        marginTop: vs(12),
        paddingVertical: vs(4),
        paddingHorizontal: vs(8),
        borderRadius: vs(4),
        backgroundColor: 'rgba(97, 172, 47, 0.06)'
      }}>
        <Typography numberOfLines={2} variant='caption' weight='regular' family='inter' style={styles.statusHint}>
          Активно еще 13 дней
        </Typography>
      </View>,
    'default': null,
  }


  const handleOnPressProduct = () => {
    navigation.navigate('Details', { itemId: item.id });
  }

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.row}>
        <RoundedThumbnail
          source={IMAGE}
          width={s(98)}
          height={s(98)}
          borderRadius={10}
        >
          {statusHintColor[item.status]}
        </RoundedThumbnail>

        <View style={styles.meta}>
          <Typography onPress={handleOnPressProduct} variant='caption' numberOfLines={2} weight='regular' style={styles.title}>
            {item.title}
          </Typography>
          <Typography variant='body' weight='bold' style={styles.price}>
            {item.priceText}
          </Typography>
          <View style={{ flexDirection: 'column', gap: vs(3) }}>
            <Typography variant='caption' weight='regular' style={styles.secondary}>
              {item.locationText}
            </Typography>
            <AdvertisementListingCountsRow counts={item.counts} />
          </View>
        </View>
      </View>
      {item.status ? itemStatusHint[item.status] : null}
      {ComponentGenerative[item?.status || 'default']}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    paddingBottom: vs(15),
  },
  row: { flexDirection: 'row', gap: s(10) },
  meta: { flex: 1, paddingRight: s(5), justifyContent: 'space-between' },
  title: {
    color: '#3C89CD',
    letterSpacing: -0.4,
    lineHeight: vs(14),
    fontWeight: 'semibold',
    fontSize: ms(14),
  },
  price: { marginVertical: vs(4), color: '#232325', lineHeight: vs(16) },
  secondary: { marginTop: vs(2), color: 'rgba(0,0,0,0.45)', lineHeight: vs(10) },
  statusHint: { marginTop: vs(2), color: '#232325', fontSize: s(12) },
  moreBtn: {
    position: 'absolute',
    right: 6,
    top: 16,
    zIndex: 20,
  },
});
