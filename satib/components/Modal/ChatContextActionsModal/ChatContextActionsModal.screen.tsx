import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImage } from '@/components/Molecules/AppImage';
import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';
import { getModalIcon } from '../assets';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { createChatContextActionsModalStyles } from './ChatContextActionsModal.styles';
import type { ChatContextActionItem, ChatContextActionsModalScreenProps } from './ChatContextActionsModal.types';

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
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createChatContextActionsModalStyles(theme.colors), [theme.colors]);
  const defaultIconColor = theme.colors.modalIconDefault;

  const buildLeading = React.useCallback(
    (item: ChatContextActionItem) => {
      if (item.leading) return <>{item.leading}</>;

      if (item.leadingType === 'avatar') {
        if (
          item.leadingImageSource &&
          typeof item.leadingImageSource === 'object' &&
          'uri' in item.leadingImageSource
        ) {
          return (
            <View style={styles.avatarWrap}>
              <AppImage
                source={item.leadingImageSource}
                containerStyle={styles.listingImage}
                imageStyle={styles.listingImage}
                contentFit='cover'
              />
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
            {item.leadingImageSource ? (
              <AppImage
                source={item.leadingImageSource}
                containerStyle={styles.listingImage}
                imageStyle={styles.listingImage}
                contentFit='cover'
              />
            ) : null}
          </View>
        );
      }

      if (!item.iconName) return null;
      const Icon = getModalIcon(item.iconName);
      return (
        <View style={styles.leadingFallback}>
          <Icon size={20} color={item.iconTintColor ?? defaultIconColor} />
        </View>
      );
    },
    [defaultIconColor, styles],
  );

  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title={t`Действия`}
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
