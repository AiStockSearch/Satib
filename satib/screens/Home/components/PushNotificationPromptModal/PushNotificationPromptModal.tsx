import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { createPushNotificationPromptModalStyles } from './PushNotificationPromptModal.styles';
import type { PushNotificationPromptModalProps } from './PushNotificationPromptModal.types';

const CHEVRON_LEFT = { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' } as const;
const CHEVRON_RIGHT = { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' } as const;

export function PushNotificationPromptModal({
  visible,
  title,
  body,
  queueCurrent,
  queueTotal,
  onQueuePrev,
  onQueueNext,
  primaryLabel,
  onPrimaryPress,
  secondaryLabel,
  onSecondaryPress,
  primaryLoading = false,
  testIDPrefix,
}: PushNotificationPromptModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createPushNotificationPromptModalStyles(theme.colors), [theme.colors]);

  const showPager = queueTotal > 1;
  const canPrev = queueCurrent > 1;
  const canNext = queueCurrent < queueTotal;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onSecondaryPress} backgroundColor='transparent'>
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <Typography weight='bold' style={styles.title}>
            {title}
          </Typography>
          {showPager ? (
            <View style={styles.pagerWrap} testID={`${testIDPrefix}-pager`}>
              <Pressable
                accessibilityRole='button'
                accessibilityLabel='Предыдущее уведомление'
                disabled={!canPrev}
                onPress={onQueuePrev}
                style={[styles.pagerBtn, !canPrev && styles.pagerBtnDisabled]}
                testID={`${testIDPrefix}-pager-prev`}
              >
                <SymbolView name={CHEVRON_LEFT} size={14} tintColor={theme.colors.modalIconDefault} />
              </Pressable>
              <View style={styles.dotsRow}>
                {Array.from({ length: queueTotal }, (_, i) => (
                  <View key={i} style={[styles.dot, i === queueCurrent - 1 ? styles.dotActive : undefined]} />
                ))}
              </View>
              <Pressable
                accessibilityRole='button'
                accessibilityLabel='Следующее уведомление'
                disabled={!canNext}
                onPress={onQueueNext}
                style={[styles.pagerBtn, !canNext && styles.pagerBtnDisabled]}
                testID={`${testIDPrefix}-pager-next`}
              >
                <SymbolView name={CHEVRON_RIGHT} size={14} tintColor={theme.colors.modalIconDefault} />
              </Pressable>
            </View>
          ) : null}
        </View>

        <Typography variant='body' weight='light' style={styles.body}>
          {body}
        </Typography>

        <CtaButton
          label={primaryLabel}
          onPress={onPrimaryPress}
          testID={`${testIDPrefix}-primary`}
          size='s'
          variant='destructive'
          loading={primaryLoading}
        />

        <CtaButton
          label={secondaryLabel}
          onPress={onSecondaryPress}
          testID={`${testIDPrefix}-secondary`}
          size='s'
          variant='modalSecondary'
        />
      </View>
    </ModalWrapper>
  );
}
