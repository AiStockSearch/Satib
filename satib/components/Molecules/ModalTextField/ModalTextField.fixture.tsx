import React from 'react';
import { View } from 'react-native';
import { ModalTextField } from './ModalTextField';

export default {
  SingleLine: () => (
    <View style={{ padding: 16,backgroundColor:'red' }}>
    <ModalTextField
      label='Имя'
      value='Тестовый текст'
      placeholder='Введите текст'
      onChangeText={() => {}}
    />
    </View>
  ),
  SingleLineLongValue: () => (
    <View style={{ padding: 16,backgroundColor:'red' }}>
    <ModalTextField
      label='Имя'
      value='Очень длинное значение поля ввода, чтобы проверить поведение верстки и обрезки текста'
      placeholder='Введите текст'
      onChangeText={() => {}}
    />
    </View>
  ),
  TextArea: () => (
    <View style={{ padding: 16,backgroundColor:'red' }}>
          <ModalTextField
      label='Комментарий'
      value='Описание причины жалобы'
      placeholder='Опишите причину'
      onChangeText={() => {}}
      multiline
      numberOfLines={5}
      maxLength={1000}
    />
    </View>
  ),
  TextAreaPlaceholderOnly: () => (
    <View style={{ padding: 16,backgroundColor:'red' }}>
    <ModalTextField
      label='Комментарий'
      value=''
      placeholder='Опишите причину'
      onChangeText={() => {}}
      multiline
      numberOfLines={5}
      maxLength={1000}
    />
    </View>
  ),
};
