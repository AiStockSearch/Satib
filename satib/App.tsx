import MainApp from './App.main';
import CosmosApp from './App.cosmos';

const cosmos = true;

export default cosmos ? CosmosApp : MainApp;
