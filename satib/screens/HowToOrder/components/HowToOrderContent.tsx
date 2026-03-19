import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { NotFoundFooter } from '@/screens/NotFound/components/NotFoundFooter';
import { vs } from '@/utils/scale';

import { IMPORTANT_BULLETS, STEP_CARDS } from './HowToOrder.data';
import { HowToOrderHeader } from '@/components/AppHeader';
import { HowToOrderStepSection } from './HowToOrderStepSection';
import { HowToOrderSupportCard } from './HowToOrderSupportCard';
import { InfoNote } from './InfoNote';

type HowToOrderContentProps = {
  title: string;
  supportTitle: string;
  supportDescription: string;
  supportButtonLabel: string;
  onPressBack: () => void;
};
export type { HowToOrderContentProps };

export function HowToOrderContent(props: HowToOrderContentProps) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HowToOrderHeader title={props.title} onPressBack={props.onPressBack} />

      <InfoNote text='На нашем сайте нет корзины и автоматической системы оформления заказа. Чтобы приобрести товар, вам нужно связаться с продавцом напрямую и договориться обо всех деталях. Ниже мы подробно объясним, как это сделать.' />

      {STEP_CARDS.map((card) => (
        <HowToOrderStepSection key={card.title} title={card.title} description={card.description} bullets={card.bullets} />
      ))}

      <HowToOrderStepSection title='5. Важные моменты' bullets={IMPORTANT_BULLETS} />

      <InfoNote text='Свяжитесь с продавцом, уточните все детали и только после этого совершайте покупку. Это поможет избежать недоразумений и получить товар в лучшем виде.' />

      <HowToOrderSupportCard title={props.supportTitle} description={props.supportDescription} buttonLabel={props.supportButtonLabel} />

      <NotFoundFooter />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    paddingTop: vs(44),
  },
});
