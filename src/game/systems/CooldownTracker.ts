import { Ability } from '../types';

export class CooldownTracker {
  // Trigger cooldown after ability use
  static triggerCooldown(ability: Ability): void {
    ability.currentCooldown = ability.cooldown;
  }

  // Tick all cooldowns down by 1 for an entity's abilities
  static tickCooldowns(abilities: Ability[]): void {
    for (const ability of abilities) {
      if (ability.currentCooldown > 0) {
        ability.currentCooldown--;
      }
    }
  }

  // Check if ability is ready (off cooldown)
  static isReady(ability: Ability): boolean {
    return ability.currentCooldown === 0;
  }

  // Get all available (non-cooldown, non-auto) abilities
  static getAvailable(abilities: Ability[]): Ability[] {
    return abilities.filter(a => !a.autoAttack && a.currentCooldown === 0);
  }

  // Get the auto-attack ability
  static getAutoAttack(abilities: Ability[]): Ability | undefined {
    return abilities.find(a => a.autoAttack);
  }

  // Reduce all cooldowns by a flat amount (for boss enrage)
  static reduceCooldowns(abilities: Ability[], amount: number): void {
    for (const ability of abilities) {
      ability.cooldown = Math.max(0, ability.cooldown - amount);
      ability.currentCooldown = Math.max(0, ability.currentCooldown - amount);
    }
  }
}
