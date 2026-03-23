import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { chatContextActionsModalStyles as styles } from './ChatContextActionsModal.styles';
import type { ChatContextActionItem, ChatContextActionsModalScreenProps } from './ChatContextActionsModal.types';

function LeadingIcon({
  iconName,
  iconTintColor,
}: {
  iconName?: React.ComponentProps<typeof SymbolView>['name'];
  iconTintColor?: string;
}) {
  if (!iconName) return null;
  return (
    <View style={styles.leadingFallback}>
      <SymbolView name={iconName} size={20} tintColor={iconTintColor ?? '#23252C'} />
    </View>
  );
}

function LeadingContent({ item }: { item: ChatContextActionItem }) {
  if (item.leading) return <>{item.leading}</>;

  if (item.leadingType === 'avatar') {
    if (item.leadingImageSource &&
      typeof item.leadingImageSource === 'object' &&
      'uri' in item.leadingImageSource) {
      return (
        <View style={styles.avatarWrap}>
          <Image source={item.leadingImageSource} style={styles.listingImage} />
        </View>
      );
    }
    return (
      <View style={styles.avatarWrap}>
        <Typography weight='bold' style={styles.avatarText}>
          {item.leadingAvatarText ?? '?'}
        </Typography>
      </View>
    );
  }

  if (item.leadingType === 'listing') {
    return (
      <View style={styles.listingThumb}>
        {item.leadingImageSource ? <Image source={item.leadingImageSource} style={styles.listingImage} /> : null}
      </View>
    );
  }

  return <LeadingIcon iconName={item.iconName} iconTintColor={item.iconTintColor} />;
}

export function ChatContextActionsModalScreen({
  visible,
  items,
  onClose,
  onSelect,
}: ChatContextActionsModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <View style={styles.list}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              testID={`chat-context-actions-option-${item.id}`}
              style={styles.row}
              onPress={() => onSelect(item.id)}
            >
              <View style={styles.rowLeft}>
                <LeadingContent item={item} />
                <Typography weight='regular' style={styles.label}>
                  {item.label}
                </Typography>
                {item.trailingText ? (
                  <Typography weight='bold' style={styles.trailingText}>
                    {item.trailingText}
                  </Typography>
                ) : null}
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
