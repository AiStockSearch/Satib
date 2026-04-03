import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { LegalFooter } from '@/components/Organisms/LegalFooter/LegalFooter';
import { vs } from '@/utils/scale';

import { IMPORTANT_BULLETS, STEP_CARDS } from './HowToOrder.data';
import { HowToOrderHeader } from '@/wrapper/AppHeader';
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
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () => StyleSheet.create({ page: { backgroundColor: colors.staticInfoScreenCanvas } }),
    [colors.staticInfoScreenCanvas]
  );
  return (
    <ScrollView style={[styles.page, themed.page]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HowToOrderHeader title={props.title} onPressBack={props.onPressBack} />

      <InfoNote text='На нашем сайте нет корзины и автоматической системы оформления заказа. Чтобы приобрести товар, вам нужно связаться с продавцом напрямую и договориться обо всех деталях. Ниже мы подробно объясним, как это сделать.' />

      {STEP_CARDS.map((card) => (
        <HowToOrderStepSection key={card.title} title={card.title} description={card.description} bullets={card.bullets} />
      ))}

      <HowToOrderStepSection title='5. Важные моменты' bullets={IMPORTANT_BULLETS} />

      <InfoNote text='Свяжитесь с продавцом, уточните все детали и только после этого совершайте покупку. Это поможет избежать недоразумений и получить товар в лучшем виде.' />

      <HowToOrderSupportCard title={props.supportTitle} description={props.supportDescription} buttonLabel={props.supportButtonLabel} />

      <LegalFooter />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    paddingTop: vs(44),
  },
});
