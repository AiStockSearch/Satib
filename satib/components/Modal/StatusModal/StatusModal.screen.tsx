import React from 'react';
import { Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { statusModalStyles as styles } from './StatusModal.styles';
import type { StatusModalIconType, StatusModalScreenProps } from './StatusModal.types';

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
    <ModalWrapper visible={visible} onClose={onClose} withCenter backgroundColor='transparent'>
      <View style={styles.card}>
        <StatusIcon iconType={iconType} accentColor={accentColor} />
        <Typography variant='h3' weight='semiBold' family='inter' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='body' weight='light' style={styles.description}>
          {description}
          {highlightedText ? (
            <Typography variant='body' weight='light' style={{ color: accentColor }}>
              {highlightedText}
            </Typography>
          ) : null}
        </Typography>
        <Pressable
          accessibilityRole='button'
          onPress={onClose}
          testID={`${testIDPrefix}-button`}
          style={styles.button}
        >
          <Typography variant='button' weight='medium' family='inter' style={styles.buttonText}>
            {buttonLabel}
          </Typography>
        </Pressable>
      </View>
    </ModalWrapper>
  );
}
