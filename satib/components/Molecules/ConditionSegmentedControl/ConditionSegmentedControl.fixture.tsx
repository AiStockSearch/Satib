/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { ConditionSegmentedControl } from './ConditionSegmentedControl';

const labels = { any: 'Любое', new: 'Новое', used: 'Б/у' };

const longLabels = {
  any: 'Любое состояние',
  new: 'Только новые',
  used: 'Б/у и восстановленные',
};

export default {
  Any: () => <ConditionSegmentedControl value='any' labels={labels} onChange={() => undefined} />,
  New: () => <ConditionSegmentedControl value='new' labels={labels} onChange={() => undefined} />,
  Used: () => <ConditionSegmentedControl value='used' labels={labels} onChange={() => undefined} />,
  LongLabelsAny: () => (
    <View style={{ paddingHorizontal: 8 }}>
      <ConditionSegmentedControl value='any' labels={longLabels} onChange={() => undefined} />
    </View>
  ),
  LongLabelsUsed: () => (
    <View style={{ paddingHorizontal: 8 }}>
      <ConditionSegmentedControl value='used' labels={longLabels} onChange={() => undefined} />
    </View>
  ),
};
