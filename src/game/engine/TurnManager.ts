import { HeroDefinition, BossDefinition, GameState } from '../types';

export class TurnManager {
  /**
   * Build the turn order for a new round.
   * All alive entities sorted by speed (descending). Ties broken by: boss last, then by id.
   */
  static buildTurnOrder(heroes: HeroDefinition[], boss: BossDefinition): string[] {
    const entities: { id: string; speed: number; isBoss: boolean }[] = [];

    for (const hero of heroes) {
      if (hero.isAlive) {
        entities.push({ id: hero.id, speed: hero.stats.speed, isBoss: false });
      }
    }
    if (boss.isAlive) {
      entities.push({ id: boss.id, speed: boss.stats.speed, isBoss: true });
    }

    entities.sort((a, b) => {
      if (b.speed !== a.speed) return b.speed - a.speed;
      // Tie-break: boss goes after heroes
      if (a.isBoss !== b.isBoss) return a.isBoss ? 1 : -1;
      return a.id.localeCompare(b.id);
    });

    return entities.map(e => e.id);
  }

  /**
   * Get the next actor from the turn order.
   * Skips dead entities. Returns null if the round is over (all acted).
   */
  static getNextActor(state: GameState): HeroDefinition | BossDefinition | null {
    const { heroes, boss, turnOrder, turnIndex } = state;

    for (let i = turnIndex; i < turnOrder.length; i++) {
      const id = turnOrder[i];
      if (id === boss.id) {
        if (boss.isAlive) {
          state.turnIndex = i;
          return boss;
        }
        continue;
      }
      const hero = heroes.find(h => h.id === id);
      if (hero && hero.isAlive) {
        state.turnIndex = i;
        return hero;
      }
    }

    return null; // Round over
  }

  /**
   * Advance to the next turn in the order.
   */
  static advanceTurn(state: GameState): void {
    state.turnIndex++;
  }

  /**
   * Check if the current round is complete and start a new one if needed.
   * Returns true if a new round was started.
   */
  static ensureRound(state: GameState): boolean {
    if (state.turnOrder.length === 0 || state.turnIndex >= state.turnOrder.length) {
      state.turnOrder = this.buildTurnOrder(state.heroes, state.boss);
      state.turnIndex = 0;
      state.turn++;
      return true;
    }
    return false;
  }

  /**
   * Set the action gauge for display purposes based on turn order position.
   * Entities acting sooner get a higher gauge value.
   */
  static updateGaugesForDisplay(state: GameState): void {
    const { heroes, boss, turnOrder, turnIndex } = state;
    const remaining = turnOrder.length - turnIndex;

    // Set all to 0 first
    for (const hero of heroes) hero.actionGauge = 0;
    boss.actionGauge = 0;

    // Entities yet to act in this round get a gauge proportional to their position
    for (let i = turnIndex; i < turnOrder.length; i++) {
      const id = turnOrder[i];
      const posFromEnd = turnOrder.length - i;
      const gauge = (posFromEnd / remaining) * 100;

      if (id === boss.id) {
        boss.actionGauge = gauge;
      } else {
        const hero = heroes.find(h => h.id === id);
        if (hero) hero.actionGauge = gauge;
      }
    }
  }
}
