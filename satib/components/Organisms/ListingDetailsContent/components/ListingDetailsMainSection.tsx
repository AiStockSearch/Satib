import React, { memo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

type Props = {
  statusTags: string[];
  title: string;
  priceText: string;
  onPressCall: () => void;
  onPressChat: () => void;
};

export const ListingDetailsMainSection = memo(function ListingDetailsMainSection({
  statusTags,
  title,
  priceText,
  onPressCall,
  onPressChat,
}: Props) {
  return (
    <View style={listingDetailsSharedStyles.section}>
      <FlatList
        horizontal
        data={statusTags}
        keyExtractor={(x) => x}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.tagPill}>
            <Typography weight='regular' style={styles.tagText}>
              {item}
            </Typography>
          </View>
        )}
        contentContainerStyle={styles.tagsRow}
      />
      <Typography variant='h1' weight='regular' style={styles.title}>
        {title}
      </Typography>
      <Typography variant='title' weight='bold' style={styles.price}>
        {priceText}
      </Typography>
      <View style={styles.actionRow}>
        <Pressable style={[styles.actionButton, styles.callButton]} onPress={onPressCall}>
          <Typography variant='body' weight='bold' style={styles.actionButtonLabel}>
            Позвонить
          </Typography>
        </Pressable>
        <Pressable style={[styles.actionButton, styles.chatButton]} onPress={onPressChat}>
          <Typography variant='body' weight='bold' style={styles.actionButtonLabel}>
            Написать
          </Typography>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  tagsRow: { gap: s(8), paddingBottom: vs(8) },
  tagPill: {
    backgroundColor: '#F2F6F9',
    borderRadius: s(16),
    paddingHorizontal: s(12),
    paddingVertical: vs(6),
  },
  tagText: { color: 'rgba(0,0,0,0.6)', fontSize: s(10), lineHeight: vs(10) },
  title: { marginTop: vs(6), fontSize: s(18), lineHeight: vs(18),color: '#232325' },
  price: { marginTop: vs(6), fontSize: s(20), lineHeight: vs(20),color: '#232325' },
  actionRow: { flexDirection: 'row', gap: s(10), marginTop: vs(14) },
  actionButton: {
    flex: 1,
    height: vs(35),
    borderRadius: s(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButton: { backgroundColor: '#6EC684' },
  chatButton: { backgroundColor: '#56B4EA' },
  actionButtonLabel: { color: '#fff', fontSize: 16 },
});
