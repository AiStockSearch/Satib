import { StyleSheet } from 'react-native';
import { FONT_FAMILY } from '@/constants/fontFamily';
import { Text, TextProps } from './Themed';

const styles = StyleSheet.create({
  monoText: {
    fontFamily: FONT_FAMILY.spaceMono,
  },
});

export function MonoText(props: TextProps) {
  return <Text {...props} style={[props.style, styles.monoText]} />;
}
