import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

type InfoNoteProps = {
  text: string;
};

export function InfoNote({ text }: InfoNoteProps) {
  return (
    <View style={styles.noteContainer}>
      <View style={styles.noteAccent} />
      <Typography variant='caption' family='inter' weight='regular' italic style={styles.noteText}>
        {text}
      </Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  noteContainer: {
    marginTop: vs(20),
    marginHorizontal: s(16),
    backgroundColor: 'rgba(110, 198, 132, 0.05)',
    flexDirection: 'row',
    paddingVertical: vs(15),
    paddingRight: s(15),
  },
  noteAccent: {
    width: s(2),
    backgroundColor: '#6ec684',
    marginRight: s(13),
  },
  noteText: {
    flex: 1,
    color: '#579867',
    lineHeight: vs(16),
  },
});
