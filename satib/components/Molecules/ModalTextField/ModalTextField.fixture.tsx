import React from 'react';
import { ModalTextField } from './ModalTextField';

export default {
  SingleLine: () => (
    <ModalTextField
      label='Имя'
      value='Тестовый текст'
      placeholder='Введите текст'
      onChangeText={() => {}}
    />
  ),
  SingleLineLongValue: () => (
    <ModalTextField
      label='Имя'
      value='Очень длинное значение поля ввода, чтобы проверить поведение верстки и обрезки текста'
      placeholder='Введите текст'
      onChangeText={() => {}}
    />
  ),
  TextArea: () => (
    <ModalTextField
      label='Комментарий'
      value='Описание причины жалобы'
      placeholder='Опишите причину'
      onChangeText={() => {}}
      multiline
      numberOfLines={5}
      maxLength={1000}
    />
  ),
  TextAreaPlaceholderOnly: () => (
    <ModalTextField
      label='Комментарий'
      value=''
      placeholder='Опишите причину'
      onChangeText={() => {}}
      multiline
      numberOfLines={5}
      maxLength={1000}
    />
  ),
};
