import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { AppImage } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

import type { FavoriteCardVM } from '../Favorites.types';

export const FavoriteCard = memo(function FavoriteCard({
  item,
  onToggleLike,
}: {
  item: FavoriteCardVM;
  onToggleLike: (id: string) => void;
}) {
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const secondary = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.55)' : 'hsla(0, 0%, 0%, 0.45)';

  return (
    <View style={styles.card} testID={`favorite-card-${item.id}`}>
      <View style={styles.imageWrap}>
        <AppImage source={{ uri: item.imageUri }} containerStyle={styles.image} imageStyle={styles.image} contentFit='cover' />
      </View>

      <View style={styles.meta}>
        <View style={styles.priceRow}>
          <Typography variant='caption' weight='semibold' style={{ color: text }}>
            {item.priceText}
          </Typography>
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
                tintColor={item.isLiked ? 'rgb(255,59,48)' : secondary}
                style={{ opacity: pressed ? 0.65 : 1 }}
              />
            )}
          </Pressable>
        </View>

        <Typography
          variant='caption'
          weight='semibold'
          numberOfLines={2}
          style={[styles.title, { color: text }]}
        >
          {item.title}
        </Typography>

        <Typography variant='caption' weight='regular' numberOfLines={1} style={{ color: secondary }}>
          {item.subtitle}
        </Typography>
      </View>
    </View>
  );
});

const CARD_RADIUS = ms(12);

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  imageWrap: {
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
    aspectRatio: 1,
    backgroundColor: 'hsla(0, 0%, 0%, 0.06)',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  meta: {
    paddingTop: vs(8),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: vs(4),
  },
  title: {
    marginBottom: vs(2),
  },
});

