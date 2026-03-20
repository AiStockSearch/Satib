import React from 'react';

import { OurCompanyContent } from './components/OurCompanyContent';
import type { OurCompanyHandlers, OurCompanyViewModel } from './OurCompany.types';

export type OurCompanyViewProps = {
  vm: OurCompanyViewModel;
} & OurCompanyHandlers;

export function OurCompanyView(props: OurCompanyViewProps) {
  return <OurCompanyContent {...props} />;
}
