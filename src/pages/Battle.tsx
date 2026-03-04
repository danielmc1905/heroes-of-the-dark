import React from 'react';
import { BattleScene } from '../components/battle';
import { useGameEngine } from '../hooks';

const Battle: React.FC = () => {
  const { state, start, pause, resume, reset, removeFloating } = useGameEngine();

  return (
    <div className="game-container">
      <BattleScene
        state={state}
        onStart={start}
        onPause={pause}
        onResume={resume}
        onReset={reset}
        onRemoveFloating={removeFloating}
      />
    </div>
  );
};

export default Battle;
