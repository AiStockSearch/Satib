/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { ConditionSegmentedControl } from './ConditionSegmentedControl';

const labels = { any: 'Любое', new: 'Новое', used: 'Б/у' };

export default {
  Any: () => (
    <ConditionSegmentedControl value='any' labels={labels} onChange={() => undefined} />
  ),
  New: () => (
    <ConditionSegmentedControl value='new' labels={labels} onChange={() => undefined} />
  ),
  Used: () => (
    <ConditionSegmentedControl value='used' labels={labels} onChange={() => undefined} />
  ),
};
