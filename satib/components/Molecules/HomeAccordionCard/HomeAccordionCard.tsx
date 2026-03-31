import React, { memo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { useColorScheme } from '@/components/useColorScheme';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';

export type HomeAccordionCardItem = {
  id: string;
  /** См. `HomeSectionItem.listRowKey` — уникальный ключ при дублях `id` в карусели. */
  listRowKey?: string;
  title: string;
  subtitle: string;
  image?: ImageSourcePropType;
};

export type HomeAccordionCardProps = {
  item: HomeAccordionCardItem;
  onPressItem: (item: HomeAccordionCardItem) => void;
};

function getColorById(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) % 360;
  return `hsl(${hash} 75% 85%)`;
}

export const HomeAccordionCard = memo(function HomeAccordionCard({ item, onPressItem }: HomeAccordionCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const { colors } = useTheme<AppRestyleTheme>();
  const surfaceColor =
    colorScheme === 'light' ? colors.homeAccordionThumbSurface : getColorById(item.id);

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-accordion-item-${item.listRowKey ?? item.id}`}
      onPress={() => onPressItem(item)}
      style={[styles.cardPressable, { backgroundColor: surfaceColor, borderWidth: 1, borderColor: surfaceColor }]}
    >
      <View style={{
        position: 'absolute', 
        top: -10, 
        left: -10, 
        right: -10, 
        bottom: -10,
        backgroundColor: colors.ctaSecondaryBg,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.ctaSecondaryBgPressed,
      }}>
        {item.image ? (
          <AppImage source={item.image} containerStyle={styles.cardImage} imageStyle={[styles.cardImage, { backgroundColor: 'blue' }]} />
        ) : null}
      </View>
    </Pressable>
  );
});
const styles = StyleSheet.create({
  cardPressable: {
    flex: 1,
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 15,
    overflow: 'hidden',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    borderRadius: 5,
    width: '100%',
    height: '100%',
  },
  cardBg: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },
  cardTextWrap: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 10,
  },
});
