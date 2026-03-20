import React from 'react';

import type { AboutHandlers, AboutViewModel } from './About.types';
import { AboutContent } from './components/AboutContent';

export type AboutViewProps = {
  vm: AboutViewModel;
} & AboutHandlers;

export function AboutView(props: AboutViewProps) {
  return <AboutContent {...props} />;
}

