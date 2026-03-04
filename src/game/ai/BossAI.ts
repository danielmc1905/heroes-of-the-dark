import { BossDefinition, HeroDefinition, Ability, BossPhase } from '../types';
import { CooldownTracker } from '../systems/CooldownTracker';

export class BossAI {
  static selectAbility(boss: BossDefinition, heroes: HeroDefinition[]): Ability {
    // Get phase-appropriate abilities
    const phaseAbilities = boss.phaseAbilities[boss.phase];
    const available = phaseAbilities.filter(a => !a.autoAttack && a.currentCooldown === 0);
    const autoAttack = phaseAbilities.find(a => a.autoAttack);

    if (available.length === 0) return autoAttack!;

    const bossHpPercent = boss.stats.currentHP / boss.stats.maxHP;
    const alive = heroes.filter(h => h.isAlive);

    // Enraged phase: prefer Apocalypse and AoE
    if (boss.phase === BossPhase.Enraged) {
      const apocalypse = available.find(a => a.id.includes('apocalypse'));
      if (apocalypse) return apocalypse;
    }

    // If boss HP low, prefer life drain
    if (bossHpPercent < 0.4) {
      const lifeDrain = available.find(a => a.id.includes('life-drain'));
      if (lifeDrain) return lifeDrain;
    }

    // Check if healer is alive and a good target (priority target sometimes)
    const healer = alive.find(h => h.id.includes('sylara'));

    // Use AoE debuffs early in unleashed phase
    if (boss.phase === BossPhase.Unleashed || boss.phase === BossPhase.Enraged) {
      const plague = available.find(a => a.id.includes('plague'));
      if (plague) return plague;
      const doomAura = available.find(a => a.id.includes('doom'));
      if (doomAura) return doomAura;
    }

    // Use self-buff if not buffed
    const hasAtkBuff = boss.buffs.some(b => b.statModifier?.attack && b.statModifier.attack > 1);
    if (!hasAtkBuff) {
      const empower = available.find(a => a.id.includes('empowerment'));
      if (empower) return empower;
    }

    // Use stun ability
    const stun = available.find(a => a.id.includes('crush'));
    if (stun) return stun;

    // AoE damage
    const aoe = available.find(a => a.id.includes('dark-pulse'));
    if (aoe) return aoe;

    // Default to first available or single target
    const singleTarget = available.find(a => a.id.includes('shadow-strike'));
    if (singleTarget) return singleTarget;

    return available[0] || autoAttack!;
  }
}
