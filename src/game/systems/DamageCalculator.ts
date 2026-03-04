export class DamageCalculator {
  // Main damage formula: baseDamage * (1 + (attack - 100) / 200)
  // With ±10% random variance
  // Critical hits do 1.5x damage
  static calculate(baseDamage: number, attackStat: number, defenseStat: number, isCrit: boolean = false): number {
    const attackMod = 1 + (attackStat - 100) / 200;
    const defenseMod = 1 - (defenseStat - 100) / 400; // defense reduces damage slightly
    const variance = 0.9 + Math.random() * 0.2; // ±10%
    let damage = baseDamage * attackMod * defenseMod * variance;
    if (isCrit) damage *= 1.5;
    return Math.max(1, Math.round(damage)); // minimum 1 damage
  }

  // Check if this hit is a crit based on chance (0-1)
  static rollCrit(chance: number = 0.05): boolean {
    return Math.random() < chance;
  }

  // Calculate healing (no defense reduction, no crits, just variance)
  static calculateHeal(baseHeal: number, attackStat: number): number {
    const mod = 1 + (attackStat - 100) / 300; // heals scale less aggressively
    const variance = 0.95 + Math.random() * 0.1;
    return Math.max(1, Math.round(baseHeal * mod * variance));
  }
}
