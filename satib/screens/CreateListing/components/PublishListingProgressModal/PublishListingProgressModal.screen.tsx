import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import { View } from 'react-native';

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
  errorSummary,
  showRunFooter,
  retryEnabled,
  closeLabel,
  retryLabel,
  publishRunDismissDisabled,
  onConfirmYes,
  onConfirmNo,
  onCloseRun,
  onRetryRun,
  testIDPrefix,
}: PublishListingProgressModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () => createPublishListingProgressModalStyles(theme.colors),
    [theme.colors],
  );

  const onRequestClose = () => {
    if (mode === 'confirm' || !publishRunDismissDisabled) {
      onCloseRun();
    }
  };

  const confirmAsBottomSheet = mode === 'confirm';

  return (
    <ModalWrapper
      visible={visible}
      onClose={onRequestClose}
      withCenter={!confirmAsBottomSheet}
      useScrollView={mode === 'publishRun'}
      bottomSheet={confirmAsBottomSheet}
      flattenBottomCorners={confirmAsBottomSheet}
      backgroundColor={confirmAsBottomSheet ? 'transparent' : undefined}
    >
      <View
        style={[styles.card, confirmAsBottomSheet && styles.cardConfirmBottomSheet]}
        testID={`${testIDPrefix}-modal`}
      >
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
            {/* <View style={styles.logContainer} testID={`${testIDPrefix}-log`}>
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
            </View> */}
            {errorSummary ? (
              <View style={styles.errorSummaryBox} testID={`${testIDPrefix}-error-summary`}>
                <Typography style={styles.errorSummaryLabel}>
                  {errorSummary.stageLabel}
                </Typography>
                <Typography style={styles.errorSummaryValue}>{errorSummary.message}</Typography>
                {errorSummary.httpLine ? (
                  <Typography style={styles.errorSummaryValue}>{errorSummary.httpLine}</Typography>
                ) : null}
                {errorSummary.intentLabel ? (
                  <Typography style={styles.errorSummaryValue}>{errorSummary.intentLabel}</Typography>
                ) : null}
                <Typography style={styles.errorSummaryValue}>{errorSummary.sourceLabel}</Typography>
              </View>
            ) : null}
            {showRunFooter ? (
              <View style={styles.actions}>
                <View style={styles.actionButton}>
                  <CtaButton
                    testID={`${testIDPrefix}-close`}
                    label={closeLabel}
                    onPress={onCloseRun}
                    variant='modalSecondary'
                    size='s'
                    fullWidth
                  />
                </View>
                <View style={styles.actionButton}>
                  <CtaButton
                    testID={`${testIDPrefix}-retry`}
                    label={retryLabel}
                    onPress={onRetryRun}
                    disabled={!retryEnabled}
                    variant='modalPrimary'
                    size='s'
                    fullWidth
                  />
                </View>
              </View>
            ) : null}
          </>
        )}
      </View>
    </ModalWrapper>
  );
}
