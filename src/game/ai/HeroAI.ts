import { HeroDefinition, HeroRole, Ability, BossDefinition, AbilityTarget } from '../types';
import { CooldownTracker } from '../systems/CooldownTracker';
import { HealingSystem } from '../systems/HealingSystem';

export class HeroAI {
  static selectAbility(hero: HeroDefinition, heroes: HeroDefinition[], boss: BossDefinition): Ability {
    const available = CooldownTracker.getAvailable(hero.abilities);
    const autoAttack = CooldownTracker.getAutoAttack(hero.abilities);

    if (available.length === 0) return autoAttack!;

    switch (hero.role) {
      case HeroRole.Tank:
        return this.tankAI(hero, heroes, available, autoAttack!);
      case HeroRole.Healer:
        return this.healerAI(hero, heroes, available, autoAttack!);
      case HeroRole.MeleeDPS:
      case HeroRole.RangedDPS:
      case HeroRole.Assassin:
        return this.dpsAI(hero, available, autoAttack!);
      default:
        return autoAttack!;
    }
  }

  private static tankAI(hero: HeroDefinition, heroes: HeroDefinition[], available: Ability[], autoAttack: Ability): Ability {
    // Priority: Taunt if not active > Shield if HP < 60% > Earthquake if available > Shield Slam > auto
    const hasTaunt = hero.buffs.some(b => b.name.toLowerCase().includes('taunt'));
    const hpPercent = hero.stats.currentHP / hero.stats.maxHP;

    if (!hasTaunt) {
      const taunt = available.find(a => a.id.includes('taunt'));
      if (taunt) return taunt;
    }
    if (hpPercent < 0.6) {
      const shield = available.find(a => a.id.includes('bastion') || a.id.includes('iron'));
      if (shield) return shield;
    }
    const aoe = available.find(a => a.id.includes('earthquake'));
    if (aoe) return aoe;
    const slam = available.find(a => a.id.includes('slam'));
    if (slam) return slam;
    return autoAttack;
  }

  private static healerAI(hero: HeroDefinition, heroes: HeroDefinition[], available: Ability[], autoAttack: Ability): Ability {
    const lowestHero = HealingSystem.findLowestHPHero(heroes);
    const lowestPercent = lowestHero ? lowestHero.stats.currentHP / lowestHero.stats.maxHP : 1;
    const avgHpPercent = heroes.filter(h => h.isAlive).reduce((sum, h) => sum + h.stats.currentHP / h.stats.maxHP, 0) / heroes.filter(h => h.isAlive).length;

    // Priority: Group heal if avg HP < 60% > Single heal if anyone < 50% > Shield if available > Buff DPS > auto
    if (avgHpPercent < 0.6) {
      const groupHeal = available.find(a => a.id.includes('embrace'));
      if (groupHeal) return groupHeal;
    }
    if (lowestPercent < 0.5) {
      const singleHeal = available.find(a => a.id.includes('radiant'));
      if (singleHeal) return singleHeal;
    }
    if (avgHpPercent < 0.7) {
      const aegis = available.find(a => a.id.includes('aegis'));
      if (aegis) return aegis;
    }
    // Buff when everyone is healthy
    const buff = available.find(a => a.id.includes('purifying') || a.id.includes('light'));
    if (buff) return buff;
    // Heal proactively if anyone not full
    if (lowestPercent < 0.85) {
      const singleHeal = available.find(a => a.id.includes('radiant'));
      if (singleHeal) return singleHeal;
    }
    return autoAttack;
  }

  private static dpsAI(hero: HeroDefinition, available: Ability[], autoAttack: Ability): Ability {
    // Priority: Self-buff if not active > Highest damage ability > auto
    const hasBuff = hero.buffs.some(b => b.statModifier && b.statModifier.attack && b.statModifier.attack > 1);

    if (!hasBuff) {
      const selfBuff = available.find(a => a.effects.some(e => e.target === AbilityTarget.Self && e.type === 'buff'));
      if (selfBuff) return selfBuff;
    }

    // Use highest damage ability available
    // Sort by total damage value (sum of damage effects)
    const damageAbilities = available.filter(a => a.effects.some(e => e.type === 'damage'));
    if (damageAbilities.length > 0) {
      damageAbilities.sort((a, b) => {
        const aVal = a.effects.reduce((sum, e) => sum + (e.type === 'damage' ? e.value : 0), 0);
        const bVal = b.effects.reduce((sum, e) => sum + (e.type === 'damage' ? e.value : 0), 0);
        return bVal - aVal;
      });
      return damageAbilities[0];
    }

    return available[0] || autoAttack;
  }
}
