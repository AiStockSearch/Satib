import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

type ChatSupportCardProps = {
  title: string;
  subtitle: string;
};

export const ChatSupportCard = memo(function ChatSupportCard({ title, subtitle }: ChatSupportCardProps) {
  return (
    <View style={styles.card} testID='chats-support-card'>
      <View style={styles.iconCircle}>
        <SymbolView name={'headphones' as any} size={22} tintColor='#4FAE6A' />
      </View>
      <View style={styles.textWrap}>
        <Typography variant='body' weight='semibold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.subtitle}>
          {subtitle}
        </Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    backgroundColor: '#CFE2EF',
    paddingHorizontal: s(12),
    paddingVertical: vs(10),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
  },
  iconCircle: {
    width: s(42),
    height: s(42),
    borderRadius: s(21),
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: '#1F1F1F',
  },
  subtitle: {
    marginTop: vs(2),
    color: '#2C2C2C',
  },
});

