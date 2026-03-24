import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ListingSellerModel } from '../ListingDetailsContent.types';
import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';
import { SvgXml } from 'react-native-svg';

type Props = {
  seller: ListingSellerModel;
  onPressSeller: () => void;
  onPressReviews: () => void;
};

const svg=[
  {key: 'lastSeenText',svg:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="8.00065" cy="8.00065" r="6.66667" stroke="#45484B"/>
<path d="M8 5.33398V7.82226C8 7.93371 8.0557 8.03778 8.14843 8.09961L10 9.33398" stroke="#45484B" stroke-linecap="round"/>
</svg>
`},
{key: 'replySpeedText',svg:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 10H6V8L12 2L14 4L8 10Z" stroke="#45484B" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 3.5L12.5 5.5" stroke="#45484B" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.5 7.5V13C13.5 13.1326 13.4473 13.2598 13.3536 13.3536C13.2598 13.4473 13.1326 13.5 13 13.5H3C2.86739 13.5 2.74021 13.4473 2.64645 13.3536C2.55268 13.2598 2.5 13.1326 2.5 13V3C2.5 2.86739 2.55268 2.74021 2.64645 2.64645C2.74021 2.55268 2.86739 2.5 3 2.5H8.5" stroke="#45484B" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`}
] as {key:'lastSeenText' | 'replySpeedText',svg:string}[];

export const ListingDetailsSellerSection = memo(function ListingDetailsSellerSection({
  seller,
  onPressSeller,
  onPressReviews,
}: Props) {
  const sellerInitial = seller.name.trim().charAt(0).toUpperCase() || 'A';

  return (
    <Pressable style={[listingDetailsSharedStyles.section, styles.container]} onPress={onPressSeller}>
      <Typography weight='bold' style={styles.sellerTitle}>Продавец</Typography>

      <View style={styles.headerRow}>
        {seller.avatarUri ? (
          <Image source={seller.avatarUri} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarFallback}>
            <Typography weight='bold' style={styles.avatarFallbackText}>{sellerInitial}</Typography>
          </View>
        )}
        <View style={styles.headerInfo}>
          <Typography weight='semibold' style={styles.spaceTop8}>{seller.name}</Typography>
          <View style={styles.ratingRow}>
            <Typography weight='light' style={styles.spaceTop4}>{seller.ratingText}</Typography>
            <View style={styles.starsRow}>
              {[0, 1, 2, 3, 4].map((index) => (
                <SymbolView
                  key={index}
                  name={'star.fill' as any}
                  size={16}
                  tintColor={index < 4 ? '#F4C94F' : '#DA354D'}
                />
              ))}
            </View>
            <Pressable onPress={onPressReviews}>
              <Typography weight='medium' style={styles.reviewsLink}>{seller.reviewsText}</Typography>
            </Pressable>
          </View>
        </View>
      </View>
      {svg.map((item:{key:'lastSeenText' | 'replySpeedText',svg:string},index:number)=>(
        <View key={index} style={styles.metaRow}>
          <SvgXml xml={item.svg} />
          <Typography weight='light' style={styles.spaceTop2}>{seller[item.key]}</Typography>
        </View>
      ))}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: { gap: vs(6) },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: vs(8), marginVertical: vs(8) },
  headerInfo: { gap: vs(6), justifyContent: 'center' },
  metaRow: { gap: vs(4), flexDirection: 'row', alignItems: 'center' },
  sellerTitle: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  avatarImage: { width: vs(44), height: vs(44), borderRadius: 100, backgroundColor: '#232325' },
  avatarFallback: {
    width: vs(44),
    height: vs(44),
    borderRadius: 100,
    backgroundColor: '#D4D8DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFallbackText: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: vs(6) },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
  reviewsLink: { fontSize: s(14), lineHeight: vs(14), color: '#56B4EA', textDecorationLine: 'underline' },
  spaceTop8: { fontSize: s(16), lineHeight: vs(16) },
  spaceTop4: { fontSize: s(14), lineHeight: vs(14) },
  spaceTop2: { fontSize: s(12), lineHeight: vs(12) },
});
