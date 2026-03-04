import React from 'react';
import { GameStatus } from '../../game/types';

interface GameOverOverlayProps {
  status: GameStatus.Victory | GameStatus.Defeat;
  turn: number;
  onReset: () => void;
}

export const GameOverOverlay: React.FC<GameOverOverlayProps> = ({ status, turn, onReset }) => {
  const isVictory = status === GameStatus.Victory;

  return (
    <div className="game-over-overlay anim-fade-in">
      <div className="game-over-content">
        <h1 className={`title-text ${isVictory ? '' : 'title-text--defeat'}`}
            style={{ color: isVictory ? '#d4af37' : '#ff2040', fontSize: 64, textShadow: `0 0 30px ${isVictory ? '#d4af37' : '#ff2040'}` }}>
          {isVictory ? 'VICTORY' : 'DEFEAT'}
        </h1>
        <p style={{ color: '#a0a0b0', marginTop: 16 }}>
          {isVictory ? 'The Dread Sovereign has been vanquished!' : 'Your heroes have fallen to darkness...'}
        </p>
        <p style={{ color: '#808090', fontSize: 14 }}>Battle lasted {turn} turns</p>
        <button className="btn-battle" onClick={onReset} style={{ marginTop: 24 }}>
          Play Again
        </button>
      </div>
    </div>
  );
};
