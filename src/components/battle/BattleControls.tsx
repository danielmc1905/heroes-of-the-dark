import React from 'react';
import { GameStatus } from '../../game/types';

interface BattleControlsProps {
  status: GameStatus;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
}

export const BattleControls: React.FC<BattleControlsProps> = ({ status, onStart, onPause, onResume, onReset }) => {
  return (
    <div className="battle-controls">
      {status === GameStatus.NotStarted && (
        <button className="btn-battle" onClick={onStart}>Start Battle</button>
      )}
      {status === GameStatus.Running && (
        <button className="btn-battle" onClick={onPause}>Pause</button>
      )}
      {status === GameStatus.Paused && (
        <button className="btn-battle" onClick={onResume}>Resume</button>
      )}
      {(status === GameStatus.Victory || status === GameStatus.Defeat) && (
        <button className="btn-battle" onClick={onReset}>Play Again</button>
      )}
      {status !== GameStatus.NotStarted && status !== GameStatus.Victory && status !== GameStatus.Defeat && (
        <button className="btn-battle btn-battle--crimson" onClick={onReset} style={{ marginLeft: 8 }}>Reset</button>
      )}
    </div>
  );
};
