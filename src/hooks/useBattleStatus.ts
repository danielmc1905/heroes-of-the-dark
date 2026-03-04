import { useMemo } from 'react';
import { GameState, GameStatus } from '../game/types';

export function useBattleStatus(state: GameState) {
  const isRunning = state.status === GameStatus.Running;
  const isPaused = state.status === GameStatus.Paused;
  const isGameOver = state.status === GameStatus.Victory || state.status === GameStatus.Defeat;
  const isNotStarted = state.status === GameStatus.NotStarted;

  const aliveHeroes = useMemo(() => state.heroes.filter(h => h.isAlive).length, [state.heroes]);
  const bossHPPercent = useMemo(
    () => Math.round((state.boss.stats.currentHP / state.boss.stats.maxHP) * 100),
    [state.boss.stats.currentHP, state.boss.stats.maxHP],
  );

  return { isRunning, isPaused, isGameOver, isNotStarted, aliveHeroes, bossHPPercent };
}
