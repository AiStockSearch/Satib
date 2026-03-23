import React from 'react';

import { SmoothToggleSwitch } from './SmoothToggleSwitch';

export default {
  Off: () => <SmoothToggleSwitch value={false} onValueChange={() => undefined} />,
  On: () => <SmoothToggleSwitch value onValueChange={() => undefined} />,
  Disabled: () => <SmoothToggleSwitch value={false} onValueChange={() => undefined} disabled />,
};

