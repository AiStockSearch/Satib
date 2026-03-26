import React from 'react';
import { Linking, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { createStatusModalStyles } from './StatusModal.styles';
import type { StatusModalIconType, StatusModalScreenProps } from './StatusModal.types';

const EMAIL_REGEX = /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

function renderTextWithEmailLinks(
  text: string,
  keyPrefix: string,
  linkColor: string,
  style?: object,
) {
  const chunks = text.split(EMAIL_REGEX);
  return chunks.map((chunk, index) => {
    const isEmail = EMAIL_REGEX.test(chunk);
    EMAIL_REGEX.lastIndex = 0;
    if (!isEmail) {
      return (
        <Typography
          key={`${keyPrefix}-text-${index}`}
          variant='caption'
          weight='light'
          style={[
            style,
            {
              fontSize: ms(14),
              lineHeight: ms(16),
            },
          ]}
        >
          {chunk}
        </Typography>
      );
    }

    const onPressEmail = () => {
      void Linking.openURL(`mailto:${chunk}`);
    };

    return (
      <Typography
        key={`${keyPrefix}-email-${index}`}
        variant='caption'
        weight='medium'
        style={[style, { color: linkColor, fontSize: ms(14), lineHeight: ms(16) }]}
        onPress={onPressEmail}
      >
        {chunk}
      </Typography>
    );
  });
}

function StatusIcon({
  iconType,
  accentColor,
  styles,
}: {
  iconType: StatusModalIconType;
  accentColor: string;
  styles: ReturnType<typeof createStatusModalStyles>;
}) {
  if (iconType === 'mail') {
    return (
      <View style={styles.mailIconWrap}>
        <Typography weight='bold' style={styles.mailGlyph}>
          @
        </Typography>
      </View>
    );
  }

  return (
    <View style={[styles.successOuter, { backgroundColor: `${accentColor}33` }]}>
      <View style={[styles.successInner, { backgroundColor: accentColor }]}>
        <Typography weight='bold' style={styles.successGlyph}>
          ✓
        </Typography>
      </View>
    </View>
  );
}

export function StatusModalScreen({
  visible,
  title,
  description,
  detailsText,
  buttonLabel,
  onClose,
  secondaryButtonLabel,
  onSecondaryPress,
  iconType,
  accentColor,
  testIDPrefix,
  highlightedText,
}: StatusModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createStatusModalStyles(theme.colors), [theme.colors]);
  const linkColor = theme.colors.modalEmailLink;

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor='transparent'>
      <View style={styles.card}>
        <StatusIcon iconType={iconType} accentColor={accentColor} styles={styles} />
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='t' weight='light' style={styles.description}>
          {renderTextWithEmailLinks(description, 'description', linkColor)}
          {highlightedText ? (
            renderTextWithEmailLinks(highlightedText, 'highlighted', linkColor, {
              color: accentColor,
              fontSize: ms(14),
              lineHeight: ms(16),
            })
          ) : null}
        </Typography>
        {detailsText ? (
          <Typography
            variant='caption'
            weight='light'
            style={[styles.description, { marginTop: ms(10), opacity: 0.9 }]}
            testID={`${testIDPrefix}-details`}
          >
            {detailsText}
          </Typography>
        ) : null}
        <CtaButton
          label={buttonLabel}
          fullWidth={true}
          onPress={onClose}
          variant='successSolid'
          size='s'
          testID={`${testIDPrefix}-button`}
        />
        {secondaryButtonLabel && onSecondaryPress ? (
          <CtaButton
            label={secondaryButtonLabel}
            fullWidth={true}
            onPress={onSecondaryPress}
            variant='modalSecondary'
            size='s'
            testID={`${testIDPrefix}-secondary-button`}
          />
        ) : null}
      </View>
    </ModalWrapper>
  );
}
