import type { MapMarkerCardStackVm } from '@/core/maps/fabric';
import { memo, useCallback, useEffect, useRef } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { ScrollView, View } from 'react-native';
import { categoryFiltersMapPickerMarkerCardStyles as styles } from './CategoryFiltersMapPickerMarkerCard.styles';
import { CategoryFiltersMapPickerMarkerCardItem } from './CategoryFiltersMapPickerMarkerCardItem';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs, ms } from '@/utils/scale';
import { Typography } from '@/components/Typography';

type CategoryFiltersMapPickerMarkerCardProps = {
  markerCardStack?: MapMarkerCardStackVm;
  cardWidth: number;
  emptyMediaLabel: string;
  callLabel: string;
  chatLabel: string;
  onMarkerCardIndexChange?: (index: number) => void;
  onMarkerCardCallPress?: (itemId: string) => void;
  onMarkerCardChatPress?: (itemId: string) => void;
  title: string;
  addressLine: string;
};

export const CategoryFiltersMapPickerMarkerCard = memo(function CategoryFiltersMapPickerMarkerCard({
  markerCardStack,
  cardWidth,
  emptyMediaLabel,
  callLabel,
  chatLabel,
  onMarkerCardIndexChange,
  onMarkerCardCallPress,
  onMarkerCardChatPress,
  title,
  addressLine,
}: CategoryFiltersMapPickerMarkerCardProps) {
  const pagerRef = useRef<ScrollView | null>(null);

  const onCardScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!onMarkerCardIndexChange) {
        return;
      }
      const offsetX = event.nativeEvent.contentOffset?.x ?? 0;
      const index = Math.round(offsetX / cardWidth);
      onMarkerCardIndexChange(index);
    },
    [cardWidth, onMarkerCardIndexChange]
  );

  useEffect(() => {
    if (!markerCardStack?.isVisible || markerCardStack.items.length === 0) {
      return;
    }
    const maxIndex = Math.max(0, markerCardStack.items.length - 1);
    const normalizedIndex = Math.min(Math.max(markerCardStack.activeIndex, 0), maxIndex);
    pagerRef.current?.scrollTo({
      x: normalizedIndex * cardWidth,
      y: 0,
      animated: false,
    });
  }, [cardWidth, markerCardStack]);

  if (!markerCardStack?.isVisible || markerCardStack.items.length === 0) {
    return <View style={{ paddingHorizontal: s(16), }}>
      <Typography weight='bold' style={{ fontSize: ms(16), lineHeight: vs(20) }}>{title}</Typography>
      <Typography weight='light' style={{ fontSize: ms(14), lineHeight: vs(20) }}>{addressLine}</Typography>
    </View>
  }

  return (
    <View testID='category-map-picker-marker-card' style={styles.markerCardOverlay}>
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        testID='category-map-picker-marker-card-pager'
        onMomentumScrollEnd={onCardScrollEnd}
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth}
        decelerationRate='fast'
      >
        {markerCardStack?.items.map((item) => (
          <CategoryFiltersMapPickerMarkerCardItem
            key={item.id}
            item={item}
            cardWidth={cardWidth}
            emptyMediaLabel={emptyMediaLabel}
            callLabel={callLabel}
            chatLabel={chatLabel}
            onMarkerCardCallPress={onMarkerCardCallPress}
            onMarkerCardChatPress={onMarkerCardChatPress}
          />
        ))}
      </ScrollView>
    </View>
  );
});

