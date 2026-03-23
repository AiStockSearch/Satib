import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { activePromotionsModalStyles as styles } from './ActivePromotionsModal.styles';
import type { ActivePromotionsModalScreenProps } from './ActivePromotionsModal.types';

export function ActivePromotionsModalScreen({
  visible,
  title,
  closeLabel,
  onClose,
  items,
}: ActivePromotionsModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <Pressable onPress={onClose} testID='active-promotions-close' style={styles.closeButton}>
          <Typography variant='body' weight='semibold' style={styles.closeText}>
            {closeLabel}
          </Typography>
        </Pressable>
        <Typography variant='span' weight='semibold' family='inter' style={styles.title}>
          {title}
        </Typography>

        <ScrollView bounces={false} showsVerticalScrollIndicator={false} style={styles.list}>
          {items.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <View style={[styles.itemIconWrap, { backgroundColor: item.iconBg }]}>
                <SymbolView name={item.iconName} size={20} tintColor={item.iconColor} />
              </View>
              <View style={styles.itemContent}>
                <Typography variant='body' weight='bold' family='inter' style={styles.itemTitle}>
                  {item.title}
                </Typography>
                <Typography
                  variant='body'
                  weight='light'
                  style={[styles.itemStatus, item.statusColor ? { color: item.statusColor } : null]}
                >
                  {item.statusText}
                </Typography>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </ModalWrapper>
  );
}
