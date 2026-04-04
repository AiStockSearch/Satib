/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';

import { showBriefHintToast } from './briefHintToast';

const L = appRestyleThemeLight.colors;

function DemoButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole='button' style={styles.button} onPress={onPress}>
      <Typography variant='caption' weight='semibold' style={styles.buttonText}>
        {label}
      </Typography>
    </Pressable>
  );
}

export default {
  Default: () => (
    <View style={styles.wrap}>
      <DemoButton label='Показать тост' onPress={() => showBriefHintToast('Скопировано')} />
    </View>
  ),
  LongMessage: () => (
    <View style={styles.wrap}>
      <DemoButton
        label='Показать длинный текст'
        onPress={() =>
          showBriefHintToast(
            'Очень длинное уведомление для проверки переноса и ограничения ширины тоста на маленьких экранах.'
          )
        }
      />
    </View>
  ),
  CustomDuration: () => (
    <View style={styles.wrap}>
      <DemoButton
        label='Показать 3 секунды'
        onPress={() =>
          showBriefHintToast('Сохранено', {
            duration: 3000,
            styles: { text: { fontSize: 12 } },
          })
        }
      />
    </View>
  ),
};

const styles = StyleSheet.create({
  wrap: {
    padding: s(16),
    gap: vs(10),
  },
  button: {
    borderRadius: s(10),
    backgroundColor: L.notificationCardShadow,
    paddingVertical: vs(10),
    paddingHorizontal: s(14),
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: L.authStubCtaLabel,
  },
});
