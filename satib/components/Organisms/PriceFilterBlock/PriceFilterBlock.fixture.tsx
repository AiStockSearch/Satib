/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';
import { View } from 'react-native';
import { PriceFilterBlock } from './PriceFilterBlock';

function Stateful() {
  const [minPrice, setMinPrice] = useState('0');
  const [maxPrice, setMaxPrice] = useState('1000000');
  return (
    <View style={{ paddingHorizontal: 16 }}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice={minPrice}
        maxPrice={maxPrice}
        onSetMinPrice={setMinPrice}
        onSetMaxPrice={setMaxPrice}
      />
    </View>
  );
}

export default {
  Interactive: () => <Stateful />,
  EmptyInputs: () => (
    <View style={{ paddingHorizontal: 16 }}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice=''
        maxPrice=''
        onSetMinPrice={() => undefined}
        onSetMaxPrice={() => undefined}
      />
    </View>
  ),
};
