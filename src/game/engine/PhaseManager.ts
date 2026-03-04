import { BossDefinition, BossPhase, CombatLogEntry, BuffType } from '../types';
import { BuffSystem } from '../systems/BuffSystem';

interface PhaseTransitionResult {
  transitioned: boolean;
  logs: CombatLogEntry[];
}

let phaseLogCounter = 0;

export class PhaseManager {
  static checkPhaseTransition(boss: BossDefinition, turn: number): PhaseTransitionResult {
    const hpPercent = boss.stats.currentHP / boss.stats.maxHP;
    const logs: CombatLogEntry[] = [];

    // Check enrage first (highest priority)
    if (boss.phase !== BossPhase.Enraged && (hpPercent <= 0.15 || turn >= boss.enrageTimer)) {
      boss.phase = BossPhase.Enraged;
      // Apply permanent enrage buffs
      BuffSystem.applyBuff(boss, {
        id: 'enrage-atk',
        name: 'Enrage: Power',
        type: BuffType.StatBuff,
        duration: 999,
        value: 0,
        statModifier: { attack: 1.3, speed: 1.3 },
        sourceId: boss.id,
      });
      BuffSystem.recalculateStats(boss);

      logs.push({
        id: `phase-${Date.now()}-${phaseLogCounter++}`,
        turn, timestamp: Date.now(),
        sourceId: boss.id, sourceName: boss.name,
        abilityName: 'Enrage',
        type: 'phase',
        message: `${boss.name} ENRAGES! Power and speed greatly increased!`
      });
      return { transitioned: true, logs };
    }

    // Check Unleashed transition
    if (boss.phase === BossPhase.Tyrant && hpPercent <= 0.50) {
      boss.phase = BossPhase.Unleashed;
      logs.push({
        id: `phase-${Date.now()}-${phaseLogCounter++}`,
        turn, timestamp: Date.now(),
        sourceId: boss.id, sourceName: boss.name,
        abilityName: 'Phase Transition',
        type: 'phase',
        message: `${boss.name} enters the UNLEASHED phase! New abilities unlocked!`
      });
      return { transitioned: true, logs };
    }

    return { transitioned: false, logs };
  }
}
