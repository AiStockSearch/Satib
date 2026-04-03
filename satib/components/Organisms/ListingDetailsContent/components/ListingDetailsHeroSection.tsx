import React, { memo, useMemo } from 'react';
import { FlatList, StyleSheet, View, type ImageStyle, type ViewStyle } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { HOME_HEADER_CHROME_BG } from '@/screens/Home/constants/homeChrome';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ListingImageModel } from '../ListingDetailsContent.types';
import { probeImageUrl } from '../utils';

type Props = {
  images: ListingImageModel[];
  activeImageIndex: number;
  onActiveImageChange: (index: number) => void;
};

const HeroImageItem = memo(function HeroImageItem({
  item,
  heroImageStyle,
  heroImageFillStyle,
}: {
  item: ListingImageModel;
  heroImageStyle: ViewStyle;
  heroImageFillStyle: ImageStyle;
}) {
  const resolvedSource = item.uri
    ? {
        uri: item.uri,
        headers: {
          Accept: 'image/*',
        },
      }
    : item.source;

  React.useEffect(() => {
    if (!item.uri) return;
    let isCancelled = false;
    void probeImageUrl(item.uri).then((result) => {
      if (isCancelled || result.ok) return;
      console.warn(
        `[ListingDetailsHeroSection] probe failed: ${item.id} -> ${item.uri}; status=${result.status ?? 'n/a'}; contentType=${result.contentType ?? 'n/a'}; error=${result.errorMessage ?? 'n/a'}`
      );
    });
    return () => {
      isCancelled = true;
    };
  }, [item.id, item.uri]);

  return (
    <AppImage
      source={resolvedSource}
      containerStyle={heroImageStyle}
      imageStyle={heroImageFillStyle}
      contentFit='cover'
      cachePolicy='memory-disk'
      transition={120}
      onError={() => {
        if (item.uri) {
          console.warn(`[ListingDetailsHeroSection] image failed: ${item.id} -> ${item.uri}`);
        } else {
          console.warn(`[ListingDetailsHeroSection] image failed: ${item.id} (uri is empty)`);
        }
      }}
    />
  );
});

export const ListingDetailsHeroSection = memo(function ListingDetailsHeroSection({
  images,
  activeImageIndex,
  onActiveImageChange,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        heroImage: {
          width: s(248),
          height: vs(328),
          borderRadius: s(8),
          marginHorizontal: s(2),
          borderWidth: 1,
          borderColor: theme.colors.listingDetailsHeroImageBorder,
        },
        heroEmpty: {
          height: vs(128),
          alignItems: 'center',
          justifyContent: 'center',
        },
        heroEmptyText: {
          fontSize: s(14),
          lineHeight: vs(18),
          color: theme.colors.listingDetailsTextSecondary,
          textAlign: 'center',
        },
        heroImageFill: {
          width: '100%',
          height: '100%',
        },
        dotsRow: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: s(6),
          marginTop: vs(8),
        },
        dot: {
          width: s(8),
          height: s(8),
          borderRadius: s(4),
          backgroundColor: theme.colors.listingDetailsPagerDot,
        },
        dotActive: {
          backgroundColor: theme.colors.listingDetailsPagerDotActive,
        },
      }),
    [theme]
  );

  if (images.length === 0) {
    return (
      <View style={styles.heroEmpty}>
        <Typography weight='medium' style={styles.heroEmptyText}>
          Медиафайлы отсутствуют
        </Typography>
      </View>
    );
  }

  return (
    <>
      <FlatList
        horizontal
        data={images}
        keyExtractor={(x) => x.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <HeroImageItem item={item} heroImageStyle={styles.heroImage} heroImageFillStyle={styles.heroImageFill} />
        )}
        onMomentumScrollEnd={(event) => {
          const width = event.nativeEvent.layoutMeasurement.width;
          const offset = event.nativeEvent.contentOffset.x;
          const nextIndex = Math.round(offset / Math.max(width, 1));
          onActiveImageChange(nextIndex);
        }}
      />
      <View style={styles.dotsRow}>
        {images.map((item, index) => (
          <View key={item.id} style={[styles.dot, index === activeImageIndex ? styles.dotActive : undefined]} />
        ))}
      </View>
    </>
  );
});
