import React, { memo, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs, ms } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

export type RequisitesLocationModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  searchPlaceholder: string;
  currentValue: string;
  onSelectValue: (value: string) => void;
  testIDPrefix?: string;
};

const FALLBACK_LOCATIONS: string[] = [
  'Ташкент',
  'Ташкентская область',
  'Самарканд',
  'Бухара',
  'Фергана',
  'Андижан',
  'Наманган',
  'Каракалпакстан',
];

export const RequisitesLocationModal = memo(function RequisitesLocationModal({
  visible,
  onClose,
  title,
  searchPlaceholder,
  currentValue,
  onSelectValue,
  testIDPrefix = 'requisites-location-modal',
}: RequisitesLocationModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const [query, setQuery] = useState('');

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
          color: colors.modalTitleText,
        },
        search: {
          height: vs(40),
          borderRadius: ms(10),
          paddingHorizontal: s(14),
          backgroundColor: colors.modalSearchInputBg,
          color: colors.modalSearchInputText,
          marginBottom: vs(12),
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
          borderColor: colors.tabIconActive,
        },
        optionText: {
          color: colors.modalBodyText,
          flex: 1,
        },
        meta: {
          color: colors.modalMetaMuted,
          marginLeft: s(10),
        },
      }),
    [colors]
  );

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!normalizedQuery) return FALLBACK_LOCATIONS;
    return FALLBACK_LOCATIONS.filter((x) => x.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery]);

  const canUseQueryAsValue = normalizedQuery.length > 0;
  const useValue = query.trim();

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.sheet} testID={`${testIDPrefix}.root`}>
        <Typography variant='title' weight='medium' style={styles.title}>
          {title}
        </Typography>

        <TextInput
          testID={`${testIDPrefix}.search`}
          value={query}
          onChangeText={setQuery}
          placeholder={searchPlaceholder}
          placeholderTextColor={colors.modalSearchPlaceholder}
          autoCorrect={false}
          autoCapitalize='words'
          style={styles.search}
        />

        {canUseQueryAsValue ? (
          <Pressable
            accessibilityRole='button'
            testID={`${testIDPrefix}.option.custom`}
            style={[
              styles.option,
              useValue === currentValue ? styles.optionSelected : undefined,
            ]}
            onPress={() => {
              onSelectValue(useValue);
              onClose();
            }}
          >
            <Typography variant='span' weight='medium' style={styles.optionText} numberOfLines={1}>
              {useValue}
            </Typography>
            <Typography variant='caption' weight='light' style={styles.meta}>
              Выбрать
            </Typography>
          </Pressable>
        ) : null}

        {filtered.map((opt) => {
          const selected = opt === currentValue;
          return (
            <Pressable
              key={opt}
              accessibilityRole='button'
              testID={`${testIDPrefix}.option.${opt}`}
              style={[styles.option, selected ? styles.optionSelected : undefined]}
              onPress={() => {
                onSelectValue(opt);
                onClose();
              }}
            >
              <Typography variant='span' weight='medium' style={styles.optionText} numberOfLines={1}>
                {opt}
              </Typography>
              <Typography variant='caption' weight='light' style={styles.meta}>
                {selected ? 'Выбрано' : ''}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </ModalWrapper>
  );
});

