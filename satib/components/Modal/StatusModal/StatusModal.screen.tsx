import React from 'react';
import { Linking, Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { statusModalStyles as styles } from './StatusModal.styles';
import type { StatusModalIconType, StatusModalScreenProps } from './StatusModal.types';
import { ms } from '@/utils/scale';

const EMAIL_LINK_COLOR = '#4CB1F3';
const EMAIL_REGEX = /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

function renderTextWithEmailLinks(text: string, keyPrefix: string, style?: object) {
  const chunks = text.split(EMAIL_REGEX);
  return chunks.map((chunk, index) => {
    const isEmail = EMAIL_REGEX.test(chunk);
    EMAIL_REGEX.lastIndex = 0;
    if (!isEmail) {
      return (
        <Typography key={`${keyPrefix}-text-${index}`} variant='caption' weight='light' style={[style,{
          fontSize: ms(14),
          lineHeight: ms(16)
        }]}>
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
        style={[style, { color: EMAIL_LINK_COLOR, fontSize: ms(14), lineHeight: ms(16) }]}
        onPress={onPressEmail}
      >
        {chunk}
      </Typography>
    );
  });
}

function StatusIcon({ iconType, accentColor }: { iconType: StatusModalIconType; accentColor: string }) {
  if (iconType === 'mail') {
    return (
      <View style={styles.mailIconWrap}>
        <SymbolView name='envelope.fill' size={52} tintColor='#DDE2E7' />
      </View>
    );
  }

  return (
    <View style={[styles.successOuter, { backgroundColor: `${accentColor}33` }]}>
      <View style={[styles.successInner, { backgroundColor: accentColor }]}>
        <SymbolView name='checkmark' size={40} tintColor='#FFFFFF' />
      </View>
    </View>
  );
}

export function StatusModalScreen({
  visible,
  title,
  description,
  buttonLabel,
  onClose,
  iconType,
  accentColor,
  testIDPrefix,
  highlightedText,
}: StatusModalScreenProps) {
  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor='transparent'>
      <View style={styles.card}>
        <StatusIcon iconType={iconType} accentColor={accentColor} />
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='t' weight='light' style={styles.description}>
          {renderTextWithEmailLinks(description, 'description')}
          {highlightedText ? (
            renderTextWithEmailLinks(highlightedText, 'highlighted', { color: accentColor, fontSize: ms(14), lineHeight: ms(16) })
          ) : null}
        </Typography>
        <Pressable
          accessibilityRole='button'
          onPress={onClose}
          testID={`${testIDPrefix}-button`}
          style={styles.button}
        >
          <Typography variant='button' weight='bold' family='inter' style={styles.buttonText}>
            {buttonLabel}
          </Typography>
        </Pressable>
      </View>
    </ModalWrapper>
  );
}
