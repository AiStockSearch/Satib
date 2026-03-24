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

const pad = { paddingHorizontal: 16 };

export default {
  Interactive: () => <Stateful />,
  EmptyInputs: () => (
    <View style={pad}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice=''
        maxPrice=''
        onSetMinPrice={() => undefined}
        onSetMaxPrice={() => undefined}
      />
    </View>
  ),
  MinFilled: () => (
    <View style={pad}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice='10 000'
        maxPrice=''
        onSetMinPrice={() => undefined}
        onSetMaxPrice={() => undefined}
      />
    </View>
  ),
  MaxFilled: () => (
    <View style={pad}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice=''
        maxPrice='500 000'
        onSetMinPrice={() => undefined}
        onSetMaxPrice={() => undefined}
      />
    </View>
  ),
  BothFilled: () => (
    <View style={pad}>
      <PriceFilterBlock
        label='Цена, сум'
        minPrice='50 000'
        maxPrice='1 200 000'
        onSetMinPrice={() => undefined}
        onSetMaxPrice={() => undefined}
      />
    </View>
  ),
};
