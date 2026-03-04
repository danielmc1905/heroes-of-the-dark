import { GameState, GameStatus } from '../types';
import { CombatManager } from './CombatManager';

export type GameTickCallback = (newState: GameState) => void;

export class GameLoop {
  private intervalId: number | null = null;
  private state: GameState;
  private onTick: GameTickCallback;

  constructor(initialState: GameState, onTick: GameTickCallback) {
    this.state = initialState;
    this.onTick = onTick;
  }

  start(): void {
    if (this.intervalId !== null) return;
    this.intervalId = window.setInterval(() => {
      this.tick();
    }, this.state.tickSpeed);
  }

  stop(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  tick(): void {
    if (this.state.status !== GameStatus.Running) {
      this.stop();
      return;
    }

    this.state = CombatManager.processTick(this.state);
    this.onTick(this.state);

    // Stop if game is over
    if (this.state.status === GameStatus.Victory || this.state.status === GameStatus.Defeat) {
      this.stop();
    }
  }

  updateState(newState: GameState): void {
    this.state = newState;
  }

  isRunning(): boolean {
    return this.intervalId !== null;
  }
}
