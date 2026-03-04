import { HeroDefinition } from '../types';
import { DamageCalculator } from './DamageCalculator';

export class HealingSystem {
  static heal(target: HeroDefinition, baseAmount: number, healerAttack: number): number {
    if (!target.isAlive) return 0;
    const healAmount = DamageCalculator.calculateHeal(baseAmount, healerAttack);
    const actualHeal = Math.min(healAmount, target.stats.maxHP - target.stats.currentHP);
    target.stats.currentHP += actualHeal;
    return actualHeal;
  }

  static healAll(heroes: HeroDefinition[], baseAmount: number, healerAttack: number): Array<{ targetId: string; amount: number }> {
    return heroes
      .filter(h => h.isAlive)
      .map(hero => ({
        targetId: hero.id,
        amount: this.heal(hero, baseAmount, healerAttack),
      }))
      .filter(r => r.amount > 0);
  }

  static findLowestHPHero(heroes: HeroDefinition[]): HeroDefinition | null {
    const alive = heroes.filter(h => h.isAlive);
    if (alive.length === 0) return null;
    return alive.reduce((lowest, hero) => {
      const hpPercent = hero.stats.currentHP / hero.stats.maxHP;
      const lowestPercent = lowest.stats.currentHP / lowest.stats.maxHP;
      return hpPercent < lowestPercent ? hero : lowest;
    });
  }
}
