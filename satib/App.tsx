import MainApp from './App.main';

const isCosmosEnabled = __DEV__ && process.env.EXPO_PUBLIC_COSMOS === '1';

const App = isCosmosEnabled
  ? // Cosmos entry should be loaded lazily only when explicitly enabled.
    // This keeps production EAS bundle independent from cosmos-only imports.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    require('./App.cosmos').default
  : MainApp;

export default App;
