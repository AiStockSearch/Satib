/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import { SvgXml } from 'react-native-svg';
import { AppImage } from '@/components/Molecules/AppImage';

import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import {
  MARKETING_VALUES_COLORS,
  MARKETING_VALUES_ICONS,
  MARKETING_VALUES_IMAGES,
} from './MarketingValuesBlock.assets';

export type MarketingValuesBlockProps = {
  title: string;
  subtitle: string;
  items: Array<{ title: string; description: string }>;
  testID?: string;
  emptyStateTitle?: string;
  emptyStateSubtitle?: string;
  emptyIllustration?: ReactNode;
  emptyIllustrationBackdrop?: boolean;
};

const DEFAULT_VALUES_EMPTY_TITLE = 'Пока нет блоков';
const DEFAULT_VALUES_EMPTY_SUBTITLE =
  'Карточки ценностей появятся здесь, когда данные будут доступны.';

export const MarketingValuesBlock = memo(function MarketingValuesBlock({
  title,
  subtitle,
  items,
  testID,
  emptyStateTitle = DEFAULT_VALUES_EMPTY_TITLE,
  emptyStateSubtitle = DEFAULT_VALUES_EMPTY_SUBTITLE,
  emptyIllustration,
  emptyIllustrationBackdrop,
}: MarketingValuesBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  if (items.length === 0) {
    return (
      <View style={styles.root} testID={testID}>
        <View style={styles.header}>
          <Typography variant='heading2' weight='bold' style={[styles.title, { color: colors.foregroundRegular }]}>
            {title}
          </Typography>
          <Typography variant='caption' style={[styles.subtitle, { color: colors.marketingValuesSubtitle }]}>
            {subtitle}
          </Typography>
        </View>

        <IllustratedEmptyState
          title={emptyStateTitle}
          subtitle={emptyStateSubtitle}
          testID={testID ? `${testID}-empty` : undefined}
          illustrationBackdrop={emptyIllustrationBackdrop}
          illustration={
            emptyIllustration !== undefined ? (
              emptyIllustration
            ) : (
              <SymbolView
                name={{ ios: 'doc.text.magnifyingglass', android: 'find_in_page', web: 'find_in_page' }}
                size={s(28)}
                tintColor={colors.marketingValuesSymbolTint}
              />
            )
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.root} testID={testID}>
      <View style={styles.header}>
        <Typography variant='heading2' weight='bold' style={[styles.title, { color: colors.foregroundRegular }]}>
          {title}
        </Typography>
        <Typography variant='caption' style={[styles.subtitle, { color: colors.marketingValuesSubtitle }]}>
          {subtitle}
        </Typography>
      </View>

      <View style={styles.stack}>
        {items.map((it, index) => (
          <View
            key={`${it.title}-${index}`}
            style={[
              styles.card,
              {
                backgroundColor: MARKETING_VALUES_COLORS[index % MARKETING_VALUES_COLORS.length],
              },
            ]}
          >
            <View style={styles.imageWrap}>
              <AppImage
                source={MARKETING_VALUES_IMAGES[index % MARKETING_VALUES_IMAGES.length]}
                containerStyle={styles.image}
                imageStyle={styles.image}
                contentFit='cover'
              />
            </View>
            <View style={styles.contentRow}>
              <View style={styles.textCol}>
                <View style={styles.titleRow}>
                  <SvgXml xml={MARKETING_VALUES_ICONS[index % MARKETING_VALUES_ICONS.length]} />
                  <Typography variant='body' weight='semibold' style={styles.cardTitle}>
                    {it.title}
                  </Typography>
                </View>
                <Typography variant='caption' style={[styles.cardDesc, { color: colors.marketingValuesDescription }]}>
                  {it.description}
                </Typography>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(16),
    borderRadius: ms(22),
    padding: s(16),
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: vs(8),
    textAlign: 'center',
    fontSize: ms(20),
    lineHeight: vs(20),
  },
  subtitle: {
    lineHeight: vs(14),
    fontSize: ms(12),
    textAlign: 'center',
  },
  stack: {
    marginTop: vs(20),
    gap: vs(12),
  },
  card: {
    borderRadius: ms(8),
    overflow: 'hidden',
    height: s(243),
  },
  imageWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginBottom: vs(80),
  },
  image: {
    width: s(80),
    height: s(80),
  },
  contentRow: {
    position: 'absolute',
    bottom: vs(20),
    left: s(20),
    right: s(20),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  textCol: {
    flex: 1,
  },
  cardTitle: {
    fontSize: ms(16),
    lineHeight: vs(18),
  },
  cardDesc: {
    marginTop: vs(8),
    fontSize: ms(12),
    lineHeight: vs(14),
    opacity: 0.65,
  },
});

