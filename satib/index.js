import { registerRootComponent } from 'expo';

import App from './App';

if (__DEV__ && process.env.EXPO_PUBLIC_COSMOS !== '1') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('./devtools/reactotron');
}

registerRootComponent(App);
