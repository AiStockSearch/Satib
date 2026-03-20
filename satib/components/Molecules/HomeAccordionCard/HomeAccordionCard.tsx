import React, { memo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Image, Pressable, StyleSheet } from 'react-native';
import { View } from '@/components/Themed';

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
  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-accordion-item-${item.id}`}
      onPress={() => onPressItem(item)}
      style={styles.cardPressable}
    >
      <View style={styles.card} lightColor='#fff' darkColor={getColorById(item.id)}>
        {item.image ? <Image source={item.image} style={styles.cardImage} resizeMode='stretch' /> : null}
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
    borderColor: 'rgba(0,0,0,0.4)',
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

