import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';

import { ModalWrapper } from './wrapper.modal';

function CenteredCard({ text }: { text: string }) {
  return (
    <View style={styles.compactCard}>
      <Typography weight='bold'>{text}</Typography>
    </View>
  );
}

export default {
  CenteredCompact: () => (
    <ModalWrapper visible withCenter onClose={() => {}}>
      <CenteredCard text='Компактный centered контент без растяжения' />
    </ModalWrapper>
  ),
  CenteredLongScrollable: () => (
    <ModalWrapper visible withCenter  useScrollView onClose={() => {}}>
      <View style={styles.longContent}>
        <ScrollView contentContainerStyle={styles.longContentContainer}>
        {Array.from({ length: 200 }).map((_, index) => (
          <Typography key={`centered-line-${index}`} weight='regular'>
            {`Длинный centered контент — строка ${index + 1}`}
          </Typography>
        ))}
        </ScrollView>
      </View>
    </ModalWrapper>
  ),
};

const styles = StyleSheet.create({
  longContentContainer: {
    gap: 8,
  },
  compactCard: {
    width: '100%',
    gap: 12,
  },
  longContent: {
    width: '100%',
    gap: 8,
  },
});
