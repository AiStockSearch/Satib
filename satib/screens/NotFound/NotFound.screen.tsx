import React from 'react';

import { NotFoundContent, type NotFoundContentProps } from './components/NotFoundContent';

export type NotFoundViewProps = NotFoundContentProps;

export function NotFoundView(props: NotFoundViewProps) {
  return <NotFoundContent {...props} />;
}

