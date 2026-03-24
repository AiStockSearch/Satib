/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SymbolStatInline } from './SymbolStatInline';

const icon = `<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
<circle cx="9" cy="9" r="7" stroke="#969DA3" stroke-width="1.25" fill="none"/>
</svg>`;

export default {
  Default: () => <SymbolStatInline icon={icon} value='42' />,
};
