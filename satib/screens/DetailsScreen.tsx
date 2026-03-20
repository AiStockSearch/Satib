import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useLingui } from '@lingui/react';
import { Trans, t } from '@lingui/macro';

import { Text, View } from '@/components/Themed';
import type { AppStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export function DetailsScreen({ navigation, route }: Props) {
  const { itemId, title } = route.params;

  const { i18n } = useLingui();
  const defaultItemTitlePrefix = i18n._(t`Элемент`);
  const updatedAtPrefix = i18n._(t`Обновлено в`);
  const itemIdLabel = i18n._(t`itemId:`);
  const titleLabel = i18n._(t`title:`);
  const notSetTitleLabel = i18n._(t`(не задан)`);

  useEffect(() => {
    navigation.setOptions({
      title: title ?? `${defaultItemTitlePrefix} ${itemId}`,
    });
  }, [defaultItemTitlePrefix, itemId, navigation, title]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Детали</Trans>
      </Text>

      <Text style={styles.row}>
        {itemIdLabel} {itemId}
      </Text>
      <Text style={styles.row}>
        {titleLabel} {title ?? notSetTitleLabel}
      </Text>

      <Pressable
        accessibilityRole='button'
        style={styles.button}
        onPress={() =>
          navigation.setParams({
            title: `${updatedAtPrefix} ${new Date().toLocaleTimeString()}`,
          })
        }
      >
        <Text style={styles.buttonText}>
          <Trans>setParams: обновить title</Trans>
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: ms(22),
    fontWeight: '700',
    marginBottom: vs(12),
  },
  row: {
    marginBottom: vs(6),
  },
  button: {
    borderRadius: ms(10),
    paddingHorizontal: s(16),
    paddingVertical: vs(12),
    backgroundColor: '#2e78b7',
    marginTop: vs(16),
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
