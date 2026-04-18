import MainApp from './App.main';
import CosmosApp from './App.cosmos';

const isCosmosEnabled = true;

const App = isCosmosEnabled
  ? CosmosApp
  : MainApp;

export default App;
