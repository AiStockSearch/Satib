import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { FavoriteCardVM } from '../Favorites.types';

export const FavoriteCard = memo(function FavoriteCard({
  item,
  onToggleLike,
  onPress,
}: {
  item: FavoriteCardVM;
  onToggleLike: (id: string) => void;
  onPress?: () => void;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(), []);
  const textColor = theme.colors.foregroundRegular;
  const secondary = theme.colors.favoriteMetaSecondary;
  const price = (item.priceText ?? '').trim();

  return (
    <Pressable
      accessibilityRole='button'
      onPress={onPress}
      style={styles.card}
      testID={`favorite-card-${item.id}`}
    >
      <View style={styles.imageWrap}>
        <AppImage source={{ uri: item.imageUri }} containerStyle={styles.image} imageStyle={styles.image} contentFit='cover' />
      </View>

      <View style={styles.meta}>
        <View style={styles.priceRow}>
          {price ? (
            <Typography variant='caption' weight='semibold' style={{ color: textColor }}>
              {price}
            </Typography>
          ) : null}
          <Pressable
            accessibilityRole='button'
            onPress={() => onToggleLike(item.id)}
            hitSlop={ms(8)}
            testID={`favorite-like-${item.id}`}
          >
            {({ pressed }) => (
              <SymbolView
                name={{
                  ios: item.isLiked ? 'heart.fill' : 'heart',
                  android: item.isLiked ? 'favorite' : 'favorite_border',
                  web: item.isLiked ? 'favorite' : 'favorite_border',
                }}
                size={s(16)}
                tintColor={item.isLiked ? theme.colors.favoriteHeartLiked : theme.colors.favoriteHeartHeaderOutline}
                style={{ opacity: pressed ? 0.65 : 1 }}
              />
            )}
          </Pressable>
        </View>

        <Typography
          variant='caption'
          weight='semibold'
          numberOfLines={2}
          style={[styles.title, { color: textColor }]}
        >
          {item.title}
        </Typography>

        <Typography variant='caption' weight='regular' numberOfLines={1} style={{ color: secondary }}>
          {item.subtitle}
        </Typography>
      </View>
    </Pressable>
  );
});

const CARD_RADIUS = ms(12);

function createStyles() {
  return StyleSheet.create({
    card: {
      flex: 1,
    },
    imageWrap: {
      borderRadius: CARD_RADIUS,
      overflow: 'hidden',
      marginBottom: vs(8),
    },
    image: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: CARD_RADIUS,
    },
    meta: {
      gap: vs(4),
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      marginTop: vs(2),
    },
  });
}
