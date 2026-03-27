import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalState } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { getModalIcon } from '../assets';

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

  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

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
        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='active-promotions-state'
          />
        ) : (
          <ScrollView bounces={false} showsVerticalScrollIndicator={false} style={styles.list}>
            {items.map((item) => (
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
                <View style={[styles.itemIconWrap, { backgroundColor: item.iconBg }]}>
                  {React.createElement(getModalIcon(item.iconName), { size: 20, color: item.iconColor })}
                </View>
                <View style={styles.itemContent}>
                  <Typography variant='body' weight='bold' family='inter' style={styles.itemTitle}>
                    {item.title}
                  </Typography>
                  {item.amountText ? (
                    <Typography variant='body' weight='medium' style={styles.itemAmount}>
                      {item.amountText}
                    </Typography>
                  ) : null}
                  <Typography
                    variant='body'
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
            ))}
          </ScrollView>
        )}
      </View>
    </ModalWrapper>
  );
}
