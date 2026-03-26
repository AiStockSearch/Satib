import Reactotron from 'reactotron-react-native';

type DevConsole = typeof console & { tron?: typeof Reactotron };

function attachToConsole(tron: typeof Reactotron) {
  (console as DevConsole).tron = tron;
}

// Reactotron is dev-only. This file is loaded via `require` behind `__DEV__`.
const tron = Reactotron.configure({ name: 'satib' }).useReactNative({}).connect();

attachToConsole(tron);

// Handy default: start with a clean slate on reload.
tron.clear?.();

export default tron;

