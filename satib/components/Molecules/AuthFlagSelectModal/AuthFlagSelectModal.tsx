import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { Typography } from '@/components/Typography';
import { getPhoneFlagSvg } from '@/utils/phone';
import type { AuthCountryOption, AuthFlagSelectModalProps } from './AuthFlagSelectModal.types';

export const AUTH_COUNTRY_OPTIONS: AuthCountryOption[] = [
  { id: 'uz', title: 'Узбекистан', dialCode: '+998', lang: 'ru', flagEmoji: '🇺🇿' },
  { id: 'tj', title: 'Таджикистан', dialCode: '+992', lang: 'ru', flagEmoji: '🇹🇯' },
  { id: 'ru', title: 'Россия', dialCode: '+7', lang: 'ru', flagEmoji: '🇷🇺' },
  { id: 'kz', title: 'Казахстан', dialCode: '+7', lang: 'ru', flagEmoji: '🇰🇿' },
];

export const AuthFlagSelectModal = memo(function AuthFlagSelectModal({
  visible,
  selectedId,
  onClose,
  onSelect,
  testIDPrefix = 'auth-flag-modal',
}: AuthFlagSelectModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        sheet: {
          width: '100%',
          paddingTop: vs(6),
          paddingBottom: vs(10),
        },
        title: {
          marginBottom: vs(10),
          color: colors.foregroundRegular,
        },
        option: {
          height: vs(38),
          borderRadius: ms(12),
          paddingHorizontal: s(14),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: colors.settingsCardSurface,
          marginBottom: vs(10),
        },
        optionSelected: {
          borderWidth: ms(1),
          borderColor: colors.authStubCtaBg,
        },
        left: { flexDirection: 'row', alignItems: 'center', gap: s(10), flex: 1 },
        emoji: {
          width: s(30),
          height: vs(20),
          borderRadius: ms(6),
          borderWidth: ms(1),
          borderColor: colors.settingsCardBorder,
          overflow: 'hidden',
        },
        right: { opacity: 0.7 },
        textPrimary: { color: colors.foregroundRegular },
        textSecondary: { color: colors.foregroundRegular, opacity: 0.7 },
      }),
    [colors]
  );

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.sheet} testID={`${testIDPrefix}.root`}>
        <Typography variant='title' weight='medium' style={styles.title}>
          Выберите страну
        </Typography>

        {AUTH_COUNTRY_OPTIONS.map((opt) => {
          const selected = opt.id === selectedId;
          return (
            <Pressable
              key={opt.id}
              accessibilityRole='button'
              testID={`${testIDPrefix}.option.${opt.id}`}
              style={[styles.option, selected ? styles.optionSelected : undefined]}
              onPress={() => {
                onSelect(opt);
                onClose();
              }}
            >
              <View style={styles.left}>
                <SvgXml xml={getPhoneFlagSvg(opt.id)} width={s(30)} height={vs(20)} style={styles.emoji} />
                <Typography variant='span' weight='medium' style={styles.textPrimary} numberOfLines={1}>
                  {opt.dialCode} {opt.title}
                </Typography>
              </View>

              <Typography variant='caption' style={styles.right}>
                {selected ? 'Выбрано' : ''}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </ModalWrapper>
  );
});

