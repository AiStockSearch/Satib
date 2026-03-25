import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

export const FavoritesEmptyState = memo(function FavoritesEmptyState({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof SymbolView>['name'];
}) {
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const muted = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.55)' : 'hsla(0, 0%, 0%, 0.45)';
  const iconBg = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.08)' : 'hsla(0, 0%, 0%, 0.05)';

  return (
    <View style={styles.wrap} testID='favorites-empty'>
      <View style={{top:-vs(80),alignItems:'center',justifyContent:'center'}}>
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        <SymbolView name={icon} size={s(28)} tintColor={muted} />
      </View>
      <Typography variant='t' weight='bold' style={[styles.title, { color: text }]}>
        {title}
      </Typography>
      <Typography variant='caption' weight='regular' style={[styles.subtitle, { color: muted }]}>
        {subtitle}
      </Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(24),
    overflow: 'hidden',
    position: 'relative',
  },
  iconWrap: {
    width: s(72),
    height: vs(72),
    borderRadius: ms(18),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(18),
  },
  title: {
    textAlign: 'center',
    marginBottom: vs(8),
  },
  subtitle: {
    textAlign: 'center',
  },
});

