import { Redirect, Route, Switch } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import Battle from './pages/Battle';
import { GameProvider } from './state';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';

/* Theme variables */
import './theme/variables.css';

/* Game styles */
import './styles/darkTheme.css';
import './styles/animations.css';
import './styles/typography.css';

setupIonicReact({ mode: 'md' });

const App: React.FC = () => (
  <IonApp>
    <GameProvider>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/battle">
            <Battle />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </GameProvider>
  </IonApp>
);

export default App;
