import { GameState, GameStatus } from '../game/types';
import { createHeroes } from '../game/entities/heroes/factory';
import { createMalachar } from '../game/entities/boss/factory';
import { GameAction, GAME_ACTIONS } from './actions';

const MAX_COMBAT_LOG_ENTRIES = 100;

/**
 * Builds a fresh initial game state using the hero and boss factories.
 * Called on INITIALIZE and RESET actions to guarantee a clean slate.
 */
export function initialGameState(): GameState {
  return {
    heroes: createHeroes(),
    boss: createMalachar(),
    turn: 0,
    status: GameStatus.NotStarted,
    combatLog: [],
    floatingNumbers: [],
    currentActorId: null,
    tickSpeed: 1000,
    phaseTransitioning: false,
    currentAction: null,
    turnOrder: [],
    turnIndex: 0,
  };
}

/**
 * Root reducer for all game state transitions.
 *
 * The combat engine computes the full next state externally and dispatches it
 * via the TICK action, so most game-logic lives outside this reducer.  The
 * remaining actions handle UI-driven state changes (pause/resume, floating
 * numbers, log entries, etc.).
 */
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case GAME_ACTIONS.INITIALIZE:
      return initialGameState();

    case GAME_ACTIONS.TICK:
      return action.payload;

    case GAME_ACTIONS.START_BATTLE:
      return { ...state, status: GameStatus.Running };

    case GAME_ACTIONS.PAUSE_BATTLE:
      return { ...state, status: GameStatus.Paused };

    case GAME_ACTIONS.RESUME_BATTLE:
      return { ...state, status: GameStatus.Running };

    case GAME_ACTIONS.SET_GAME_STATE:
      return { ...state, ...action.payload };

    case GAME_ACTIONS.ADD_FLOATING_NUMBER:
      return {
        ...state,
        floatingNumbers: [...state.floatingNumbers, action.payload],
      };

    case GAME_ACTIONS.REMOVE_FLOATING_NUMBER:
      return {
        ...state,
        floatingNumbers: state.floatingNumbers.filter(
          (fn) => fn.id !== action.payload,
        ),
      };

    case GAME_ACTIONS.ADD_LOG_ENTRY:
      return {
        ...state,
        combatLog: [...state.combatLog, action.payload].slice(
          -MAX_COMBAT_LOG_ENTRIES,
        ),
      };

    case GAME_ACTIONS.GAME_OVER:
      return { ...state, status: action.payload };

    case GAME_ACTIONS.RESET:
      return initialGameState();

    default:
      return state;
  }
}
