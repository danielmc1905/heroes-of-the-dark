import { useRef, useCallback, useEffect } from 'react';
import { GameState, GameStatus } from '../game/types';
import { GameLoop } from '../game/engine/GameLoop';
import { useGameState } from '../state';
import { GAME_ACTIONS } from '../state/actions';

export function useGameEngine() {
  const { state, dispatch } = useGameState();
  const gameLoopRef = useRef<GameLoop | null>(null);

  const onTick = useCallback(
    (newState: GameState) => {
      dispatch({ type: GAME_ACTIONS.TICK, payload: newState });
    },
    [dispatch],
  );

  const start = useCallback(() => {
    dispatch({ type: GAME_ACTIONS.START_BATTLE });

    const runningState: GameState = { ...state, status: GameStatus.Running };
    const loop = new GameLoop(runningState, onTick);
    gameLoopRef.current = loop;
    loop.start();
  }, [state, dispatch, onTick]);

  const pause = useCallback(() => {
    dispatch({ type: GAME_ACTIONS.PAUSE_BATTLE });
    gameLoopRef.current?.stop();
  }, [dispatch]);

  const resume = useCallback(() => {
    dispatch({ type: GAME_ACTIONS.RESUME_BATTLE });
    if (gameLoopRef.current) {
      gameLoopRef.current.updateState({ ...state, status: GameStatus.Running });
      gameLoopRef.current.start();
    }
  }, [state, dispatch]);

  const reset = useCallback(() => {
    gameLoopRef.current?.stop();
    gameLoopRef.current = null;
    dispatch({ type: GAME_ACTIONS.RESET });
  }, [dispatch]);

  const removeFloating = useCallback(
    (id: string) => {
      dispatch({ type: GAME_ACTIONS.REMOVE_FLOATING_NUMBER, payload: id });
    },
    [dispatch],
  );

  // Keep the game loop in sync with React state
  useEffect(() => {
    if (gameLoopRef.current && state.status === GameStatus.Running) {
      gameLoopRef.current.updateState(state);
    }
  }, [state]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      gameLoopRef.current?.stop();
    };
  }, []);

  return { state, start, pause, resume, reset, removeFloating };
}
