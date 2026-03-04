import { GameState, GameStatus, HeroDefinition, BossDefinition } from '../types';
import { TurnManager } from './TurnManager';
import { ActionResolver } from './ActionResolver';
import { PhaseManager } from './PhaseManager';
import { HeroAI } from '../ai/HeroAI';
import { BossAI } from '../ai/BossAI';
import { BuffSystem } from '../systems/BuffSystem';
import { CooldownTracker } from '../systems/CooldownTracker';

export class CombatManager {
  // Process one tick of combat — each tick, one entity acts
  static processTick(state: GameState): GameState {
    // Deep clone state to avoid mutation issues with React
    const newState = JSON.parse(JSON.stringify(state)) as GameState;
    const { heroes, boss } = newState;

    newState.phaseTransitioning = false;
    newState.currentAction = null;

    // Check win/loss conditions
    if (!boss.isAlive) {
      newState.status = GameStatus.Victory;
      return newState;
    }
    if (heroes.every(h => !h.isAlive)) {
      newState.status = GameStatus.Defeat;
      return newState;
    }

    // Ensure we have a valid round (creates one if needed)
    TurnManager.ensureRound(newState);

    // Get next actor in turn order
    const actor = TurnManager.getNextActor(newState);
    if (!actor) {
      // Round ended — start a new one, the next tick will process the first actor
      newState.turnOrder = [];
      newState.turnIndex = 0;
      return newState;
    }

    newState.currentActorId = actor.id;

    const isHero = 'role' in actor;

    if (isHero) {
      const hero = actor as HeroDefinition;

      // Process buff ticks for this hero
      const tickResults = BuffSystem.processTick(hero);
      for (const result of tickResults) {
        newState.combatLog.push({
          id: `tick-${Date.now()}-${Math.random()}`,
          turn: newState.turn, timestamp: Date.now(),
          sourceId: hero.id, sourceName: hero.name,
          abilityName: result.buffName,
          type: result.type === 'damage' ? 'damage' : 'heal',
          value: result.value,
          message: result.type === 'damage'
            ? `${hero.name} takes ${result.value} from ${result.buffName}`
            : `${hero.name} heals ${result.value} from ${result.buffName}`
        });
      }

      // Check if hero died from DOT
      if (!hero.isAlive || hero.stats.currentHP <= 0) {
        hero.isAlive = false;
        hero.stats.currentHP = 0;
        TurnManager.advanceTurn(newState);
        if (heroes.every(h => !h.isAlive)) {
          newState.status = GameStatus.Defeat;
          return newState;
        }
        return newState;
      }

      // Check if stunned (skip turn)
      if (BuffSystem.isStunned(hero)) {
        newState.combatLog.push({
          id: `stun-${Date.now()}`,
          turn: newState.turn, timestamp: Date.now(),
          sourceId: hero.id, sourceName: hero.name,
          abilityName: 'Stun', type: 'system',
          message: `${hero.name} is stunned and cannot act!`
        });
        BuffSystem.tickDurations(hero);
        BuffSystem.recalculateStats(hero);
        CooldownTracker.tickCooldowns(hero.abilities);
        TurnManager.advanceTurn(newState);
        return newState;
      }

      // AI selects ability
      const ability = HeroAI.selectAbility(hero, heroes, boss);
      const result = ActionResolver.resolveHeroAction(hero, ability, heroes, boss, newState.turn);

      newState.combatLog.push(...result.logs);
      newState.floatingNumbers.push(...result.floatingNumbers);
      newState.currentAction = result.action;

      // Tick durations and cooldowns
      BuffSystem.tickDurations(hero);
      BuffSystem.recalculateStats(hero);
      CooldownTracker.tickCooldowns(hero.abilities);
      TurnManager.advanceTurn(newState);

    } else {
      // Boss turn
      const bossEntity = actor as BossDefinition;

      // Process boss buff ticks
      const tickResults = BuffSystem.processTick(bossEntity);
      for (const result of tickResults) {
        newState.combatLog.push({
          id: `tick-${Date.now()}-${Math.random()}`,
          turn: newState.turn, timestamp: Date.now(),
          sourceId: bossEntity.id, sourceName: bossEntity.name,
          abilityName: result.buffName,
          type: result.type === 'damage' ? 'damage' : 'heal',
          value: result.value,
          message: result.type === 'damage'
            ? `${bossEntity.name} takes ${result.value} from ${result.buffName}`
            : `${bossEntity.name} heals ${result.value} from ${result.buffName}`
        });
      }

      // Check phase transitions
      const phaseResult = PhaseManager.checkPhaseTransition(bossEntity, newState.turn);
      if (phaseResult.transitioned) {
        newState.phaseTransitioning = true;
        newState.combatLog.push(...phaseResult.logs);
      }

      // Boss AI selects ability
      const ability = BossAI.selectAbility(bossEntity, heroes);
      const result = ActionResolver.resolveBossAction(bossEntity, ability, heroes, newState.turn);

      newState.combatLog.push(...result.logs);
      newState.floatingNumbers.push(...result.floatingNumbers);
      newState.currentAction = result.action;

      // Tick durations and cooldowns for boss
      BuffSystem.tickDurations(bossEntity);
      BuffSystem.recalculateStats(bossEntity);
      for (const phase of Object.values(bossEntity.phaseAbilities)) {
        CooldownTracker.tickCooldowns(phase);
      }
      TurnManager.advanceTurn(newState);

      // Check victory after boss action
      if (!bossEntity.isAlive) {
        newState.status = GameStatus.Victory;
      }
      if (heroes.every(h => !h.isAlive)) {
        newState.status = GameStatus.Defeat;
      }
    }

    // Update gauges for display
    TurnManager.updateGaugesForDisplay(newState);

    // Trim combat log to last 100
    if (newState.combatLog.length > 100) {
      newState.combatLog = newState.combatLog.slice(-100);
    }

    // Clean up old floating numbers (older than 2 seconds)
    const now = Date.now();
    newState.floatingNumbers = newState.floatingNumbers.filter(fn => now - fn.timestamp < 2000);

    return newState;
  }
}
