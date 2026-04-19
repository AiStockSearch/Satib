import { Typography } from '@/components/Typography';
import { memo } from 'react';
import { View } from 'react-native';
import { BulletRow } from './BulletRow';
import { styles } from './styles';

export const PolicySection = memo(function PolicySection({
  heading, paragraphs, bullets,
}: {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}) {
  return (
    <View style={styles.section}>
      <Typography variant='h1' weight='semibold' style={styles.sectionHeading}>
        {heading}
      </Typography>
      {paragraphs?.map((p, idx) => (
        <Typography key={`${heading}-${idx}`} variant='body' weight='regular' style={styles.paragraph}>
          {p}
        </Typography>
      ))}
      {bullets?.map((b, idx) => <BulletRow key={`${heading}-b-${idx}`} text={b} />)}
    </View>
  );
});
