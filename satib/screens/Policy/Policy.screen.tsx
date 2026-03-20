import React from 'react';

import type { PolicyHandlers, PolicyViewModel } from './Policy.types';
import { PolicyContent } from './components/PolicyContent';

export type PolicyViewProps = {
  vm: PolicyViewModel;
} & PolicyHandlers;

export function PolicyView(props: PolicyViewProps) {
  return <PolicyContent {...props} />;
}

