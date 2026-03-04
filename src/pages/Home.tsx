import React from 'react';
import { useHistory } from 'react-router-dom';

const Home: React.FC = () => {
  const history = useHistory();

  return (
    <div className="game-container">
      <div className="title-screen">
        <div className="title-screen-content">
          <h1 className="title-text title-text--lg">Heroes of the Dark</h1>
          <p className="title-subtitle">Vanquish the Dread Sovereign</p>
          <button
            className="btn-battle btn-battle--start"
            onClick={() => history.push('/battle')}
          >
            Start Battle
          </button>
          <div className="title-heroes-preview">
            <span className="title-hero-dot" style={{ background: '#d4920a' }} title="Gorath" />
            <span className="title-hero-dot" style={{ background: '#d4af37' }} title="Sylara" />
            <span className="title-hero-dot" style={{ background: '#c41e1e' }} title="Vex" />
            <span className="title-hero-dot" style={{ background: '#00d4d4' }} title="Nimara" />
            <span className="title-hero-dot" style={{ background: '#2ecc40' }} title="Shade" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
