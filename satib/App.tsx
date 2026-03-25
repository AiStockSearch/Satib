import MainApp from './App.main';
import CosmosApp from './App.cosmos';

const cosmos = false;

export default cosmos ? CosmosApp : MainApp;
