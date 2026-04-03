import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

type ProcessorAccordionBlockProps = {
  expanded: boolean;
  title: string;
  summary: string;
  toggleTestID: string;
  openModalTestID: string;
  selectedItems: Array<{ id: string; label: string }>;
  onToggle: () => void;
  onOpenModal: () => void;
  onRemoveItem: (id: string) => void;
};

export const ProcessorAccordionBlock = memo(function ProcessorAccordionBlock({
  expanded,
  title,
  summary,
  toggleTestID,
  openModalTestID,
  selectedItems,
  onToggle,
  onOpenModal,
  onRemoveItem,
}: ProcessorAccordionBlockProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        label: { color: theme.colors.categoryFilterPrimaryText, fontSize: 16, lineHeight: 18 },
        searchLikeList: {
          gap: s(4),
          marginTop: s(14),
        },
        searchLikeItem: {
          paddingLeft: s(12),
        },
        accordionContainer: {
          paddingBottom: s(8),
          borderBottomWidth: s(1),
          borderBottomColor: theme.colors.categoryFilterSectionBorder,
        },
        accordionHeader: {
          minHeight: vs(28),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        searchLikeField: {
          marginTop: s(10),
          height: vs(32),
          borderRadius: s(10),
          backgroundColor: theme.colors.categoryFilterFieldSurface,
          paddingHorizontal: s(12),
          justifyContent: 'center',
        },
        searchLikeText: {
          color: theme.colors.categoryFilterSecondaryText,
          fontSize: 14,
          lineHeight: 16,
        },
      }),
    [theme.colors]
  );

  return (
    <View style={styles.accordionContainer}>
      <Pressable testID={toggleTestID} style={styles.accordionHeader} onPress={onToggle}>
        <Typography weight='light' style={styles.label}>
          {title}
        </Typography>
        <SymbolView
          name={{
            ios: expanded ? 'chevron.up' : 'chevron.down',
            android: expanded ? 'expand_less' : 'expand_more',
            web: expanded ? 'expand_less' : 'expand_more',
          }}
          size={s(16)}
          tintColor={theme.colors.categoryFilterChevronTint}
        />
      </Pressable>

      {expanded ? (
        <>
          <Pressable testID={openModalTestID} style={styles.searchLikeField} onPress={onOpenModal}>
            <Typography weight='medium' style={styles.searchLikeText} numberOfLines={2}>
              {summary}
            </Typography>
          </Pressable>
          <View style={styles.searchLikeList}>
            {selectedItems.map((item, index) => (
              <View key={index} style={styles.searchLikeItem}>
                <SettingsFormCheckboxRow
                  testID={`${openModalTestID}-checkbox-${index}`}
                  label={item.label}
                  checked={true}
                  onToggle={() => {
                    onRemoveItem(item.id);
                  }}
                />
              </View>
            ))}
          </View>
        </>
      ) : (
        <Typography weight='medium' style={styles.searchLikeText}>
          {summary}
        </Typography>
      )}
    </View>
  );
});

