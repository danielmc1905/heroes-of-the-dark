import { Ability, AbilityTarget, HeroDefinition, BossDefinition, BuffType, CombatLogEntry, FloatingNumber, CombatAction, HeroRole } from '../types';
import { DamageCalculator } from '../systems/DamageCalculator';
import { BuffSystem } from '../systems/BuffSystem';
import { HealingSystem } from '../systems/HealingSystem';
import { ThreatSystem } from '../systems/ThreatSystem';
import { CooldownTracker } from '../systems/CooldownTracker';
import { TargetSelector } from '../ai/TargetSelector';

interface ActionResult {
  logs: CombatLogEntry[];
  floatingNumbers: FloatingNumber[];
  action: CombatAction | null;
}

let logCounter = 0;
let floatCounter = 0;
let actionCounter = 0;

function createLogId(): string {
  return `log-${Date.now()}-${logCounter++}`;
}

function createFloatId(): string {
  return `float-${Date.now()}-${floatCounter++}`;
}

export class ActionResolver {
  // Resolve a hero using an ability against the boss (or allies)
  static resolveHeroAction(hero: HeroDefinition, ability: Ability, heroes: HeroDefinition[], boss: BossDefinition, turn: number): ActionResult {
    const logs: CombatLogEntry[] = [];
    const floatingNumbers: FloatingNumber[] = [];

    CooldownTracker.triggerCooldown(ability);

    for (const effect of ability.effects) {
      // Check chance
      if (effect.chance !== undefined && Math.random() > effect.chance) continue;

      switch (effect.type) {
        case 'damage': {
          if (effect.target === AbilityTarget.SingleEnemy || effect.target === AbilityTarget.AllEnemies) {
            // Hero damages boss
            const isCrit = DamageCalculator.rollCrit(effect.chance || 0.05);
            const damage = DamageCalculator.calculate(effect.value, hero.stats.attack, boss.stats.defense, isCrit);
            const afterShield = BuffSystem.absorbDamage(boss, damage);
            boss.stats.currentHP = Math.max(0, boss.stats.currentHP - afterShield);
            if (boss.stats.currentHP <= 0) boss.isAlive = false;

            ThreatSystem.generateThreat(hero, damage);

            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: hero.id, sourceName: hero.name,
              targetId: boss.id, targetName: boss.name,
              abilityName: ability.name,
              type: 'damage', value: damage, isCrit,
              message: `${hero.name} hits ${boss.name} with ${ability.name} for ${damage}${isCrit ? ' (CRIT!)' : ''}`
            });
            floatingNumbers.push({
              id: createFloatId(), targetId: boss.id,
              value: damage, type: isCrit ? 'crit' : 'damage', timestamp: Date.now()
            });
          }
          break;
        }
        case 'heal': {
          const targets = TargetSelector.selectHeroTarget(heroes, effect.target);
          for (const target of targets) {
            const healAmount = HealingSystem.heal(target, effect.value, hero.stats.attack);
            ThreatSystem.generateHealThreat(hero, healAmount);
            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: hero.id, sourceName: hero.name,
              targetId: target.id, targetName: target.name,
              abilityName: ability.name,
              type: 'heal', value: healAmount,
              message: `${hero.name} heals ${target.name} for ${healAmount} with ${ability.name}`
            });
            floatingNumbers.push({
              id: createFloatId(), targetId: target.id,
              value: healAmount, type: 'heal', timestamp: Date.now()
            });
          }
          break;
        }
        case 'buff': {
          const buffTargets = effect.target === AbilityTarget.Self ? [hero] : TargetSelector.selectHeroTarget(heroes, effect.target);
          for (const target of buffTargets) {
            BuffSystem.applyBuff(target, {
              id: `${ability.id}-buff-${Date.now()}`,
              name: ability.name,
              type: effect.statModifier ? BuffType.StatBuff : BuffType.HOT,
              duration: effect.duration || 3,
              value: effect.tickDamage || effect.value,
              statModifier: effect.statModifier,
              sourceId: hero.id,
            });
            BuffSystem.recalculateStats(target);
            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: hero.id, sourceName: hero.name,
              targetId: target.id, targetName: (target as HeroDefinition).name || 'target',
              abilityName: ability.name, type: 'buff',
              message: `${hero.name} buffs ${(target as HeroDefinition).name} with ${ability.name}`
            });
          }
          break;
        }
        case 'shield': {
          const shieldTargets = effect.target === AbilityTarget.Self ? [hero] : TargetSelector.selectHeroTarget(heroes, effect.target);
          for (const target of shieldTargets) {
            BuffSystem.applyBuff(target, {
              id: `${ability.id}-shield-${Date.now()}`,
              name: `${ability.name} Shield`,
              type: BuffType.Shield,
              duration: effect.duration || 3,
              value: effect.value,
              sourceId: hero.id,
            });
            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: hero.id, sourceName: hero.name,
              targetId: target.id, targetName: (target as HeroDefinition).name,
              abilityName: ability.name, type: 'buff',
              message: `${hero.name} shields ${(target as HeroDefinition).name} for ${effect.value} with ${ability.name}`
            });
          }
          break;
        }
        case 'taunt': {
          BuffSystem.applyBuff(hero, {
            id: `${ability.id}-taunt-${Date.now()}`,
            name: `${ability.name} Taunt`,
            type: BuffType.Taunt,
            duration: effect.duration || 2,
            value: 0,
            sourceId: hero.id,
          });
          ThreatSystem.generateThreat(hero, 500); // Big threat boost
          logs.push({
            id: createLogId(), turn, timestamp: Date.now(),
            sourceId: hero.id, sourceName: hero.name,
            abilityName: ability.name, type: 'buff',
            message: `${hero.name} taunts the enemy with ${ability.name}!`
          });
          break;
        }
        case 'debuff': {
          // Hero debuffing self (like Reckless Blow self-debuff)
          if (effect.target === AbilityTarget.Self) {
            BuffSystem.applyBuff(hero, {
              id: `${ability.id}-debuff-${Date.now()}`,
              name: `${ability.name} (self)`,
              type: effect.tickDamage ? BuffType.DOT : BuffType.StatDebuff,
              duration: effect.duration || 2,
              value: effect.tickDamage || 0,
              statModifier: effect.statModifier,
              sourceId: hero.id,
            });
            BuffSystem.recalculateStats(hero);
          }
          break;
        }
      }
    }

    // Determine action type for animation based on hero role
    const hasDamage = ability.effects.some(e => e.type === 'damage');
    const hasHeal = ability.effects.some(e => e.type === 'heal');

    let actionType: CombatAction['type'];
    if (hasHeal) {
      actionType = 'heal-cast';
    } else if (hasDamage) {
      switch (hero.role) {
        case HeroRole.Tank:      actionType = 'tank-bash'; break;
        case HeroRole.MeleeDPS:  actionType = 'berserker-spin'; break;
        case HeroRole.Assassin:  actionType = 'assassin-blink'; break;
        case HeroRole.RangedDPS: actionType = 'ranged-cast'; break;
        default:                 actionType = 'ranged-cast'; break;
      }
    } else {
      actionType = 'buff';
    }

    const targetIds = [...new Set(logs.filter(l => l.targetId).map(l => l.targetId!))];

    const action: CombatAction = {
      id: actionCounter++,
      sourceId: hero.id,
      sourceRole: hero.role,
      targetIds,
      type: actionType,
      abilityName: ability.name,
    };

    return { logs, floatingNumbers, action };
  }

  // Resolve boss using an ability against heroes
  static resolveBossAction(boss: BossDefinition, ability: Ability, heroes: HeroDefinition[], turn: number): ActionResult {
    const logs: CombatLogEntry[] = [];
    const floatingNumbers: FloatingNumber[] = [];

    // Find the matching ability in phaseAbilities to trigger cooldown
    const phaseAbility = boss.phaseAbilities[boss.phase].find(a => a.id === ability.id);
    if (phaseAbility) CooldownTracker.triggerCooldown(phaseAbility);
    // Also sync the cooldown on the main abilities array if it exists
    const mainAbility = boss.abilities.find(a => a.id === ability.id);
    if (mainAbility) CooldownTracker.triggerCooldown(mainAbility);

    for (const effect of ability.effects) {
      if (effect.chance !== undefined && Math.random() > effect.chance) continue;

      switch (effect.type) {
        case 'damage': {
          const targets = TargetSelector.selectBossTarget(heroes, boss, effect.target);
          for (const target of targets) {
            const isCrit = DamageCalculator.rollCrit(0.05);
            const damage = DamageCalculator.calculate(effect.value, boss.stats.attack, target.stats.defense, isCrit);
            const afterShield = BuffSystem.absorbDamage(target, damage);
            target.stats.currentHP = Math.max(0, target.stats.currentHP - afterShield);
            if (target.stats.currentHP <= 0) {
              target.isAlive = false;
              target.stats.currentHP = 0;
            }

            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: boss.id, sourceName: boss.name,
              targetId: target.id, targetName: target.name,
              abilityName: ability.name,
              type: 'damage', value: damage, isCrit,
              message: `${boss.name} strikes ${target.name} with ${ability.name} for ${damage}${isCrit ? ' (CRIT!)' : ''}`
            });
            floatingNumbers.push({
              id: createFloatId(), targetId: target.id,
              value: damage, type: isCrit ? 'crit' : 'damage', timestamp: Date.now()
            });

            if (!target.isAlive) {
              logs.push({
                id: createLogId(), turn, timestamp: Date.now(),
                sourceId: boss.id, sourceName: boss.name,
                targetId: target.id, targetName: target.name,
                abilityName: ability.name, type: 'death',
                message: `${target.name} has fallen!`
              });
            }
          }
          break;
        }
        case 'lifedrain': {
          const targets = TargetSelector.selectBossTarget(heroes, boss, effect.target);
          for (const target of targets) {
            const damage = DamageCalculator.calculate(effect.value, boss.stats.attack, target.stats.defense, false);
            const afterShield = BuffSystem.absorbDamage(target, damage);
            target.stats.currentHP = Math.max(0, target.stats.currentHP - afterShield);
            if (target.stats.currentHP <= 0) { target.isAlive = false; target.stats.currentHP = 0; }

            const healAmount = Math.round(damage * 0.5);
            boss.stats.currentHP = Math.min(boss.stats.maxHP, boss.stats.currentHP + healAmount);

            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: boss.id, sourceName: boss.name,
              targetId: target.id, targetName: target.name,
              abilityName: ability.name, type: 'damage', value: damage,
              message: `${boss.name} drains ${target.name} for ${damage} and heals for ${healAmount}!`
            });
            floatingNumbers.push(
              { id: createFloatId(), targetId: target.id, value: damage, type: 'damage', timestamp: Date.now() },
              { id: createFloatId(), targetId: boss.id, value: healAmount, type: 'heal', timestamp: Date.now() }
            );
          }
          break;
        }
        case 'debuff': {
          const targets = TargetSelector.selectBossTarget(heroes, boss, effect.target);
          for (const target of targets) {
            BuffSystem.applyBuff(target, {
              id: `${ability.id}-debuff-${Date.now()}-${target.id}`,
              name: ability.name,
              type: effect.tickDamage ? BuffType.DOT : BuffType.StatDebuff,
              duration: effect.duration || 3,
              value: effect.tickDamage || 0,
              statModifier: effect.statModifier,
              sourceId: boss.id,
            });
            BuffSystem.recalculateStats(target);
            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: boss.id, sourceName: boss.name,
              targetId: target.id, targetName: target.name,
              abilityName: ability.name, type: 'debuff',
              message: `${boss.name} debuffs ${target.name} with ${ability.name}`
            });
          }
          break;
        }
        case 'buff': {
          // Boss self-buff
          BuffSystem.applyBuff(boss, {
            id: `${ability.id}-buff-${Date.now()}`,
            name: ability.name,
            type: BuffType.StatBuff,
            duration: effect.duration || 3,
            value: 0,
            statModifier: effect.statModifier,
            sourceId: boss.id,
          });
          BuffSystem.recalculateStats(boss);
          logs.push({
            id: createLogId(), turn, timestamp: Date.now(),
            sourceId: boss.id, sourceName: boss.name,
            abilityName: ability.name, type: 'buff',
            message: `${boss.name} empowers itself with ${ability.name}!`
          });
          break;
        }
        case 'stun': {
          const targets = TargetSelector.selectBossTarget(heroes, boss, effect.target);
          for (const target of targets) {
            BuffSystem.applyBuff(target, {
              id: `${ability.id}-stun-${Date.now()}-${target.id}`,
              name: `${ability.name} Stun`,
              type: BuffType.Stun,
              duration: effect.duration || 1,
              value: 0,
              sourceId: boss.id,
            });
            logs.push({
              id: createLogId(), turn, timestamp: Date.now(),
              sourceId: boss.id, sourceName: boss.name,
              targetId: target.id, targetName: target.name,
              abilityName: ability.name, type: 'debuff',
              message: `${target.name} is stunned by ${ability.name}!`
            });
          }
          break;
        }
      }
    }

    // Determine boss action type for animation
    const hasDmg = ability.effects.some(e => e.type === 'damage' || e.type === 'lifedrain');
    const isSingleTarget = ability.effects.some(e =>
      e.type === 'damage' && e.target === AbilityTarget.SingleEnemy
    );
    const actionType: CombatAction['type'] = hasDmg
      ? (isSingleTarget ? 'boss-slam' : 'boss-magic')
      : 'buff';

    const targetIds = [...new Set(logs.filter(l => l.targetId).map(l => l.targetId!))];

    const action: CombatAction = {
      id: actionCounter++,
      sourceId: boss.id,
      targetIds,
      type: actionType,
      abilityName: ability.name,
    };

    return { logs, floatingNumbers, action };
  }
}
