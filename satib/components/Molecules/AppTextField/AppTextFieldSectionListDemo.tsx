import React, { useCallback, useMemo, useRef } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { vs } from '@/utils/scale';
import { CtaButton } from '@/components/Molecules/CtaButton';

import { AppTextField } from './AppTextField';
import type { AppTextFieldHandle } from './AppTextField.types';
import { useTextFieldAutoScroll } from './useTextFieldAutoScroll';
import { useZodTextFieldForm } from './useZodTextFieldForm';

type Item = { id: string; label: string; placeholder?: string };
type Section = { title: string; data: Item[] };

function buildSections(): Section[] {
  const personal: Item[] = [
    { id: 'firstName', label: 'Имя', placeholder: 'Ваше имя' },
    { id: 'lastName', label: 'Фамилия', placeholder: 'Ваша фамилия' },
    { id: 'middleName', label: 'Отчество', placeholder: 'Ваше отчество' },
    { id: 'city', label: 'Город', placeholder: 'Город' },
    { id: 'street', label: 'Улица', placeholder: 'Улица' },
  ];
  const extra: Item[] = [
    { id: 'house', label: 'Дом', placeholder: 'Дом' },
    { id: 'apartment', label: 'Квартира', placeholder: 'Квартира' },
    { id: 'zip', label: 'Индекс', placeholder: '000000' },
    { id: 'comment', label: 'Комментарий', placeholder: 'Комментарий' },
    { id: 'company', label: 'Компания', placeholder: 'Компания' },
  ];
  return [
    { title: 'Личные данные', data: personal },
    { title: 'Дополнительно', data: extra },
  ];
}

export function AppTextFieldSectionListDemo({
  testID = 'sectionlist-demo',
  listRefOverride,
}: {
  testID?: string;
  listRefOverride?: { scrollToLocation: (p: any) => void };
}) {
  const sections = useMemo(() => buildSections(), []);
  const orderedIds = useMemo(() => sections.flatMap((s) => s.data.map((i) => i.id)), [sections]);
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

  const listRef = useRef<SectionList<Item, Section>>(null);
  const focusRefs = useRef<Record<string, AppTextFieldHandle | null>>({});

  const getList = useCallback(() => {
    return (listRefOverride as any) ?? (listRef.current as any);
  }, [listRefOverride]);

  const autoScroll = useTextFieldAutoScroll({
    scroller: {
      mode: 'sectionList',
      scrollToLocation: (p) => getList()?.scrollToLocation?.(p),
    },
    viewPosition: 0.25,
  });

  const focusNext = useCallback(
    (sectionIndex: number, itemIndex: number) => {
      const nextItem = sections[sectionIndex]?.data[itemIndex + 1];
      const nextSection = sections[sectionIndex + 1];
      const resolved = nextItem ?? nextSection?.data[0];
      if (!resolved) {
        return;
      }
      focusRefs.current[resolved.id]?.focus();
    },
    [sections],
  );

  const renderItem = useCallback(
    ({ item, index, section }: { item: Item; index: number; section: Section }) => {
      const sectionIndex = sections.findIndex((s) => s.title === section.title);
      autoScroll.registerField(item.id, { mode: 'sectionList', sectionIndex, itemIndex: index });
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
            onSubmitEditing={() => focusNext(sectionIndex, index)}
            inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
          />
        </View>
      );
    },
    [autoScroll, focusNext, form, sections, testID],
  );

  const onPressSubmit = useCallback(() => {
    const r = form.submit();
    if (r.ok) return;
    const first = orderedIds.find((id) => Boolean((r.errors as any)[id]));
    if (!first) return;
    autoScroll.onFieldFocus(first);
    focusRefs.current[first]?.focus();
  }, [autoScroll, form, orderedIds]);

  return (
    <View style={styles.wrap} testID={testID}>
      <SectionList
        ref={listRef}
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={() => <View style={styles.sectionHeaderGap} />}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps='handled'
      />
      <View style={styles.bottomBar}>
        <CtaButton testID={`${testID}.submit`} label='Сохранить' onPress={onPressSubmit} variant='primarySolid' size='m' />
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
  sectionHeaderGap: {
    height: vs(12),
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

