import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { SortSelectWithSearchProps } from './SortSelectWithSearch.types';

const SORT_ICON_STROKE_TOKEN = '__SORT_SELECT_ICON_STROKE__';
const CHEVRON_STROKE_TOKEN = '__SORT_SELECT_CHEVRON_STROKE__';

const SORT_ICON_TMPL = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.75 5.99989L5.46967 4.28022C5.76256 3.98732 6.23744 3.98732 6.53033 4.28022L8.25 5.99989M6 4.49989L6 13.4999M10.5 12.7499L12.2197 14.4696C12.5126 14.7624 12.9874 14.7624 13.2803 14.4696L15 12.7499M12.75 14.2499V5.24989" stroke="${SORT_ICON_STROKE_TOKEN}" stroke-width="1.125" stroke-linecap="round"/>
</svg>`;

const CHEVRON_ICON_TMPL = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.6199 5.19727L7.81655 9.0006C7.36738 9.44977 6.63238 9.44977 6.18322 9.0006L2.37988 5.19727" stroke="${CHEVRON_STROKE_TOKEN}" stroke-width="0.875" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

/**
 * @deprecated Legacy inline dropdown. Use **SortingModal** + screen trigger; types from `@/components/Feature/sort`.
 * Kept for **Cosmos** fixture (`SortSelectWithSearch.fixture.tsx`).
 */
export const SortSelectWithSearch = memo(function SortSelectWithSearch({
  title,
  value,
  options,
  selectedId,
  onSelect,
  testIDPrefix = 'sort-select',
}: SortSelectWithSearchProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  useEffect(() => {
    if (__DEV__) {
      // eslint-disable-next-line no-console -- deprecation notice for legacy Cosmos / stray usage
      console.warn(
        '[SortSelectWithSearch] Deprecated: use SortingModal + @/components/Feature/sort for product sort UI.'
      );
    }
  }, []);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const sortIconXml = useMemo(
    () => SORT_ICON_TMPL.replace(new RegExp(SORT_ICON_STROKE_TOKEN, 'g'), theme.colors.body),
    [theme.colors.body]
  );
  const chevronIconXml = useMemo(
    () => CHEVRON_ICON_TMPL.replace(new RegExp(CHEVRON_STROKE_TOKEN, 'g'), theme.colors.listingDetailsDecorativeIconStroke),
    [theme.colors.listingDetailsDecorativeIconStroke]
  );

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          position: 'relative',
          zIndex: 20,
        },
        button: {
          minHeight: vs(35),
          borderRadius: 10,
          backgroundColor: 'transparent',
          paddingHorizontal: s(12),
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(8),
        },
        textWrap: {
          flex: 1,
          top: -s(2),
          justifyContent: 'center',
        },
        titleText: {
          color: theme.colors.listingDetailsTextSecondary,
          fontSize: s(10),
          lineHeight: s(19),
        },
        valueText: {
          color: theme.colors.listingDetailsTextPrimary,
          fontSize: s(14),
          lineHeight: s(14),
          marginTop: -s(2),
        },
        dropdown: {
          position: 'absolute',
          top: vs(40),
          left: 0,
          right: 0,
          backgroundColor: theme.colors.settingsCardSurface,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: theme.colors.settingsRowSeparator,
          padding: s(8),
          maxHeight: vs(220),
          shadowColor: theme.colors.notificationCardShadow,
          shadowOpacity: 0.12,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 6,
        },
        searchInput: {
          height: vs(34),
          borderRadius: 8,
          borderWidth: 1,
          borderColor: theme.colors.settingsRowSeparator,
          paddingHorizontal: s(10),
          marginBottom: vs(6),
          color: theme.colors.listingDetailsTextPrimary,
        },
        optionsScroll: {
          maxHeight: vs(160),
        },
        optionRow: {
          height: vs(34),
          borderRadius: 8,
          justifyContent: 'center',
          paddingHorizontal: s(10),
        },
        optionRowSelected: {
          backgroundColor: theme.colors.notificationFeedTrayNeutral,
        },
        optionLabel: {
          color: theme.colors.listingDetailsTextPrimary,
          fontSize: s(13),
        },
        emptyText: {
          color: theme.colors.listingDetailsTextSecondary,
          fontSize: s(12),
          paddingHorizontal: s(10),
          paddingVertical: vs(8),
        },
      }),
    [theme.colors]
  );

  const filteredOptions = useMemo(
    () =>
      options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query]
  );

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => {
          Keyboard.dismiss();
          setExpanded((v) => !v);
        }}
        style={styles.button}
        testID={testIDPrefix}
        accessibilityRole='button'
      >
        <SvgXml xml={sortIconXml} width={24} height={24} />
        <View style={styles.textWrap}>
          <Typography weight='light' style={styles.titleText}>
            {title}
          </Typography>
          <Typography weight='medium' style={styles.valueText}>
            {value}
          </Typography>
        </View>
        <SvgXml xml={chevronIconXml} width={20} height={20} />
      </Pressable>

      {expanded ? (
        <View style={styles.dropdown} testID={`${testIDPrefix}-dropdown`}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={i18n._(t`Поиск...`)}
            placeholderTextColor={theme.colors.listingDetailsPlaceholder}
            style={styles.searchInput}
            testID={`${testIDPrefix}-search`}
          />
          <ScrollView style={styles.optionsScroll} showsVerticalScrollIndicator={false}>
            {filteredOptions.map((option) => {
              const selected = option.id === selectedId;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => {
                    Keyboard.dismiss();
                    onSelect(option.id);
                    setExpanded(false);
                    setQuery('');
                  }}
                  style={[styles.optionRow, selected && styles.optionRowSelected]}
                  testID={`${testIDPrefix}-option-${option.id}`}
                >
                  <Typography weight={selected ? 'medium' : 'light'} style={styles.optionLabel}>
                    {option.label}
                  </Typography>
                </Pressable>
              );
            })}
            {filteredOptions.length === 0 ? (
              <Typography weight='light' style={styles.emptyText}>
                {i18n._(t`Ничего не найдено`)}
              </Typography>
            ) : null}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
});
