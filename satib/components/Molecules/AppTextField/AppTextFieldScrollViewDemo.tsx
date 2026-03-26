import React, { useCallback, useMemo, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { vs } from '@/utils/scale';
import { CtaButton } from '@/components/Molecules/CtaButton';

import { AppTextField } from './AppTextField';
import type { AppTextFieldHandle } from './AppTextField.types';
import { useTextFieldAutoScroll } from './useTextFieldAutoScroll';
import { useZodTextFieldForm } from './useZodTextFieldForm';

type Item = { id: string; label: string; placeholder?: string };

const DATA: Item[] = [
  { id: 'name', label: 'Имя', placeholder: 'Ваше имя' },
  { id: 'surname', label: 'Фамилия', placeholder: 'Ваша фамилия' },
  { id: 'email', label: 'Email', placeholder: 'user@example.com' },
  { id: 'city', label: 'Город', placeholder: 'Город' },
  { id: 'street', label: 'Улица', placeholder: 'Улица' },
  { id: 'comment', label: 'Комментарий', placeholder: 'Комментарий' },
];

export function AppTextFieldScrollViewDemo({
  testID = 'scrollview-demo',
  scrollRefOverride,
}: {
  testID?: string;
  scrollRefOverride?: { scrollTo: (p: any) => void };
}) {
  const scrollRef = useRef<ScrollView>(null);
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

  const getScroll = useCallback(() => {
    return (scrollRefOverride as any) ?? (scrollRef.current as any);
  }, [scrollRefOverride]);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'scrollView',
      scrollTo: (p) => getScroll()?.scrollTo?.(p),
    },
  });

  const focusNext = useCallback((index: number) => {
    const next = DATA[index + 1];
    if (!next) return;
    focusRefs.current[next.id]?.focus();
  }, []);

  return (
    <View style={styles.wrap} testID={testID}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps='handled'
      >
        {DATA.map((item, index) => {
          return (
            <View
              key={item.id}
              style={styles.row}
              onLayout={(e) => {
                autoScroll.registerField(item.id, { mode: 'scrollView', y: e.nativeEvent.layout.y });
              }}
            >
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
        })}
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  row: {
    marginBottom: vs(16),
  },
  bottomBar: {
    paddingBottom: 18,
    paddingTop: 8,
  },
});

