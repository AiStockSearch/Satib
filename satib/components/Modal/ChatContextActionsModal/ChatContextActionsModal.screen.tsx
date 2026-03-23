import React from 'react';
import { Image, View } from 'react-native';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { getModalIcon } from '../assets';

import { chatContextActionsModalStyles as styles } from './ChatContextActionsModal.styles';
import type { ChatContextActionItem, ChatContextActionsModalScreenProps } from './ChatContextActionsModal.types';

function buildLeading(item: ChatContextActionItem) {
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

  if (!item.iconName) return null;
  const Icon = getModalIcon(item.iconName);
  return (
    <View style={styles.leadingFallback}>
      <Icon size={20} color={item.iconTintColor ?? '#23252C'} />
    </View>
  );
}

export function ChatContextActionsModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  items,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onClose,
  onSelect,
}: ChatContextActionsModalScreenProps) {
  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title='Действия'
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='chat-context-actions-modal'
        />
        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='chat-context-actions-state'
          />
        ) : (
          <View style={styles.list}>
            {items.map((item) => {
              const leading = buildLeading(item);
              return (
                <View key={item.id} style={styles.row}>
                  <ModalOptionRow
                    item={{
                      id: item.id,
                      label: item.label,
                      trailingText: item.trailingText,
                      leading: leading ? { type: 'icon', icon: leading } : { type: 'none' },
                    }}
                    onPress={onSelect}
                    testID={`chat-context-actions-option-${item.id}`}
                    chevron={false}
                  />
                </View>
              );
            })}
          </View>
        )}
      </View>
    </ModalWrapper>
  );
}
