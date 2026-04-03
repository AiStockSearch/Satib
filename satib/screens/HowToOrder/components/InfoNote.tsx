import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s, vs } from '@/utils/scale';

type InfoNoteProps = {
  text: string;
};

export function InfoNote({ text }: InfoNoteProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        container: { backgroundColor: colors.howToOrderInfoNoteWash },
        accent: { backgroundColor: colors.howToOrderInfoNoteAccent },
        text: { color: colors.howToOrderInfoNoteText },
      }),
    [colors]
  );
  return (
    <View style={[styles.noteContainer, themed.container]}>
      <View style={[styles.noteAccent, themed.accent]} />
      <Typography variant='caption' family='inter' weight='regular' italic style={[styles.noteText, themed.text]}>
        {text}
      </Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  noteContainer: {
    marginTop: vs(20),
    marginHorizontal: s(16),
    flexDirection: 'row',
    paddingVertical: vs(15),
    paddingRight: s(15),
  },
  noteAccent: {
    width: s(2),
    marginRight: s(13),
  },
  noteText: {
    flex: 1,
    lineHeight: vs(16),
  },
});
