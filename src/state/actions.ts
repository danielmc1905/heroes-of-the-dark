import { GameState, GameStatus, FloatingNumber, CombatLogEntry } from '../game/types';

// Action type constants
export const GAME_ACTIONS = {
  INITIALIZE: 'INITIALIZE',
  TICK: 'TICK',
  START_BATTLE: 'START_BATTLE',
  PAUSE_BATTLE: 'PAUSE_BATTLE',
  RESUME_BATTLE: 'RESUME_BATTLE',
  SET_GAME_STATE: 'SET_GAME_STATE',
  ADD_FLOATING_NUMBER: 'ADD_FLOATING_NUMBER',
  REMOVE_FLOATING_NUMBER: 'REMOVE_FLOATING_NUMBER',
  ADD_LOG_ENTRY: 'ADD_LOG_ENTRY',
  GAME_OVER: 'GAME_OVER',
  RESET: 'RESET',
} as const;

// Action type union
export type GameAction =
  | { type: typeof GAME_ACTIONS.INITIALIZE }
  | { type: typeof GAME_ACTIONS.TICK; payload: GameState }
  | { type: typeof GAME_ACTIONS.START_BATTLE }
  | { type: typeof GAME_ACTIONS.PAUSE_BATTLE }
  | { type: typeof GAME_ACTIONS.RESUME_BATTLE }
  | { type: typeof GAME_ACTIONS.SET_GAME_STATE; payload: Partial<GameState> }
  | { type: typeof GAME_ACTIONS.ADD_FLOATING_NUMBER; payload: FloatingNumber }
  | { type: typeof GAME_ACTIONS.REMOVE_FLOATING_NUMBER; payload: string }
  | { type: typeof GAME_ACTIONS.ADD_LOG_ENTRY; payload: CombatLogEntry }
  | { type: typeof GAME_ACTIONS.GAME_OVER; payload: GameStatus.Victory | GameStatus.Defeat }
  | { type: typeof GAME_ACTIONS.RESET };
