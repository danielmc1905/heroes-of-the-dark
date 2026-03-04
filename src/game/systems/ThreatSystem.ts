import { HeroDefinition, HeroRole, BuffType } from '../types';

export class ThreatSystem {
  // Generate threat from an action
  static generateThreat(hero: HeroDefinition, amount: number): void {
    const multiplier = hero.role === HeroRole.Tank ? 2.0 :
                       hero.role === HeroRole.Healer ? 0.5 : 1.0;
    hero.threat += Math.round(amount * multiplier);
  }

  // Generate threat from healing (heals generate 50% of heal amount as threat)
  static generateHealThreat(hero: HeroDefinition, healAmount: number): void {
    hero.threat += Math.round(healAmount * 0.5 * (hero.role === HeroRole.Tank ? 2.0 : 1.0));
  }

  // Get the highest threat hero (respecting taunt)
  static getHighestThreatTarget(heroes: HeroDefinition[]): HeroDefinition | null {
    const alive = heroes.filter(h => h.isAlive);
    if (alive.length === 0) return null;

    // Check for taunt first
    const taunter = alive.find(h => h.buffs.some(b => b.type === BuffType.Taunt));
    if (taunter) return taunter;

    // Otherwise highest threat
    return alive.reduce((highest, hero) =>
      hero.threat > highest.threat ? hero : highest
    );
  }

  // Reset all threat
  static resetThreat(heroes: HeroDefinition[]): void {
    heroes.forEach(h => h.threat = 0);
  }
}
