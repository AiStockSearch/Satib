import React, { useCallback, useMemo, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { vs } from '@/utils/scale';
import { CtaButton } from '@/components/Molecules/CtaButton';

import { AppTextField } from './AppTextField';
import type { AppTextFieldHandle } from './AppTextField.types';
import { useTextFieldAutoScroll } from './useTextFieldAutoScroll';
import { useZodTextFieldForm } from './useZodTextFieldForm';

type Item = { id: string; label: string; placeholder?: string };

const DATA: Item[] = [
  { id: 'a', label: 'Имя', placeholder: 'Ваше имя' },
  { id: 'b', label: 'Фамилия', placeholder: 'Ваша фамилия' },
  { id: 'c', label: 'Email', placeholder: 'user@example.com' },
  { id: 'd', label: 'Город', placeholder: 'Город' },
  { id: 'e', label: 'Улица', placeholder: 'Улица' },
  { id: 'f', label: 'Дом', placeholder: 'Дом' },
  { id: 'g', label: 'Квартира', placeholder: 'Квартира' },
  { id: 'h', label: 'Индекс', placeholder: '000000' },
  { id: 'i', label: 'Компания', placeholder: 'Компания' },
  { id: 'j', label: 'Комментарий', placeholder: 'Комментарий' },
];

export function AppTextFieldFlatListDemo({
  testID = 'flatlist-demo',
  listRefOverride,
}: {
  testID?: string;
  listRefOverride?: { scrollToIndex: (p: any) => void };
}) {
  const listRef = useRef<FlatList<Item>>(null);
  const focusRefs = useRef<Record<string, AppTextFieldHandle | null>>({});
  const orderedIds = useMemo(() => DATA.map((x) => x.id), []);
  const schema = useMemo(() => {
    const shape = Object.fromEntries(
      orderedIds.map((id) => [id, z.string().trim().min(1, 'Обязательное поле для заполнения')]),
    );
    return z.object(shape as any) as z.ZodType<Record<string, string>>;
  }, [orderedIds]);

  const form = useZodTextFieldForm<Record<string, string>>({
    initialValues: Object.fromEntries(orderedIds.map((id) => [id, ''])) as Record<string, string>,
    schema,
    errorMode: 'onSubmit',
  });

  const getList = useCallback(() => {
    return (listRefOverride as any) ?? (listRef.current as any);
  }, [listRefOverride]);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'flatList',
      scrollToIndex: (p) => getList()?.scrollToIndex?.(p),
    },
    viewPosition: 0.25,
  });

  const focusNext = useCallback((index: number) => {
    const next = DATA[index + 1];
    if (!next) return;
    focusRefs.current[next.id]?.focus();
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: Item; index: number }) => {
      autoScroll.registerField(item.id, { mode: 'flatList', itemIndex: index });
      return (
        <View style={styles.row}>
          <AppTextField
            ref={(h) => {
              focusRefs.current[item.id] = h;
            }}
            {...form.getTextFieldProps(item.id as any, {
              label: item.label,
              placeholder: item.placeholder,
              testID: `${testID}.${item.id}`,
            })}
            onFocus={() => autoScroll.onFieldFocus(item.id)}
            onSubmitEditing={() => focusNext(index)}
            inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
          />
        </View>
      );
    },
    [autoScroll, focusNext, form, testID],
  );

  const contentStyle = useMemo(() => styles.content, []);

  return (
    <View style={styles.wrap} testID={testID}>
      <FlatList
        ref={listRef}
        data={DATA}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={contentStyle}
        keyboardShouldPersistTaps='handled'
      />
      <View style={styles.bottomBar}>
        <CtaButton
          testID={`${testID}.submit`}
          label='Сохранить'
          onPress={() => {
            const r = form.submit();
            if (r.ok) return;
            const first = orderedIds.find((id) => Boolean((r.errors as any)[id]));
            if (!first) return;
            autoScroll.onFieldFocus(first);
            focusRefs.current[first]?.focus();
          }}
          variant='primarySolid'
          size='m'
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 96,
  },
  row: {
    marginBottom: vs(16),
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 8,
  },
});

