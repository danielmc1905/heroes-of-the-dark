import React, { useRef, useEffect, useState } from 'react';
import { GameState, GameStatus } from '../../game/types';
import { TurnOrderBar, DamageMeter } from '../ui';
import { BattleControls } from './BattleControls';
import { GameOverOverlay } from './GameOverOverlay';
import { BattleBackground } from './BattleBackground';
import { ParticleSystem } from './ParticleSystem';
import { BattleField } from './BattleField';

interface BattleSceneProps {
  state: GameState;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onRemoveFloating: (id: string) => void;
}

export const BattleScene: React.FC<BattleSceneProps> = ({ state, onStart, onPause, onResume, onReset, onRemoveFloating }) => {
  const { heroes, boss, status, combatLog, floatingNumbers, currentActorId, currentAction, turn, turnOrder, turnIndex } = state;

  // Track elapsed time for DPS calculation
  const startTimeRef = useRef<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (status === GameStatus.Running && !startTimeRef.current) {
      startTimeRef.current = Date.now();
    }
    if (status === GameStatus.Running) {
      const timer = setInterval(() => {
        if (startTimeRef.current) {
          setElapsed(Math.floor((Date.now() - startTimeRef.current) / 1000));
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [status]);

  useEffect(() => {
    if (status === GameStatus.NotStarted) {
      startTimeRef.current = null;
      setElapsed(0);
    }
  }, [status]);

  return (
    <div className={`battle-scene ${state.phaseTransitioning ? 'screen-shake' : ''}`}>
      <BattleBackground phase={boss.phase} />
      <ParticleSystem phase={boss.phase} />

      {/* Header bar - turn counter + turn order */}
      <div className="battle-header">
        <span className="turn-counter">Turn {turn}</span>
        <TurnOrderBar heroes={heroes} boss={boss} turnOrder={turnOrder} turnIndex={turnIndex} currentActorId={currentActorId} />
      </div>

      {/* Isometric battlefield */}
      <div className="battle-main">
        <BattleField
          heroes={heroes}
          boss={boss}
          currentActorId={currentActorId}
          currentAction={currentAction}
          floatingNumbers={floatingNumbers}
          onRemoveFloating={onRemoveFloating}
        />
      </div>

      {/* Bottom-right: controls */}
      <div className="battle-controls-corner">
        <BattleControls status={status} onStart={onStart} onPause={onPause} onResume={onResume} onReset={onReset} />
      </div>

      {/* Bottom-left: WoW-style damage recount */}
      <div className="battle-meter-corner">
        <DamageMeter entries={combatLog} heroes={heroes} boss={boss} elapsed={elapsed} />
      </div>

      {(status === GameStatus.Victory || status === GameStatus.Defeat) && (
        <GameOverOverlay status={status} turn={turn} onReset={onReset} />
      )}
    </div>
  );
};
