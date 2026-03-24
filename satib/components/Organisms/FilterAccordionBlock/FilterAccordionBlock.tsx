import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

export type FilterAccordionBlockProps = {
  expanded: boolean;
  title: string;
  /** Подзаголовок, когда секция свёрнута (текущее значение фильтра). */
  collapsedSubtitle?: string;
  toggleTestID: string;
  onToggle: () => void;
  children: React.ReactNode;
};

export const FilterAccordionBlock = memo(function FilterAccordionBlock({
  expanded,
  title,
  collapsedSubtitle,
  toggleTestID,
  onToggle,
  children,
}: FilterAccordionBlockProps) {
  return (
    <View style={styles.accordionContainer}>
      <Pressable testID={toggleTestID} style={styles.accordionHeader} onPress={onToggle}>
        <View style={styles.titleColumn}>
          <Typography weight='light' style={styles.title}>
            {title}
          </Typography>
          {!expanded && collapsedSubtitle ? (
            <Typography weight='medium' style={styles.subtitle} numberOfLines={1}>
              {collapsedSubtitle}
            </Typography>
          ) : null}
        </View>
        <SymbolView
          name={{
            ios: expanded ? 'chevron.up' : 'chevron.down',
            android: expanded ? 'expand_less' : 'expand_more',
            web: expanded ? 'expand_less' : 'expand_more',
          }}
          size={s(16)}
          tintColor='rgba(0,0,0,0.55)'
        />
      </Pressable>
      {expanded ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  accordionContainer: {
    paddingBottom: s(8),
    borderBottomWidth: s(1),
    borderBottomColor: '#e1e1e1',
  },
  accordionHeader: {
    minHeight: vs(28),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(8),
  },
  titleColumn: { flex: 1, gap: s(2) },
  title: { color: '#242424', fontSize: s(14), lineHeight: s(16) },
  subtitle: { color: 'rgba(0,0,0,0.5)', fontSize: s(12), lineHeight: s(14),marginTop: s(4) },
  body: { paddingTop: s(10), gap: s(8) },
});
