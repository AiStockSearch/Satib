import React from 'react';

import { TypographyProbe } from './index';

export default {
  InterRegular: () => <TypographyProbe family='inter' weight='regular' italic={false} />,
  InterLightItalic: () => <TypographyProbe family='inter' weight='light' italic />,
  InterDisplaySemiBold: () => (
    <TypographyProbe family='interDisplay' weight='semibold' italic={false} />
  ),
  MonoRegular: () => <TypographyProbe family='mono' weight='regular' italic={false} />,
  MonoBoldItalic: () => <TypographyProbe family='mono' weight='bold' italic />,
};
