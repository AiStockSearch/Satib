import MainApp from './App.main';
import CosmosApp from './App.cosmos';
import { YamapInstance } from 'react-native-yamap-plus';

YamapInstance.init(process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '66259b9a-0bdf-4f16-85d7-5c64dbf600ef');
const isCosmosEnabled = false;

const App = isCosmosEnabled
  ? CosmosApp
  : MainApp;

export default App;
