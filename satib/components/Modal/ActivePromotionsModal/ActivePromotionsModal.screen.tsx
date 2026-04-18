import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalState, ModalStateKind, ModalStateProps } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';
import { getModalIcon } from '../assets';
import { vs } from '@/utils/scale';

import { createActivePromotionsModalStyles } from './ActivePromotionsModal.styles';
import type { ActivePromotionsModalScreenProps } from './ActivePromotionsModal.types';

export function ActivePromotionsModalScreen({
  visible,
  title,
  closeLabel,
  showCloseButton = true,
  onClose,
  items,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onSelectItem,
}: ActivePromotionsModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createActivePromotionsModalStyles(theme.colors), [theme.colors]);

  const stateKind = React.useMemo(() => {
    if (isLoading) return 'loading';
    if (errorText) return 'error';
    if (items.length === 0) return 'empty';
    return null;
  }, [isLoading, errorText, items.length]);

  const stateContent = React.useMemo(() => {
    if (!stateKind) return undefined;
    return {
      ['loading']: {
        kind: 'loading',
        title: '',
        description: emptyDescription,
        retryLabel,
        onRetry: undefined,
      },
      ['error']: {
        kind: 'error',
        title: '',
        description: errorText,
        retryLabel,
        onRetry: onRetry,
      },
      ['empty']: {
        kind: 'empty',
        title: emptyTitle,
        description: emptyDescription,
        retryLabel: undefined,
        onRetry: undefined,
      }
    }[stateKind];
  }, [stateKind])

  if (stateKind) {
    return (
      <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
        <View style={styles.card}>
          <ModalAppHeader
            title={title}
            closeLabel={closeLabel}
            showCloseButton={showCloseButton}
            onClose={onClose}
            testIDPrefix='active-promotions'
          />
          <ModalState
            {...(stateContent as ModalStateProps)}
            kind={stateContent?.kind as ModalStateKind}
            testIDPrefix='active-promotions-state'
          />
        </View>
      </ModalWrapper>
    )
  }

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='active-promotions'
        />
        <ScrollView bounces={false} showsVerticalScrollIndicator={false} style={styles.list}>
          {items.map((item) => {
            return (
              <Pressable
                key={item.id}
                style={[
                  styles.itemCard,
                  item.dangerOutline ? styles.itemCardDanger : null,
                  item.disabled ? [styles.itemCardDisabled, item.disabledOpacity ? { opacity: item.disabledOpacity } : null] : null,
                ]}
                onPress={() => onSelectItem?.(item.id)}
                disabled={!onSelectItem || item.disabled}
                testID={`active-promotions-item-${item.id}`}
              >
                <View style={[styles.itemIconWrap]}>
                  {React.createElement(getModalIcon(item.iconName), { size: vs(35) })}
                </View>
                <View style={styles.itemContent}>
                  <Typography weight='bold' family='inter' style={styles.itemTitle}>
                    {item.title}
                  </Typography>
                  {item.amountText ? (
                    <Typography weight='medium' style={styles.itemAmount}>
                      {item.amountText}
                    </Typography>
                  ) : null}
                  <Typography
                    weight='light'
                    style={[styles.itemStatus, item.statusColor ? { color: item.statusColor } : null]}
                  >
                    {item.statusText}
                  </Typography>
                  {item.disabledReason ? (
                    <Typography variant='body' weight='light' style={styles.itemStatus}>
                      {item.disabledReason}
                    </Typography>
                  ) : null}
                </View>
              </Pressable>
            )
          })}
        </ScrollView>
      </View>
    </ModalWrapper>
  );
}
