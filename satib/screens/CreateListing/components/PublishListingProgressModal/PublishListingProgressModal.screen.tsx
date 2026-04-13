import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { createPublishListingProgressModalStyles } from './PublishListingProgressModal.styles';
import type { PublishListingProgressModalProps } from './PublishListingProgressModal.types';

export function PublishListingProgressModalScreen({
  visible,
  mode,
  confirmTitle,
  confirmDescription,
  yesLabel,
  noLabel,
  runTitle,
  entries,
  publishRunDismissDisabled,
  onConfirmYes,
  onConfirmNo,
  testIDPrefix,
}: PublishListingProgressModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () => createPublishListingProgressModalStyles(theme.colors),
    [theme.colors],
  );

  const handleClose = () => {
    if (mode === 'confirm' || !publishRunDismissDisabled) {
      onConfirmNo();
    }
  };

  return (
    <ModalWrapper
      visible={visible}
      onClose={handleClose}
      withCenter
      useScrollView={mode === 'publishRun'}
    >
      <View style={styles.card} testID={`${testIDPrefix}-modal`}>
        {mode === 'confirm' ? (
          <>
            <Typography
              variant='heading2'
              weight='bold'
              style={styles.title}
              testID={`${testIDPrefix}-confirm-title`}
            >
              {confirmTitle}
            </Typography>
            <Typography style={styles.description} testID={`${testIDPrefix}-confirm-description`}>
              {confirmDescription}
            </Typography>
            <View style={styles.actions}>
              <View style={styles.actionButton}>
                <CtaButton
                  testID={`${testIDPrefix}-confirm-no`}
                  label={noLabel}
                  onPress={onConfirmNo}
                  variant='modalSecondary'
                  size='s'
                  fullWidth
                />
              </View>
              <View style={styles.actionButton}>
                <CtaButton
                  testID={`${testIDPrefix}-confirm-yes`}
                  label={yesLabel}
                  onPress={onConfirmYes}
                  variant='modalPrimary'
                  size='s'
                  fullWidth
                />
              </View>
            </View>
          </>
        ) : (
          <>
            <Typography
              variant='heading2'
              weight='bold'
              style={styles.title}
              testID={`${testIDPrefix}-run-title`}
            >
              {runTitle}
            </Typography>
            <View style={styles.logContainer} testID={`${testIDPrefix}-log`}>
              {entries.map((entry, index) => {
                const colorStyle =
                  entry.kind === 'error'
                    ? styles.logLineError
                    : entry.kind === 'success'
                      ? styles.logLineSuccess
                      : styles.logLineInfo;

                return (
                  <Typography
                    key={entry.id}
                    style={[styles.logLine, colorStyle]}
                    testID={`${testIDPrefix}-log-line-${index}`}
                  >
                    {entry.line}
                  </Typography>
                );
              })}
            </View>
          </>
        )}
      </View>
    </ModalWrapper>
  );
}
