import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppTextField } from './AppTextField';
import { AppTextFieldFocusChainDemo } from './AppTextFieldFocusChainDemo';
import { AppTextFieldFlatListDemo } from './AppTextFieldFlatListDemo';
import { AppTextFieldScrollViewDemo } from './AppTextFieldScrollViewDemo';
import { AppTextFieldSectionListDemo } from './AppTextFieldSectionListDemo';
import { AppTextFieldZodValidationDemo } from './AppTextFieldZodValidationDemo';

const styles = StyleSheet.create({
  wrap: {
    padding: 16,
  },
  sectionListWrap: {
    flex: 1,
  },
});

export default {
  Placeholder: () => {
    const [value, setValue] = useState('');
    return (
      <View style={styles.wrap}>
        <AppTextField label='Имя' value={value} onChangeText={setValue} placeholder='Ваше имя' />
      </View>
    );
  },
  Value: () => {
    const [value, setValue] = useState('Виктор Андреев');
    return (
      <View style={styles.wrap}>
        <AppTextField label='Имя' value={value} onChangeText={setValue} />
      </View>
    );
  },
  Active: () => {
    const [value, setValue] = useState('Виктор');
    return (
      <View style={styles.wrap}>
        <AppTextField label='Имя' value={value} onChangeText={setValue} />
      </View>
    );
  },
  Success: () => {
    const [value, setValue] = useState('Виктор Андреев');
    return (
      <View style={styles.wrap}>
        <AppTextField label='Имя' value={value} onChangeText={setValue} status='success' />
      </View>
    );
  },
  Error: () => {
    const [value, setValue] = useState('');
    return (
      <View style={styles.wrap}>
        <AppTextField
          label='Имя'
          value={value}
          onChangeText={setValue}
          placeholder='Ваше имя'
          status='error'
          errorText='Обязательное поле для заполнения'
        />
      </View>
    );
  },
  Disabled: () => {
    const [value, setValue] = useState('Виктор Андреев');
    return (
      <View style={styles.wrap}>
        <AppTextField label='Имя' value={value} onChangeText={setValue} editable={false} />
      </View>
    );
  },
  FocusChain: () => {
    return (
      <View style={styles.wrap}>
        <AppTextFieldFocusChainDemo autoFocusFirst />
      </View>
    );
  },
  SectionList10: () => {
    return (
      <View style={styles.sectionListWrap}>
        <AppTextFieldSectionListDemo />
      </View>
    );
  },
  FlatList10: () => {
    return (
      <View style={styles.sectionListWrap}>
        <AppTextFieldFlatListDemo />
      </View>
    );
  },
  ScrollView: () => {
    return (
      <View style={styles.sectionListWrap}>
        <AppTextFieldScrollViewDemo />
      </View>
    );
  },
  ZodValidation: () => {
    return <AppTextFieldZodValidationDemo />;
  },
};

