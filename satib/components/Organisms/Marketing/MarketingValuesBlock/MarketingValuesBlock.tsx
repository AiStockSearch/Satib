import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';
import {
  MARKETING_VALUES_COLORS,
  MARKETING_VALUES_ICONS,
  MARKETING_VALUES_IMAGES,
} from './MarketingValuesBlock.assets';

export type MarketingValuesBlockProps = {
  title: string;
  subtitle: string;
  items: Array<{ title: string; description: string }>;
};

export const MarketingValuesBlock = memo(function MarketingValuesBlock({
  title,
  subtitle,
  items,
}: MarketingValuesBlockProps) {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' style={styles.subtitle}>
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
              <Image source={MARKETING_VALUES_IMAGES[index % MARKETING_VALUES_IMAGES.length]} style={styles.image} />
            </View>
            <View style={styles.contentRow}>
              <View style={styles.textCol}>
                <View style={styles.titleRow}>
                  <SvgXml xml={MARKETING_VALUES_ICONS[index % MARKETING_VALUES_ICONS.length]} />
                  <Typography variant='body' weight='semibold' style={styles.cardTitle}>
                    {it.title}
                  </Typography>
                </View>
                <Typography variant='caption' style={styles.cardDesc}>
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
    color: '#0F1724',
    opacity: 0.65,
  },
});

