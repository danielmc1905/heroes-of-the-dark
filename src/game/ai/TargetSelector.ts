import { HeroDefinition, BossDefinition, AbilityTarget } from '../types';
import { ThreatSystem } from '../systems/ThreatSystem';
import { HealingSystem } from '../systems/HealingSystem';

export class TargetSelector {
  static selectHeroTarget(heroes: HeroDefinition[], targetType: AbilityTarget): HeroDefinition[] {
    const alive = heroes.filter(h => h.isAlive);
    switch (targetType) {
      case AbilityTarget.SingleAlly:
        // Random alive ally
        return alive.length > 0 ? [alive[Math.floor(Math.random() * alive.length)]] : [];
      case AbilityTarget.AllAllies:
        return alive;
      case AbilityTarget.LowestHPAlly:
        const lowest = HealingSystem.findLowestHPHero(alive);
        return lowest ? [lowest] : [];
      default:
        return alive;
    }
  }

  static selectBossTarget(heroes: HeroDefinition[], boss: BossDefinition, targetType: AbilityTarget): HeroDefinition[] {
    const alive = heroes.filter(h => h.isAlive);
    switch (targetType) {
      case AbilityTarget.SingleEnemy:
        // Boss targets highest threat hero (or taunter)
        const target = ThreatSystem.getHighestThreatTarget(alive);
        return target ? [target] : [];
      case AbilityTarget.AllEnemies:
        return alive;
      default:
        return alive;
    }
  }

  // For hero abilities targeting the boss
  static selectBossAsTarget(boss: BossDefinition): BossDefinition[] {
    return boss.isAlive ? [boss] : [];
  }
}
