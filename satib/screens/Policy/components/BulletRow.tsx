import { Typography } from '@/components/Typography';
import { memo } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

export const BulletRow = memo(function BulletRow({ text }: { text: string; }) {
  return (
    <View style={styles.bulletRow}>
      <Typography weight='regular' style={styles.bulletDot}>
        •
      </Typography>
      <Typography weight='regular' style={styles.bulletText}>
        {text}
      </Typography>
    </View>
  );
});
