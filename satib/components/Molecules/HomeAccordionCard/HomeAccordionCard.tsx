import React, { memo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { useColorScheme } from '@/components/useColorScheme';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';

export type HomeAccordionCardItem = {
  id: string;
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
      testID={`home-accordion-item-${item.id}`}
      onPress={() => onPressItem(item)}
      style={styles.cardPressable}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: surfaceColor, borderColor: colors.homeAccordionThumbBorder },
        ]}
      >
        {item.image ? (
          <AppImage source={item.image} containerStyle={styles.cardImage} imageStyle={styles.cardImage} contentFit='fill' />
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  cardPressable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    borderWidth: 1,
    width: '100%',
    height: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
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
